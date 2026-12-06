#!/usr/bin/env python3
"""
Blender 4.0+ full-body character modeling, rigging, and skinning generator for
K-3D-Asset Alley Skater I (골목의 아이).

Matches:
  - characters/skater/skater-I.webp          (original pocket stance concept)
  - characters/skater/skater-angles.webp     (4-angle turnaround & detail sheet)
  - characters/skater/references/skater-poses-concept.webp (hands-out everyday poses)

Exports a clean, full-body skeletally rigged GLB:
  - characters/skater/skater.glb
    Total height: 1.54m, feet strictly grounded at Z = 0.000, -Y forward (+Z in Three.js).
    Rest pose: relaxed everyday A-pose (hands out of pockets) for twist-free posing
    across both pocket stance and everyday full-body poses (relaxed, walk, wave,
    crouch, behindHead, balance, bow, raise, bend, look).
"""
import math
import os
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_GLB = os.path.join(HERE, "skater.glb")


# =============================================================================
# 1. COLOR & MATERIAL HELPERS
# =============================================================================

def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgba(h):
    h = h.lstrip("#")
    return (
        srgb_to_linear(int(h[0:2], 16) / 255.0),
        srgb_to_linear(int(h[2:4], 16) / 255.0),
        srgb_to_linear(int(h[4:6], 16) / 255.0),
        1.0,
    )


def make_mat(name, color_hex, roughness=0.90, metallic=0.0, double_sided=False,
             emissive_hex=None, emissive_strength=0.0, use_vcol=False):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    mat.use_backface_culling = not double_sided
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.16
    if use_vcol:
        attr = nt.nodes.new("ShaderNodeAttribute")
        attr.attribute_name = "Col"
        mix = nt.nodes.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        mix.blend_type = "MULTIPLY"
        mix.inputs["Factor"].default_value = 1.0
        mix.inputs[6].default_value = hex_rgba(color_hex)
        nt.links.new(attr.outputs["Color"], mix.inputs[7])
        nt.links.new(mix.outputs[2], bsdf.inputs["Base Color"])
    else:
        bsdf.inputs["Base Color"].default_value = hex_rgba(color_hex)
    if emissive_hex and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = hex_rgba(emissive_hex)
        bsdf.inputs["Emission Strength"].default_value = emissive_strength
    return mat


def smoothstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / max(1e-6, e1 - e0)))
    return t * t * (3.0 - 2.0 * t)


def apply_vcol_to_mesh(bm, mesh, attr_name="Col"):
    bm.to_mesh(mesh)
    layer = bm.loops.layers.float_color.get(attr_name)
    if layer is not None:
        ca = mesh.color_attributes.get(attr_name)
        if ca is None:
            ca = mesh.color_attributes.new(name=attr_name, type="FLOAT_COLOR", domain="CORNER")
        mesh.color_attributes.active_color_index = list(mesh.color_attributes).index(ca)
        mesh.color_attributes.render_color_index = mesh.color_attributes.active_color_index
        idx = 0
        for f in bm.faces:
            for loop in f.loops:
                ca.data[idx].color = loop[layer]
                idx += 1


# =============================================================================
# 2. BMESH GEOMETRY BUILDERS (Crisp Flat-Shaded Low-Poly Aesthetic)
# =============================================================================

def loft_mesh(name, rings, mat, closed_u=True, cap_bottom=False, cap_top=False,
              smooth=False, flip=False, ring_colors=None, face_mats=None):
    """Builds a clean flat-shaded loft mesh from rings of Vector(x,y,z)."""
    bm = bmesh.new()
    col_layer = bm.loops.layers.float_color.new("Col") if ring_colors is not None else None
    rows = len(rings)
    cols = len(rings[0])
    verts = [[bm.verts.new(p) for p in ring] for ring in rings]

    n_cols = cols if closed_u else cols - 1
    for r in range(rows - 1):
        for c in range(n_cols):
            cn = (c + 1) % cols
            v00, v01 = verts[r][c], verts[r][cn]
            v11, v10 = verts[r + 1][cn], verts[r + 1][c]
            fverts = (v00, v10, v11, v01) if flip else (v00, v01, v11, v10)
            try:
                f = bm.faces.new(fverts)
            except ValueError:
                continue
            f.smooth = smooth
            if face_mats is not None:
                f.material_index = face_mats(r, c)
            if col_layer is not None:
                c00, c01 = ring_colors[r][c], ring_colors[r][cn]
                c11, c10 = ring_colors[r + 1][cn], ring_colors[r + 1][c]
                fcols = (c00, c10, c11, c01) if flip else (c00, c01, c11, c10)
                for loop, fc in zip(f.loops, fcols):
                    loop[col_layer] = fc

    if cap_bottom and closed_u:
        ctr = sum(rings[0], Vector((0, 0, 0))) / cols
        cv = bm.verts.new(ctr)
        for c in range(cols):
            cn = (c + 1) % cols
            fverts = (cv, verts[0][c], verts[0][cn]) if flip else (cv, verts[0][cn], verts[0][c])
            try:
                f = bm.faces.new(fverts)
                f.smooth = smooth
                if face_mats is not None:
                    f.material_index = face_mats(0, c)
                if col_layer is not None:
                    for loop in f.loops:
                        loop[col_layer] = ring_colors[0][c]
            except ValueError:
                pass

    if cap_top and closed_u:
        ctr = sum(rings[-1], Vector((0, 0, 0))) / cols
        cv = bm.verts.new(ctr)
        for c in range(cols):
            cn = (c + 1) % cols
            fverts = (cv, verts[-1][cn], verts[-1][c]) if flip else (cv, verts[-1][c], verts[-1][cn])
            try:
                f = bm.faces.new(fverts)
                f.smooth = smooth
                if face_mats is not None:
                    f.material_index = face_mats(rows - 2, c)
                if col_layer is not None:
                    for loop in f.loops:
                        loop[col_layer] = ring_colors[-1][c]
            except ValueError:
                pass

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    apply_vcol_to_mesh(bm, mesh, "Col")
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if isinstance(mat, list):
        for m in mat:
            obj.data.materials.append(m)
    elif mat is not None:
        obj.data.materials.append(mat)
    return obj


def make_box(name, center, size, rot_euler=(0, 0, 0), mat=None, bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    rot = Euler(rot_euler).to_matrix()
    ctr = Vector(center)
    for v in bm.verts:
        p = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
        v.co = ctr + rot @ p
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=1, affect="EDGES")
    for f in bm.faces:
        f.smooth = False
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if mat:
        obj.data.materials.append(mat)
    return obj


def make_sphere(name, center, scale, segs=12, rings=8, mat=None, smooth=False, rot_euler=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    rot = Euler(rot_euler).to_matrix()
    ctr = Vector(center)
    for v in bm.verts:
        p = Vector((v.co.x * scale[0], v.co.y * scale[1], v.co.z * scale[2]))
        v.co = ctr + rot @ p
    for f in bm.faces:
        f.smooth = smooth
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if mat:
        obj.data.materials.append(mat)
    return obj


def make_tube(name, points, radius, segs=6, mat=None, smooth=False, cap=True):
    rings = []
    n = len(points)
    for i, p in enumerate(points):
        prev_p = points[max(0, i - 1)]
        next_p = points[min(n - 1, i + 1)]
        tang = next_p - prev_p
        if tang.length < 1e-6:
            tang = Vector((0, 0, 1))
        tang.normalize()
        ref = Vector((0, 0, 1)) if abs(tang.z) < 0.9 else Vector((1, 0, 0))
        side = tang.cross(ref).normalized()
        up = side.cross(tang).normalized()
        r = radius(i / max(1, n - 1)) if callable(radius) else radius
        rings.append([p + (side * math.cos(2 * math.pi * s / segs) + up * math.sin(2 * math.pi * s / segs)) * r
                      for s in range(segs)])
    return loft_mesh(name, rings, mat=mat, closed_u=True, cap_bottom=cap, cap_top=cap, smooth=smooth)


def join_objs(objs, name):
    objs = [o for o in objs if o is not None]
    if not objs:
        return None
    if len(objs) == 1:
        objs[0].name = name
        return objs[0]
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    res = bpy.context.view_layer.objects.active
    res.name = name
    return res


# =============================================================================
# 3. FULL-BODY BLENDER ARMATURE (Clean Relaxed A-Pose, Hands OUT of Pockets!)
# =============================================================================

# Exact joint positions in Blender Z-up, -Y forward (+X = character left)
# Proportions tuned closely to skater-I.webp & skater-poses-concept.webp (short neck, larger stylized head, 1.54m tall)
J = {
    "root":        Vector((0.000,  0.000, 0.000)),
    "hips":        Vector((0.000,  0.000, 0.675)),
    "spine":       Vector((0.000,  0.000, 0.700)),
    "chest":       Vector((0.000,  0.000, 0.865)),
    "neckBase":    Vector((0.000,  0.000, 1.045)),
    "neck":        Vector((0.000,  0.000, 1.072)),
    "head":        Vector((0.000, -0.004, 1.122)),
    # Arms in relaxed everyday A-pose (pivot tucked cleanly inside dropped tee shoulder slope!)
    "shBase_L":    Vector(( 0.112, 0.000, 1.022)),
    "shoulder_L":  Vector(( 0.146, 0.000, 1.002)),
    "elbow_L":     Vector(( 0.205, 0.008, 0.822)),
    "wrist_L":     Vector(( 0.232, -0.008, 0.662)),
    "handTip_L":   Vector(( 0.242, -0.014, 0.558)),
    # Legs (clean neutral stance, feet centered at x = +/- 0.112, strictly resting on Z = 0.000!)
    "hip_L":       Vector(( 0.106, 0.000, 0.660)),
    "knee_L":      Vector(( 0.112, -0.004, 0.382)),
    "ankle_L":     Vector(( 0.114, 0.006, 0.142)),
    "toe_L":       Vector(( 0.114, -0.118, 0.025)),
}


def mirror_x(v):
    return Vector((-v.x, v.y, v.z))


def build_armature():
    arm_data = bpy.data.armatures.new("SkaterRig")
    rig = bpy.data.objects.new("SkaterRig", arm_data)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode="EDIT")

    eb = arm_data.edit_bones

    def add_bone(name, head, tail, parent=None):
        b = eb.new(name)
        b.head = head
        b.tail = tail
        b.roll = 0.0
        if parent is not None:
            b.parent = eb[parent]
        return b

    add_bone("root", J["root"], Vector((0, 0, 0.18)))
    add_bone("hips", J["hips"], Vector((0, 0, 0.76)), "root")
    add_bone("spine", J["spine"], J["chest"], "hips")
    add_bone("chest", J["chest"], Vector((0, 0, 1.05)), "spine")
    add_bone("neckBase", J["neckBase"], J["neck"], "chest")
    add_bone("neck", J["neck"], J["head"], "neckBase")
    add_bone("head", J["head"], Vector((0, -0.004, 1.42)), "neck")

    for side_name, s in (("left", 1), ("right", -1)):
        mx = (lambda v: v.copy()) if s > 0 else mirror_x
        add_bone(f"{side_name}ShoulderBase", mx(J["shBase_L"]), mx(J["shoulder_L"]), "chest")
        add_bone(f"{side_name}Shoulder", mx(J["shoulder_L"]), mx(J["elbow_L"]), f"{side_name}ShoulderBase")
        add_bone(f"{side_name}Elbow", mx(J["elbow_L"]), mx(J["wrist_L"]), f"{side_name}Shoulder")
        add_bone(f"{side_name}Wrist", mx(J["wrist_L"]), mx(J["handTip_L"]), f"{side_name}Elbow")

        add_bone(f"{side_name}Hip", mx(J["hip_L"]), mx(J["knee_L"]), "hips")
        add_bone(f"{side_name}Knee", mx(J["knee_L"]), mx(J["ankle_L"]), f"{side_name}Hip")
        add_bone(f"{side_name}Ankle", mx(J["ankle_L"]), mx(J["toe_L"]), f"{side_name}Knee")

    bpy.ops.object.mode_set(mode="OBJECT")
    return rig


def assign_weights(obj, weight_fn):
    """Assign normalized vertex weights to an individual part BEFORE join_objs (prevents cross-bleed!)."""
    vgs = {vg.name: vg for vg in obj.vertex_groups}
    def get_vg(n):
        if n not in vgs:
            vgs[n] = obj.vertex_groups.new(name=n)
        return vgs[n]
    for v in obj.data.vertices:
        ws = [(bn, w) for bn, w in weight_fn(v.co) if w > 1e-5]
        tot = sum(w for _, w in ws)
        if tot <= 1e-5:
            get_vg("hips").add([v.index], 1.0, "REPLACE")
        else:
            for bn, w in ws:
                get_vg(bn).add([v.index], w / tot, "REPLACE")
    return obj


def bind_weights(obj, rig, weight_fn=None):
    obj.parent = rig
    mod = obj.modifiers.new(name="Armature", type="ARMATURE")
    mod.object = rig
    if weight_fn is not None:
        assign_weights(obj, weight_fn)


# =============================================================================
# 4. CHARACTER PARTS MODELING (Matching skater-I.webp, skater-angles.webp & poses!)
# =============================================================================

def build_materials():
    return {
        "hand":      make_mat("Mat_Hand",      "#d9b296", roughness=0.84),
        "skin":      make_mat("Mat_Skin",      "#292020", roughness=0.92),
        "hair":      make_mat("Mat_Hair",      "#2c2322", roughness=0.90),
        "hairLight": make_mat("Mat_HairLight", "#443735", roughness=0.88),
        "cap":       make_mat("Mat_Cap",       "#88746c", roughness=0.88),
        "capDark":   make_mat("Mat_CapDark",   "#5c4e48", roughness=0.90),
        "band":      make_mat("Mat_CapBand",   "#9d887e", roughness=0.86),
        "shirt":     make_mat("Mat_Shirt",     "#695b56", roughness=0.90, double_sided=True, use_vcol=True),
        "shirtPlain":make_mat("Mat_ShirtPlain","#675954", roughness=0.90, double_sided=True),
        "shirtIn":   make_mat("Mat_ShirtIn",   "#211a19", roughness=0.95, double_sided=True),
        "sleeve":    make_mat("Mat_Sleeve",    "#332927", roughness=0.90, double_sided=True),
        "shorts":    make_mat("Mat_Shorts",    "#554844", roughness=0.90, double_sided=True, use_vcol=True),
        "shortsPlain":make_mat("Mat_ShortsPlain","#544743", roughness=0.90, double_sided=True),
        "pocket":    make_mat("Mat_Pocket",    "#5c4d48", roughness=0.90),
        "flap":      make_mat("Mat_Flap",      "#72615b", roughness=0.88),
        "shoes":     make_mat("Mat_Shoes",     "#483b39", roughness=0.88),
        "shoeTrim":  make_mat("Mat_ShoeTrim",  "#3e3435", roughness=0.90, double_sided=True),
        "sole":      make_mat("Mat_Sole",      "#d0bca8", roughness=0.86),
        "soleDark":  make_mat("Mat_SoleDark",  "#a89381", roughness=0.90),
        "lace":      make_mat("Mat_Lace",      "#f0e4d4", roughness=0.84),
        "sock":      make_mat("Mat_Sock",      "#e2d3c0", roughness=0.88),
        "eye":       make_mat("Mat_Eye",       "#fcf3dd", roughness=0.35,
                              emissive_hex="#fff0c8", emissive_strength=0.65),
    }


def build_high_top(mats, side, xc):
    """Chunky faceted platform high-top sneaker strictly grounded at Z = 0.000!"""
    parts = []
    segs = 14

    def sole_ring(z, rx, yf, yb, y_off=0.0):
        ring = []
        for i in range(segs):
            a = 2 * math.pi * i / segs
            sx, cy = math.sin(a), -math.cos(a)  # -1 front (-Y), +1 back (+Y)
            y = (yf * (-cy)) if cy < 0 else (yb * cy)
            # Chunky wide sneaker toebox
            boxy = 1.0 + 0.05 * math.cos(4 * a)
            w = rx * boxy * (1.06 if cy < -0.15 else 0.94)
            ring.append(Vector((xc + w * sx, y + y_off, z)))
        return ring

    # 1. Outsole tread (Z = 0.000 .. 0.008) & chunky cream vulcanized platform midsole (Z = 0.007 .. 0.044)
    parts.append(loft_mesh(f"tread_{side}", [
        sole_ring(0.000, 0.072, -0.192, 0.098),
        sole_ring(0.008, 0.075, -0.196, 0.101),
    ], mats["soleDark"], cap_bottom=True, cap_top=True))
    parts.append(loft_mesh(f"sole_{side}", [
        sole_ring(0.007, 0.075, -0.196, 0.101),
        sole_ring(0.025, 0.078, -0.200, 0.103),
        sole_ring(0.044, 0.074, -0.194, 0.100),
    ], mats["sole"], cap_bottom=True, cap_top=True))

    # 2. Faceted rounded cream rubber toe cap flush on forefoot
    toe_levels = [
        (0.042, 0.073, 0.072, -0.122),
        (0.062, 0.069, 0.066, -0.118),
        (0.082, 0.059, 0.054, -0.108),
        (0.095, 0.040, 0.035, -0.098),
    ]
    toe_rings = []
    for z, rx, ry, cy in toe_levels:
        ring = []
        for i in range(12):
            a = 2 * math.pi * i / 12
            sx, cos_a = math.sin(a), math.cos(a)
            y_off = -ry * cos_a if cos_a >= 0 else -ry * 0.55 * cos_a
            ring.append(Vector((xc + sx * rx, cy + y_off, z)))
        toe_rings.append(ring)
    parts.append(loft_mesh(f"toecap_{side}", toe_rings, mats["sole"], cap_top=True))

    # 3. Dark structured high-top canvas upper + ankle collar
    up_levels = [
        (0.040, 0.071, -0.130, 0.094, 0.000),
        (0.068, 0.069, -0.122, 0.092, 0.000),
        (0.098, 0.064, -0.096, 0.088, 0.010),
        (0.132, 0.060, -0.076, 0.082, 0.020),
        (0.165, 0.057, -0.062, 0.078, 0.022),
        (0.174, 0.055, -0.056, 0.075, 0.018),
        (0.168, 0.044, -0.046, 0.062, 0.014),
    ]
    up_rings = []
    for z, rx, yf, yb, dip in up_levels:
        ring = []
        for i in range(14):
            a = 2 * math.pi * i / 14
            sx, ca = math.sin(a), math.cos(a)
            y = yf * ca if ca >= 0 else -yb * ca
            z_adj = z - dip * (max(0.0, ca) ** 2.2)
            ring.append(Vector((xc + sx * rx, y, z_adj)))
        up_rings.append(ring)
    parts.append(loft_mesh(f"upper_{side}", up_rings, mats["shoes"], cap_top=True))

    # Heel counter strip
    parts.append(make_box(f"heel_{side}", (xc, 0.084, 0.102), (0.022, 0.014, 0.092),
                          rot_euler=(-0.12, 0, 0), mat=mats["shoeTrim"]))

    # Padded tongue
    t_rings = [
        [Vector((xc - 0.032, -0.102, 0.084)), Vector((xc, -0.110, 0.086)), Vector((xc + 0.032, -0.102, 0.084))],
        [Vector((xc - 0.034, -0.084, 0.116)), Vector((xc, -0.092, 0.119)), Vector((xc + 0.034, -0.084, 0.116))],
        [Vector((xc - 0.034, -0.068, 0.148)), Vector((xc, -0.076, 0.152)), Vector((xc + 0.034, -0.068, 0.148))],
        [Vector((xc - 0.030, -0.056, 0.176)), Vector((xc, -0.063, 0.181)), Vector((xc + 0.030, -0.056, 0.176))],
    ]
    parts.append(loft_mesh(f"tongue_{side}", t_rings, mats["shoeTrim"], closed_u=False))

    # Crisscrossed flat cream shoelaces!
    lace_rows = [(0.098, -0.106, 0.072), (0.118, -0.092, 0.074), (0.138, -0.078, 0.074), (0.158, -0.066, 0.070)]
    for i in range(1, len(lace_rows)):
        z0, y0, w0 = lace_rows[i - 1]
        z1, y1, w1 = lace_rows[i]
        for sd in (-1, 1):
            pts = []
            for k in range(5):
                t = k / 4.0
                arch = math.sin(math.pi * t)
                x = xc + (sd * w0 * 0.48) * (1 - t) + (-sd * w1 * 0.48) * t
                z = z0 * (1 - t) + z1 * t
                y = (y0 * (1 - t) + y1 * t) - 0.005 - arch * (0.007 if sd > 0 else 0.002)
                pts.append(Vector((x, y, z)))
            parts.append(make_tube(f"lace_{side}_{i}_{sd}", pts, 0.0055, segs=4, mat=mats["lace"]))

    return join_objs(parts, f"Shoe_{side}")


def build_body_mesh(rig, mats):
    """Builds Skater_Body: oversized boxy T-shirt + collar well + shoulder caps +
    wide A-line cargo shorts with flush bellows pockets + slim calves + slouched socks + sneakers.
    Vertex weights are assigned PER PART before join_objs so shorts never cross-bleed onto Knee!"""
    parts = []

    def w_torso(co):
        z = co.z
        w_chest = smoothstep(0.75, 0.92, z)
        w_spine = (1.0 - w_chest) * smoothstep(0.66, 0.78, z)
        w_hips = max(0.0, 1.0 - w_chest - w_spine)
        return [("hips", w_hips), ("spine", w_spine), ("chest", w_chest)]

    # ---- 1. OVERSIZED BOXY T-SHIRT (Z = 0.630 .. 1.062) with crisp diagonal drape facets! ----
    tee_segs = 18
    tee_levels = [
        (0.672, 0.140, 0.110, 0.0, 0.0),  # tucked inner hem lip (seals underside!)
        (0.632, 0.178, 0.138, 1.0, 0.9),  # outer crisp boxy bottom hem
        (0.695, 0.184, 0.142, 0.7, 1.0),
        (0.778, 0.174, 0.132, 0.3, 0.85),
        (0.870, 0.168, 0.125, 0.1, 0.50),
        (0.955, 0.172, 0.122, 0.0, 0.20),
        (1.016, 0.158, 0.108, 0.0, 0.05),
        (1.048, 0.108, 0.088, 0.0, 0.0),
        (1.062, 0.078, 0.072, 0.0, 0.0),
    ]
    tee_rings, tee_cols = [], []
    for z, rx, ry, hem, crease in tee_levels:
        yl = (z - 0.635) * 1.06
        f_turn = math.asin(max(-0.7, min(0.7, 3.8 * yl - 0.58)))
        b_turn = math.asin(max(-0.7, min(0.7, 0.69 - 3.6 * yl)))
        ring, crow = [], []
        for i in range(tee_segs):
            angle = (i / float(tee_segs)) * 2 * math.pi
            front = max(0.0, math.cos(angle))
            back = max(0.0, -math.cos(angle))
            a = angle + crease * (f_turn * (front ** 2) - b_turn * (back ** 2)) * 0.72
            sx, cz = math.sin(a), math.cos(a)  # cz > 0 is front (-Y in Blender!)
            side_lift = hem * 0.032 * (abs(sx) ** 1.6)
            back_drape = hem * (-0.020 * max(0.0, -cz))
            front_drape = hem * (-0.018 * max(0.0, cz))
            diag_fold = crease * 0.011 * math.sin(a * 2 + yl * 8.5 + 0.5)
            rear_bag = max(0.0, -cz) * (hem * 0.022 + crease * 0.012)

            f_line = sx + 0.58 - 3.8 * yl
            b_line = sx - 0.69 + 3.6 * yl
            f_fold = max(0.0, 1.0 - abs(f_line) * 1.9) * front
            b_fold = max(0.0, 1.0 - abs(b_line) * 1.9) * back

            x = sx * (rx + diag_fold * 0.45)
            y_front_pos = cz * ry - rear_bag + diag_fold * 0.60 + crease * (f_fold * 0.056 - b_fold * 0.058)
            y = -y_front_pos  # -Y is front in Blender!
            zz = z + hem * (0.036 * math.sin(2 * a + 0.65) - 0.020 * cz) + side_lift + back_drape + front_drape
            ring.append(Vector((x, y, zz)))

            # Bold clean tonal return along the signature diagonal drape plane!
            f_ret = front * math.exp(-((f_line + 0.39) ** 2) / 0.13)
            b_ret = back * math.exp(-((b_line - 0.40) ** 2) / 0.14)
            underarm = (abs(sx) ** 4) * smoothstep(0.10, 0.22, yl) * (1.0 - smoothstep(0.28, 0.39, yl))
            val = max(0.45, 1.0 - crease * (0.38 * f_ret + 0.42 * b_ret) - 0.22 * underarm)
            crow.append((val, val, val, 1.0))
        tee_rings.append(ring)
        tee_cols.append(crow)
    parts.append(assign_weights(
        loft_mesh("Skater_Tee", tee_rings, mats["shirt"], closed_u=True, cap_bottom=True, ring_colors=tee_cols),
        w_torso,
    ))

    # Crewneck ribbed collar + sealed dark inner neck-well (ZERO see-through hole when neck detaches!)
    col_rings = []
    for z, rx, ry in [(1.048, 0.088, 0.082), (1.064, 0.084, 0.078), (1.074, 0.070, 0.065),
                      (1.062, 0.058, 0.054), (1.032, 0.054, 0.050)]:
        col_rings.append([Vector((math.sin(2 * math.pi * i / 14) * rx,
                                  -math.cos(2 * math.pi * i / 14) * ry,
                                  z - 0.008 * math.cos(2 * math.pi * i / 14))) for i in range(14)])
    parts.append(assign_weights(
        loft_mesh("Skater_Collar", col_rings, mats["shirtPlain"], closed_u=True, cap_bottom=True),
        lambda co: [("chest", 1.0)],
    ))
    parts.append(assign_weights(
        make_sphere("Skater_CollarWell", (0, 0, 1.044), (0.056, 0.052, 0.018), segs=12, rings=6, mat=mats["shirtIn"]),
        lambda co: [("chest", 1.0)],
    ))

    # Rounded torso shoulder plugs tucked flush inside dropped short sleeves (zero shoulder bulge or armpit gap!)
    for sd in (-1, 1):
        parts.append(assign_weights(
            make_sphere(f"ShPlug_{sd}", (sd * 0.126, 0.0, 0.976), (0.056, 0.064, 0.054),
                        segs=12, rings=8, mat=mats["shirtPlain"]),
            lambda co: [("chest", 1.0)],
        ))

    # ---- 2. UNIFIED SHORTS PELVIS + WIDE A-LINE PLEATED CARGO SHORTS ----
    hip_rings = [[Vector((math.sin(2 * math.pi * i / 14) * rx * (1 + 0.025 * math.cos(8 * math.pi * i / 14)),
                          -math.cos(2 * math.pi * i / 14) * ry * (1 + 0.025 * math.cos(8 * math.pi * i / 14)), z))
                  for i in range(14)]
                 for z, rx, ry in [(0.570, 0.118, 0.098), (0.618, 0.158, 0.120), (0.675, 0.164, 0.124),
                                   (0.735, 0.150, 0.114), (0.780, 0.132, 0.104)]]
    parts.append(assign_weights(
        loft_mesh("Skater_Pelvis", hip_rings, mats["shortsPlain"], closed_u=True, cap_bottom=True, cap_top=True),
        lambda co: [("hips", 1.0)],
    ))

    # Slanted hip slash-pocket trim lines (recessed cleanly on shorts hip, matches skater-I.webp!)
    for sd in (-1, 1):
        parts.append(assign_weights(
            make_box(f"HipPocket_{sd}", (sd * 0.144, -0.082, 0.635), (0.012, 0.014, 0.072),
                     rot_euler=(-0.18, sd * 0.36, -sd * 0.52), mat=mats["shirtIn"]),
            lambda co: [("hips", 1.0)],
        ))

    # Left & Right wide A-line cargo shorts legs + flush 3D bellows pockets + calves + socks + sneakers!
    for sd in (-1, 1):
        s_name = "left" if sd > 0 else "right"
        xc = sd * 0.112

        def w_shorts(co, _sn=s_name):
            # Strictly hips + Hip (NEVER Knee!), so wide shorts hem stays crisp during deep crouch & balance!
            w_h = smoothstep(0.555, 0.675, co.z)
            crotch = (1.0 - smoothstep(0.015, 0.078, abs(co.x))) * smoothstep(0.45, 0.58, co.z)
            w_h = max(w_h, crotch)
            return [("hips", w_h), (f"{_sn}Hip", 1.0 - w_h)]

        # Wide A-line cargo shorts leg with sealed dark inner lining wrapping around thigh (zero see-through in crouch!)
        s_segs = 14
        s_levels = [
            (0.515, 0.048, 0.052, 0.0, True),   # sealed inner sleeve hugging dark thigh (zero sky gap!)
            (0.440, 0.088, 0.094, 0.4, True),   # deep dark inner hem wall
            (0.382, 0.120, 0.125, 0.9, True),   # inner cuff turnback
            (0.368, 0.132, 0.136, 1.0, False),  # bold wide A-line hem!
            (0.408, 0.129, 0.133, 1.0, False),
            (0.502, 0.119, 0.123, 0.9, False),
            (0.600, 0.102, 0.108, 0.6, False),
            (0.665, 0.082, 0.092, 0.2, False),
            (0.708, 0.068, 0.082, 0.0, False),
        ]
        s_rings, s_cols = [], []
        for z, rx, ry, p_amt, is_in in s_levels:
            ring, crow = [], []
            x_flare = xc * (0.90 if z > 0.64 else 1.0) + sd * 0.022 * (1.0 - smoothstep(0.37, 0.66, z))
            for i in range(s_segs):
                a = 2 * math.pi * i / s_segs
                sx, ca = math.sin(a), math.cos(a)
                crease = 1.0 + 0.085 * p_amt * math.cos(a * 3 - sd * 0.5 + (z - 0.37) * 2.5)
                boxy = 1.0 + 0.045 * math.cos(a * 4)
                in_squash = 0.85 if (sx * sd < -0.25) else 1.0
                x = (xc if (is_in and z > 0.48) else x_flare) + sx * rx * crease * boxy * in_squash
                y = -ca * ry * crease * boxy
                ring.append(Vector((x, y, z)))
                pleat_v = 0.5 + 0.5 * math.cos(3 * a - sd * 0.5 + (z - 0.37) * 2.5)
                inseam = max(0.0, -sd * sx)
                hem_sh = 1.0 - smoothstep(0.374, 0.404, z)
                val = max(0.30, 1.0 - 0.20 * ((1 - pleat_v) ** 3) - 0.16 * (inseam ** 4) - 0.14 * hem_sh - (0.45 if is_in else 0.0))
                crow.append((val, val, val, 1.0))
            s_rings.append(ring)
            s_cols.append(crow)
        parts.append(assign_weights(
            loft_mesh(f"ShortsLeg_{sd}", s_rings, mats["shorts"], closed_u=True, cap_bottom=True, cap_top=True, ring_colors=s_cols),
            w_shorts,
        ))

        # Flush 3D Bellows Cargo Pocket seated snugly against outer thigh A-line slope!
        px = xc + sd * 0.130
        pz = 0.495
        p_rot = (0.0, sd * -0.085, -sd * 0.05)
        for pobj in (
            make_box(f"CargoBase_{sd}", (px, -0.008, pz), (0.026, 0.120, 0.136), rot_euler=p_rot, mat=mats["pocket"]),
            make_box(f"CargoPouch_{sd}_a", (px + sd * 0.011, -0.038, pz - 0.002), (0.022, 0.046, 0.126), rot_euler=p_rot, mat=mats["pocket"]),
            make_box(f"CargoPouch_{sd}_b", (px + sd * 0.011,  0.022, pz - 0.002), (0.022, 0.046, 0.126), rot_euler=p_rot, mat=mats["pocket"]),
            make_box(f"CargoPleat_{sd}", (px + sd * 0.015, -0.008, pz - 0.002), (0.008, 0.014, 0.124), rot_euler=p_rot, mat=mats["shortsPlain"]),
            make_box(f"CargoFlap_{sd}", (px + sd * 0.014, -0.008, pz + 0.060), (0.042, 0.128, 0.042), rot_euler=(0.0, sd * 0.14, -sd * 0.05), mat=mats["flap"]),
        ):
            parts.append(assign_weights(pobj, lambda co, _sn=s_name: [(f"{_sn}Hip", 1.0)]))

        # Slim dark leg / calf (Z = 0.14 .. 0.50, smoothly articulated across knee Z = 0.382!)
        calf_rings = [[Vector((xc + math.sin(2 * math.pi * i / 10) * r,
                               -math.cos(2 * math.pi * i / 10) * r * 1.04, z)) for i in range(10)]
                      for z, r in [(0.140, 0.032), (0.220, 0.034), (0.310, 0.038), (0.382, 0.043), (0.450, 0.047), (0.520, 0.050)]]
        parts.append(assign_weights(
            loft_mesh(f"Calf_{sd}", calf_rings, mats["skin"], closed_u=True, cap_bottom=True, cap_top=True),
            lambda co, _sn=s_name: [
                (f"{_sn}Hip", smoothstep(0.352, 0.415, co.z)),
                (f"{_sn}Knee", 1.0 - smoothstep(0.352, 0.415, co.z)),
            ],
        ))

        # Crinkled slouched cream socks (Z = 0.150 .. 0.256)
        sock_prof = [(0.150, 0.043, 0.000), (0.168, 0.054, 0.004), (0.184, 0.046, -0.002),
                     (0.200, 0.055, 0.005), (0.216, 0.045, -0.003), (0.232, 0.052, 0.003),
                     (0.246, 0.043, 0.000), (0.255, 0.037, 0.000)]
        sock_rings = []
        for z, r, tilt in sock_prof:
            ring = []
            for i in range(12):
                a = 2 * math.pi * i / 12
                wr = 1.0 + 0.06 * math.sin(a * 3 + z * 35)
                ring.append(Vector((xc + math.sin(a) * r * wr, -math.cos(a) * r * 1.06 * wr, z + tilt * math.sin(a + sd))))
            sock_rings.append(ring)
        parts.append(assign_weights(
            loft_mesh(f"Sock_{sd}", sock_rings, mats["sock"], closed_u=True, cap_top=True),
            lambda co, _sn=s_name: [
                (f"{_sn}Ankle", 1.0 - smoothstep(0.145, 0.175, co.z)),
                (f"{_sn}Knee", smoothstep(0.145, 0.175, co.z)),
            ],
        ))

        # Chunky platform high-top sneaker (strictly Z = 0.000, 100% bound to Ankle!)
        parts.append(assign_weights(build_high_top(mats, sd, xc), lambda co, _sn=s_name: [(f"{_sn}Ankle", 1.0)]))

    body = join_objs(parts, "Skater_Body")
    bind_weights(body, rig, None)
    return body


def build_arm_mesh(rig, mats, side_name, side):
    """Builds Skater_LeftArm / Skater_RightArm in clean relaxed A-pose (hands OUT of pockets!):
      - Wide flared triangular dropped short sleeve with dark inner lining
      - Baggy dark long-sleeve undershirt billowing cleanly above wrist cuff
      - Sculpted stylized 5-finger low-poly peach-tan hand (matching skater-poses-concept.webp!)"""
    parts = []
    mx = (lambda v: v.copy()) if side > 0 else mirror_x
    p_sh = mx(J["shoulder_L"])
    p_el = mx(J["elbow_L"])
    p_wr = mx(J["wrist_L"])
    u_dir = (p_el - p_sh).normalized()
    f_dir = (p_wr - p_el).normalized()

    def frame_for(d):
        ref = Vector((0, -1, 0))  # front
        side_v = ref.cross(d).normalized()
        fwd_v = d.cross(side_v).normalized()
        return side_v, fwd_v

    # 1. Wide flared triangular dropped short sleeve (smooth continuous slope from tee shoulder!)
    us, uf = frame_for(u_dir)
    ss_segs = 12
    ss_levels = [
        (-0.048, 0.042, 0.050, False),
        (-0.016, 0.060, 0.068, False),
        ( 0.032, 0.076, 0.082, False),
        ( 0.105, 0.094, 0.094, False),
        ( 0.178, 0.108, 0.103, False),  # crisp flared triangular wing hem!
        ( 0.170, 0.095, 0.091, True),   # dark inner sleeve lining!
        ( 0.110, 0.068, 0.068, True),
    ]
    ss_rings = []
    for t_len, r1, r2, _ in ss_levels:
        ctr = p_sh + u_dir * t_len
        ring = []
        for i in range(ss_segs):
            a = 2 * math.pi * i / ss_segs
            flare = 1.0 + 0.03 * math.cos(a * 3)
            ring.append(ctr + us * (math.sin(a) * r1 * flare) + uf * (math.cos(a) * r2 * flare))
        ss_rings.append(ring)
    short_slv = loft_mesh(f"{side_name}_ShortSlv", ss_rings, [mats["shirtPlain"], mats["shirtIn"]],
                          closed_u=True, cap_bottom=True, flip=(side < 0),
                          face_mats=lambda r, c: 1 if r >= 4 else 0)
    parts.append(short_slv)

    # 2. Baggy dark charcoal long-sleeve undershirt billowing cleanly above snug wrist cuff!
    ls_stations = [
        (p_sh + u_dir * 0.04, 0.048, 0.050, u_dir, 0.01),
        (p_sh + u_dir * 0.11, 0.054, 0.056, u_dir, 0.02),
        (p_el - u_dir * 0.02, 0.061, 0.063, (u_dir + f_dir).normalized(), 0.04),
        (p_el + f_dir * 0.052, 0.072, 0.074, f_dir, 0.06),  # signature baggy forearm puff!
        (p_el + f_dir * 0.110, 0.068, 0.070, f_dir, 0.05),  # bloused overhang above cuff!
        (p_wr - f_dir * 0.020, 0.042, 0.044, f_dir, 0.01),  # gathered wrist cuff top
        (p_wr + f_dir * 0.008, 0.035, 0.037, f_dir, 0.01),  # snug wrist cuff rim
        (p_wr + f_dir * 0.004, 0.025, 0.027, f_dir, 0.00),  # closed inner cuff rim
    ]
    ls_rings = []
    for k, (ctr, r1, r2, ax, wamp) in enumerate(ls_stations):
        sv, fv = frame_for(ax)
        ring = []
        for i in range(12):
            a = 2 * math.pi * i / 12
            wr = 1.0 + wamp * math.sin(a * 3 + k)
            ring.append(ctr + sv * (math.sin(a) * r1 * wr) + fv * (math.cos(a) * r2 * wr))
        ls_rings.append(ring)
    parts.append(loft_mesh(f"{side_name}_LongSlv", ls_rings, mats["sleeve"],
                           closed_u=True, cap_bottom=True, cap_top=True, flip=(side < 0)))

    # 3. Sculpted Stylized 5-Finger Low-Poly Peach-Tan Hand (matching skater-poses-concept.webp!)
    h_down = f_dir
    h_in = Vector((-side, 0.0, 0.0))
    h_in = (h_in - h_down * h_in.dot(h_down)).normalized()
    h_fwd = Vector((0.0, -1.0, 0.0))
    h_fwd = (h_fwd - h_down * h_fwd.dot(h_down) - h_in * h_fwd.dot(h_in)).normalized()

    def hpt(d, fw, inn):
        return p_wr + h_down * d + h_fwd * fw + h_in * inn

    # Wrist connector tucked inside cuff (zero gap on wrist bend!)
    w_rings = []
    for d, r_f, r_i in [(-0.012, 0.020, 0.016), (0.010, 0.022, 0.017)]:
        w_rings.append([hpt(d, math.cos(2 * math.pi * k / 8) * r_f, math.sin(2 * math.pi * k / 8) * r_i) for k in range(8)])
    parts.append(loft_mesh(f"{side_name}_Wrist", w_rings, mats["hand"], closed_u=True, cap_bottom=True, cap_top=True))

    # Faceted stylized trapezoid palm (thumb side forward +fw, pinky side back -fw)
    palm_prof = [
        (0.008,  0.022, -0.020,  0.015, -0.015),
        (0.036,  0.031, -0.027,  0.016, -0.015),
        (0.062,  0.029, -0.026,  0.014, -0.014),
    ]
    palm_rings = [[hpt(d, f_max, i_max), hpt(d, f_min, i_max), hpt(d, f_min, i_min), hpt(d, f_max, i_min)]
                  for d, f_max, f_min, i_max, i_min in palm_prof]
    parts.append(loft_mesh(f"{side_name}_Palm", palm_rings, mats["hand"], closed_u=True, cap_bottom=True, cap_top=True))

    # 4 individual sculpted stylized fingers (index, middle, ring, pinky — gentle natural inward curl!)
    finger_specs = [
        ( 0.021, 0.045, 0.0070),  # index
        ( 0.007, 0.050, 0.0072),  # middle
        (-0.008, 0.046, 0.0068),  # ring
        (-0.022, 0.036, 0.0060),  # pinky
    ]
    for f_i, (fw_pos, f_len, f_rad) in enumerate(finger_specs):
        pts = [
            hpt(0.058, fw_pos, 0.000),
            hpt(0.058 + f_len * 0.52, fw_pos, 0.004),
            hpt(0.058 + f_len, fw_pos, 0.013),
        ]
        parts.append(make_tube(f"{side_name}_Fing_{f_i}", pts, lambda t, r=f_rad: r * (1.0 - 0.25 * t),
                               segs=5, mat=mats["hand"]))

    # Articulated angled stylized thumb extending forward-inward cleanly!
    th_pts = [
        hpt(0.022, 0.025, 0.006),
        hpt(0.042, 0.044, 0.012),
        hpt(0.058, 0.052, 0.017),
    ]
    parts.append(make_tube(f"{side_name}_Thumb", th_pts, lambda t: 0.0088 * (1.0 - 0.22 * t), segs=5, mat=mats["hand"]))

    arm_obj = join_objs(parts, f"Skater_{'Left' if side > 0 else 'Right'}Arm")

    # Smooth analytic arm skin weights along shoulder -> elbow -> wrist!
    def arm_weights(co):
        v_sh = co - p_sh
        t_u = v_sh.dot(u_dir)
        len_u = (p_el - p_sh).length
        v_el = co - p_el
        t_f = v_el.dot(f_dir)
        len_f = (p_wr - p_el).length

        # Upper shoulder cap blends smoothly between ShoulderBase & Shoulder (zero step when arm raises!)
        if t_u < 0.075:
            w_sh = 0.25 + 0.75 * smoothstep(-0.042, 0.068, t_u)
            return [(f"{side_name}ShoulderBase", 1.0 - w_sh), (f"{side_name}Shoulder", w_sh)]
        if t_f < 0.052:
            w_el = smoothstep(len_u - 0.055, len_u + 0.045, t_u)
            return [(f"{side_name}Shoulder", 1.0 - w_el), (f"{side_name}Elbow", w_el)]
        w_wr = smoothstep(len_f - 0.030, len_f + 0.005, t_f)
        return [(f"{side_name}Elbow", 1.0 - w_wr), (f"{side_name}Wrist", w_wr)]

    bind_weights(arm_obj, rig, arm_weights)
    return arm_obj


def build_neck_mesh(rig, mats):
    """Skater_Neck: short slim dark neck seated cleanly in collar well, skinned to neckBase & neck."""
    neck_rings = [[Vector((math.sin(2 * math.pi * i / 10) * r,
                           z_off - math.cos(2 * math.pi * i / 10) * r, z)) for i in range(10)]
                  for z, r, z_off in [(1.032, 0.051, 0.000), (1.055, 0.050, -0.001), (1.080, 0.046, -0.002),
                                      (1.106, 0.047, -0.003), (1.132, 0.052, 0.002), (1.152, 0.046, 0.005)]]
    neck = loft_mesh("Skater_Neck", neck_rings, mats["skin"], closed_u=True, cap_bottom=True, cap_top=True)
    bind_weights(neck, rig, lambda co: [
        ("neckBase", 1.0 - smoothstep(1.052, 1.115, co.z)),
        ("neck", smoothstep(1.052, 1.115, co.z)),
    ])
    return neck


def build_face_mesh(mats):
    """Skater_Face: stylized dark low-poly kid head (1.16x proportions), ears, and bright glowing vertical pill eyes!
    Exported in head-local space (origin = head bone J['head']) for clean detachment."""
    parts = []
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=12, radius=1.0)
    for v in bm.verts:
        x, y_up, z_fwd = v.co.x, v.co.z, -v.co.y
        jaw = smoothstep(0.10, 0.95, -y_up)
        front = max(0.0, z_fwd)
        cheek = math.exp(-((abs(x) - 0.55) ** 2 / 0.08 + (y_up + 0.12) ** 2 / 0.10))
        socket = math.exp(-((abs(x) - 0.36) ** 2 / 0.04 + (y_up - 0.09) ** 2 / 0.025))
        z_fwd += front * (0.060 * cheek - 0.022 * socket + 0.048 * math.exp(-(x * x / 0.035 + (y_up + 0.04) ** 2 / 0.075)))
        nx = x * 0.156 * (1.0 - 0.18 * jaw)
        nz = 0.144 + y_up * 0.158 + 0.022 * jaw
        ny = -(0.010 + z_fwd * 0.148 * (1.0 - 0.08 * jaw) + 0.020 * jaw * front)
        v.co = Vector((nx, ny, nz))
    for f in bm.faces:
        f.smooth = False
    m = bpy.data.meshes.new("face_cranium")
    bm.to_mesh(m)
    bm.free()
    cranium = bpy.data.objects.new("face_cranium", m)
    bpy.context.collection.objects.link(cranium)
    cranium.data.materials.append(mats["skin"])
    parts.append(cranium)

    # Stylized ears + bright glowing cream vertical pill eyes seated cleanly on face front!
    for sd in (-1, 1):
        parts.append(make_sphere(f"ear_{sd}", (sd * 0.150, 0.008, 0.122), (0.030, 0.028, 0.046),
                                 segs=10, rings=8, mat=mats["skin"], rot_euler=(0.0, sd * 0.15, sd * 0.24)))
        parts.append(make_sphere(f"eye_{sd}", (sd * 0.054, -0.153, 0.136), (0.016, 0.008, 0.028),
                                 segs=12, rings=8, mat=mats["eye"], smooth=True,
                                 rot_euler=(0.0, 0.0, -sd * 0.26)))

    return join_objs(parts, "Skater_Face")


def hair_spike_obj(name, pos, length, width, thickness, bend_x, bend_fwd, rot_xyz, mat):
    """Curved low-poly anime hair spike tapering cleanly to a sharp tip (head-local space)."""
    sections = 5
    rings = []
    for i in range(sections + 1):
        t = i / float(sections)
        w = width * ((1.0 - t) ** 0.68) * (1.0 - 0.12 * t) + 0.05 * width * t
        th = thickness * ((1.0 - t) ** 0.80) + 0.05 * thickness * t
        cx = bend_x * t * t
        cz = -length * t
        cy = -bend_fwd * t * t
        r_x = width * 0.22 * math.sin(math.pi * t)
        r_f = thickness * 0.38 * math.sin(math.pi * t)
        rings.append([
            Vector((cx + r_x, cy - th - r_f, cz)),
            Vector((cx - w,   cy + th * 0.12, cz)),
            Vector((cx,       cy + th * 0.72, cz)),
            Vector((cx + w,   cy + th * 0.12, cz)),
        ])
    rot = Euler(rot_xyz).to_matrix()
    p0 = Vector(pos)
    t_rings = [[p0 + rot @ v for v in ring] for ring in rings]
    return loft_mesh(name, t_rings, mat=mat, closed_u=True, cap_bottom=True, cap_top=True)


def build_head_hair_cap(mats):
    """Skater_Head: full under-cap hair dome + spiky anime low-poly hair tufts +
    backward 6-panel snapback cap with centered arched front cutout & downward-sloping rear visor!"""
    parts = []
    S = 0.96

    # 1. Under-cap hair dome (sized cleanly for 1.16x kid head!)
    parts.append(make_sphere("HairDome", (0.0, 0.008, 0.208), (0.174, 0.168, 0.158),
                             segs=16, rings=10, mat=mats["hair"]))

    # 2. Spiky outward-sweeping anime low-poly hair tufts (lifted cleanly above glowing eyes!)
    # (pos_xyz_blender, len, w, t, bendX, bendFwd, rot_euler_blender, is_light)
    spikes = [
        # Layered forehead bangs parting gently ABOVE the glowing vertical eyes
        ((-0.034, -0.124, 0.244), 0.098, 0.044, 0.026, -0.040,  0.046, (-0.28, -0.18,  0.14), True),
        (( 0.038, -0.122, 0.244), 0.096, 0.044, 0.025,  0.042,  0.044, (-0.26,  0.22, -0.18), False),
        ((-0.092, -0.100, 0.236), 0.118, 0.044, 0.027, -0.056,  0.040, (-0.18, -0.38,  0.42), True),
        (( 0.096, -0.096, 0.234), 0.116, 0.044, 0.027,  0.056,  0.038, (-0.18,  0.38, -0.44), True),
        (( 0.002, -0.132, 0.250), 0.082, 0.036, 0.022,  0.008,  0.044, (-0.30,  0.04, -0.04), False),
        # Outer spiky tips flaring cleanly past temples/ears (signature anime silhouette!)
        ((-0.138, -0.044, 0.204), 0.124, 0.042, 0.026, -0.052,  0.018, (-0.08, -0.34,  0.78), False),
        (( 0.138, -0.042, 0.202), 0.122, 0.042, 0.026,  0.052,  0.018, (-0.08,  0.34, -0.78), True),
        ((-0.142,  0.024, 0.172), 0.116, 0.040, 0.025, -0.046, -0.022, ( 0.10, -0.26,  1.22), False),
        (( 0.142,  0.024, 0.172), 0.114, 0.040, 0.025,  0.046, -0.022, ( 0.10,  0.26, -1.22), False),
        # Crisp nape flicks peeking below the downward-sloping rear cap brim
        ((-0.090,  0.110, 0.156), 0.118, 0.042, 0.025, -0.038, -0.052, ( 0.30, -0.22,  2.15), False),
        (( 0.090,  0.110, 0.156), 0.116, 0.042, 0.025,  0.038, -0.052, ( 0.30,  0.22, -2.15), False),
        ((-0.036,  0.126, 0.146), 0.114, 0.040, 0.024, -0.018, -0.056, ( 0.34, -0.12,  2.78), False),
        (( 0.038,  0.126, 0.146), 0.112, 0.040, 0.024,  0.018, -0.056, ( 0.34,  0.12, -2.78), False),
        (( 0.000,  0.130, 0.136), 0.102, 0.036, 0.022,  0.000, -0.048, ( 0.32,  0.00,  math.pi), False),
    ]
    for i, (pos, ln, w, t, bx, bf, rot, lit) in enumerate(spikes):
        parts.append(hair_spike_obj(f"Spike_{i}", pos, ln, w, t, bx, bf, rot,
                                    mats["hairLight"] if lit else mats["hair"]))

    # 3. Backward 6-Panel Snapback Cap pitched cleanly BACK (-0.28 rad X):
    #    front snapback strap sits HIGH & CENTERED above bangs, rear visor slopes DOWN behind nape!
    hat_pivot = Vector((0.0, 0.012, 0.218))
    hat_euler = (-0.28, 0.0, 0.0)
    hat_rot = Euler(hat_euler).to_matrix()

    def hp(x, y_fwd_pos, z_up):
        return hat_pivot + hat_rot @ Vector((x * S, -y_fwd_pos * S, z_up * S))

    def crown_pt(angle, u):
        dist = abs(math.atan2(math.sin(angle), math.cos(angle)))
        arch = 0.36 * math.cos(dist * math.pi / 0.84) if dist < 0.42 else 0.0
        phi = arch * (1 - u) + (math.pi * 0.495) * u
        swell = math.sin(u * math.pi)
        rib = 1.0 + 0.014 * abs(math.sin(3 * angle)) * swell
        x = math.sin(angle) * (0.190 * math.cos(phi) + 0.008 * swell) * rib
        z_up = 0.004 + 0.172 * (math.sin(phi) ** 0.88)
        z_fwd = math.cos(angle) * (0.184 * math.cos(phi) + 0.008 * swell) * rib
        return hp(x, z_fwd, z_up)

    c_rings = [[crown_pt(s * math.pi / 12.0, r / 7.0) for s in range(24)] for r in range(8)]
    parts.append(loft_mesh("CapCrown", c_rings, mats["cap"], closed_u=True, cap_top=True))

    # Hair backing inside front arched snapback cutout (zero gap from any angle!)
    parts.append(make_sphere("CapHairBack", hat_pivot + hat_rot @ Vector((0, 0.002, 0.012)),
                             (0.178, 0.174, 0.142), segs=18, rings=10, mat=mats["hair"],
                             rot_euler=hat_euler))

    # Compact curved baseball-cap bill sloping cleanly downward behind the nape!
    v_segs, v_rows = 14, 5
    start_a, end_a = math.pi * 0.68, math.pi * 1.32
    v_top, v_bot = [], []
    for r in range(v_rows + 1):
        u = r / float(v_rows)
        tr, br = [], []
        for s in range(v_segs + 1):
            v = s / float(v_segs)
            a = start_a + (end_a - start_a) * v
            cw = math.sin(v * math.pi)
            reach = -0.012 + u * (0.032 + 0.132 * (cw ** 0.60))
            xr = 0.186 + reach * (0.68 + 0.18 * cw)
            zr = 0.180 + reach
            cup = -0.022 * u * (1.0 - cw * cw)
            slope = -u * (0.050 + 0.028 * cw) - 0.056 * u * u * cw
            th = (0.013 * (1 - u) + 0.008 * u) * (0.6 + 0.4 * cw)
            x, zf, zu = math.sin(a) * xr, math.cos(a) * zr, 0.014 + slope + cup
            tr.append(hp(x, zf, zu + th * 0.55))
            br.append(hp(x, zf, zu - th * 0.45))
        v_top.append(tr)
        v_bot.append(br)
    v_bm = bmesh.new()
    tv = [[v_bm.verts.new(p) for p in ring] for ring in v_top]
    bv = [[v_bm.verts.new(p) for p in ring] for ring in v_bot]
    for r in range(v_rows):
        for c in range(v_segs):
            v_bm.faces.new((tv[r][c], tv[r + 1][c], tv[r + 1][c + 1], tv[r][c + 1]))
            v_bm.faces.new((bv[r][c], bv[r][c + 1], bv[r + 1][c + 1], bv[r + 1][c]))
    for c in range(v_segs):
        v_bm.faces.new((tv[v_rows][c], bv[v_rows][c], bv[v_rows][c + 1], tv[v_rows][c + 1]))
        v_bm.faces.new((tv[0][c], tv[0][c + 1], bv[0][c + 1], bv[0][c]))
    for r in range(v_rows):
        v_bm.faces.new((tv[r][0], bv[r][0], bv[r + 1][0], tv[r + 1][0]))
        v_bm.faces.new((tv[r][v_segs], tv[r + 1][v_segs], bv[r + 1][v_segs], bv[r][v_segs]))
    for f in v_bm.faces:
        f.smooth = False
    bmesh.ops.recalc_face_normals(v_bm, faces=v_bm.faces)
    vm = bpy.data.meshes.new("CapVisor")
    v_bm.to_mesh(vm)
    v_bm.free()
    v_obj = bpy.data.objects.new("CapVisor", vm)
    bpy.context.collection.objects.link(v_obj)
    v_obj.data.materials.append(mats["cap"])
    parts.append(v_obj)

    # 6-panel seam ridges + top button + sweatband + arched cutout border + 5-dot snapback strap!
    for k in range(6):
        a = (k / 6.0) * 2 * math.pi + math.pi / 6.0
        parts.append(make_tube(f"CapSeam_{k}", [crown_pt(a, r / 7.0) for r in range(8)], 0.0026, segs=4, mat=mats["capDark"]))
    parts.append(make_sphere("CapBtn", hp(0, 0, 0.178), (0.017, 0.017, 0.008), segs=8, rings=4, mat=mats["capDark"]))

    band_pts = [hp(math.sin(0.41 + (2 * math.pi - 0.82) * i / 18.0) * 0.191,
                   math.cos(0.41 + (2 * math.pi - 0.82) * i / 18.0) * 0.185, 0.010) for i in range(19)]
    parts.append(make_tube("CapBand", band_pts, 0.0064, segs=5, mat=mats["capDark"]))
    arch_pts = []
    for i in range(11):
        a = -0.42 + 0.84 * (i / 10.0)
        phi = math.cos((abs(a) / 0.42) * (math.pi / 2.0)) * 0.36
        arch_pts.append(hp(math.sin(a) * 0.192 * math.cos(phi),
                           math.cos(a) * 0.186 * math.cos(phi),
                           0.005 + 0.172 * (math.sin(phi) ** 0.88)))
    parts.append(make_tube("CapArch", arch_pts, 0.0058, segs=5, mat=mats["capDark"]))

    strap_rings = []
    for i in range(11):
        a = -0.44 + 0.88 * (i / 10.0)
        strap_rings.append([hp(math.sin(a) * (r + 0.006), math.cos(a) * r, z)
                            for z, r in [(0.002, 0.181), (0.029, 0.181), (0.029, 0.191), (0.002, 0.191)]])
    parts.append(loft_mesh("CapStrap", strap_rings, mats["band"], closed_u=True, cap_bottom=True, cap_top=True))
    for k, frac in enumerate((-0.28, -0.14, 0.0, 0.14, 0.28)):
        parts.append(make_sphere(f"CapStud_{k}", hp(math.sin(frac) * 0.196, math.cos(frac) * 0.193, 0.016),
                                 (0.0048, 0.0048, 0.0048), segs=6, rings=4, mat=mats["hair"]))

    return join_objs(parts, "Skater_Head")


# =============================================================================
# 5. MAIN EXPORT
# =============================================================================

def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rig = build_armature()
    mats = build_materials()

    build_body_mesh(rig, mats)
    build_arm_mesh(rig, mats, "left", 1)
    build_arm_mesh(rig, mats, "right", -1)
    build_neck_mesh(rig, mats)
    # Face & Head-Hair-Cap exported in head-local space (unskinned rigid meshes mounted to head socket in JS!)
    build_face_mesh(mats)
    build_head_hair_cap(mats)

    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        export_yup=True,
        export_apply=False,
        export_animations=False,
        export_skins=True,
        export_texcoords=False,
        export_normals=True,
        export_attributes=True,
    )
    tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons)
               for o in bpy.data.objects if o.type == "MESH")
    size_kb = os.path.getsize(OUT_GLB) / 1024.0
    print(f"[OK] {OUT_GLB}: {tris:,} tris, {size_kb:.1f} KB")


if __name__ == "__main__":
    main()
