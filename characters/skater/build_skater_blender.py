#!/usr/bin/env python3
"""
Blender 4.0+ full-body character modeling, rigging, and skinning generator for
K-3D-Asset Alley Skater I (골목의 아이 — 소년 플레이어).

Matches:
  - characters/skater/skater-I.webp                       (pocket stance concept)
  - characters/skater/skater-angles.webp                  (4-angle turnaround & detail sheet)
  - characters/skater/references/skater-poses-concept.webp (hands-out everyday poses)

Exports a clean, full-body skeletally rigged GLB:
  - characters/skater/skater.glb
    Total height: 1.54m, feet strictly grounded at Z = 0.000, -Y forward (+Z in Three.js).
    Rest pose: relaxed everyday A-pose (hands out of pockets) for twist-free posing
    across pocket stance and everyday full-body poses (relaxed, walk, wave,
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
        bsdf.inputs["Specular IOR Level"].default_value = 0.14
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
# 2. BMESH GEOMETRY BUILDERS (Bold Faceted Flat-Shaded Low-Poly Aesthetic)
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
# 3. FULL-BODY BLENDER ARMATURE (21 Bones, Clean Relaxed A-Pose, 1.54m Height)
# =============================================================================

# Exact joint positions in Blender Z-up, -Y forward (+X = character left)
# Head ratio tuned to ~1:3.5 of 1.54m total height (~0.44m), shorter neck (-30%),
# trimmer dropped shoulders (-10% width), and feet strictly grounded at Z = 0.000.
J = {
    "root":        Vector((0.000,  0.000, 0.000)),
    "hips":        Vector((0.000,  0.000, 0.655)),
    "spine":       Vector((0.000,  0.000, 0.680)),
    "chest":       Vector((0.000,  0.000, 0.840)),
    "neckBase":    Vector((0.000,  0.000, 1.012)),
    "neck":        Vector((0.000,  0.000, 1.032)),
    "head":        Vector((0.000, -0.004, 1.058)),
    # Arms: trimmer dropped-shoulder slope (-10% width), naturally angled downward
    "shBase_L":    Vector(( 0.095, 0.000, 0.986)),
    "shoulder_L":  Vector(( 0.126, 0.000, 0.964)),
    "elbow_L":     Vector(( 0.175, 0.008, 0.798)),
    "wrist_L":     Vector(( 0.193, -0.008, 0.644)),
    "handTip_L":   Vector(( 0.199, -0.014, 0.544)),
    # Legs: clean neutral stance, sneakers grounded strictly at Z = 0.000
    "hip_L":       Vector(( 0.106, 0.000, 0.645)),
    "knee_L":      Vector(( 0.112, -0.004, 0.376)),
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
    add_bone("hips", J["hips"], Vector((0, 0, 0.74)), "root")
    add_bone("spine", J["spine"], J["chest"], "hips")
    add_bone("chest", J["chest"], Vector((0, 0, 1.02)), "spine")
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
    """Assign normalized vertex weights to an individual part BEFORE join_objs."""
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
# 4. CHARACTER PARTS MODELING
# =============================================================================

def build_materials():
    # Calibrated against NeutralToneMapping toe (-0.04) + warm index.html lights so
    # rendered RGB lands right on reference targets (Shirt #53423d, Shorts #473831, Cap #645048).
    # Shoes, socks, eyes, and Mat_Hand (#d9b296) are preserved unchanged!
    return {
        "hand":      make_mat("Mat_Hand",      "#d9b296", roughness=0.84),
        "skin":      make_mat("Mat_Skin",      "#292323", roughness=0.92),
        "hair":      make_mat("Mat_Hair",      "#2f2828", roughness=0.90),
        "hairLight": make_mat("Mat_HairLight", "#493e3c", roughness=0.88),
        "cap":       make_mat("Mat_Cap",       "#776f69", roughness=0.88),
        "capDark":   make_mat("Mat_CapDark",   "#554e4a", roughness=0.90),
        "band":      make_mat("Mat_CapBand",   "#8a817a", roughness=0.86),
        "shirt":     make_mat("Mat_Shirt",     "#635e5c", roughness=0.90, double_sided=True, use_vcol=True),
        "shirtPlain":make_mat("Mat_ShirtPlain","#605b59", roughness=0.90, double_sided=True),
        "shirtIn":   make_mat("Mat_ShirtIn",   "#1f1a1a", roughness=0.95, double_sided=True),
        "sleeve":    make_mat("Mat_Sleeve",    "#35302f", roughness=0.90, double_sided=True),
        "shorts":    make_mat("Mat_Shorts",    "#56534f", roughness=0.90, double_sided=True, use_vcol=True),
        "shortsPlain":make_mat("Mat_ShortsPlain","#53504c", roughness=0.90, double_sided=True),
        "pocket":    make_mat("Mat_Pocket",    "#585450", roughness=0.90),
        "flap":      make_mat("Mat_Flap",      "#65605c", roughness=0.88),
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
    """Chunky faceted platform high-top sneaker strictly grounded at Z = 0.000 (PRESERVED)."""
    parts = []
    segs = 14

    def sole_ring(z, rx, yf, yb, y_off=0.0):
        ring = []
        for i in range(segs):
            a = 2 * math.pi * i / segs
            sx, cy = math.sin(a), -math.cos(a)  # -1 front (-Y), +1 back (+Y)
            y = (yf * (-cy)) if cy < 0 else (yb * cy)
            boxy = 1.0 + 0.05 * math.cos(4 * a)
            w = rx * boxy * (1.06 if cy < -0.15 else 0.94)
            ring.append(Vector((xc + w * sx, y + y_off, z)))
        return ring

    parts.append(loft_mesh(f"tread_{side}", [
        sole_ring(0.000, 0.072, -0.192, 0.098),
        sole_ring(0.008, 0.075, -0.196, 0.101),
    ], mats["soleDark"], cap_bottom=True, cap_top=True))
    parts.append(loft_mesh(f"sole_{side}", [
        sole_ring(0.007, 0.075, -0.196, 0.101),
        sole_ring(0.025, 0.078, -0.200, 0.103),
        sole_ring(0.044, 0.074, -0.194, 0.100),
    ], mats["sole"], cap_bottom=True, cap_top=True))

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

    parts.append(make_box(f"heel_{side}", (xc, 0.084, 0.102), (0.022, 0.014, 0.092),
                          rot_euler=(-0.12, 0, 0), mat=mats["shoeTrim"]))

    t_rings = [
        [Vector((xc - 0.032, -0.102, 0.084)), Vector((xc, -0.110, 0.086)), Vector((xc + 0.032, -0.102, 0.084))],
        [Vector((xc - 0.034, -0.084, 0.116)), Vector((xc, -0.092, 0.119)), Vector((xc + 0.034, -0.084, 0.116))],
        [Vector((xc - 0.034, -0.068, 0.148)), Vector((xc, -0.076, 0.152)), Vector((xc + 0.034, -0.068, 0.148))],
        [Vector((xc - 0.030, -0.056, 0.176)), Vector((xc, -0.063, 0.181)), Vector((xc + 0.030, -0.056, 0.176))],
    ]
    parts.append(loft_mesh(f"tongue_{side}", t_rings, mats["shoeTrim"], closed_u=False))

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
    """Builds Skater_Body:
      - Large-faceted oversized boxy T-shirt with one crisp diagonal drape shadow (Items 3 & 7)
      - Wide A-line cargo shorts with flush pockets sharing exact shorts skin weights (Items 1 & 7)
      - Recessed slanted front-hip slash pockets for clean pocket stance tuck (Item 4)
      - Preserved calves, slouched socks, and chunky platform high-top sneakers."""
    parts = []

    def w_torso(co):
        z = co.z
        w_chest = smoothstep(0.73, 0.90, z)
        w_spine = (1.0 - w_chest) * smoothstep(0.64, 0.76, z)
        w_hips = max(0.0, 1.0 - w_chest - w_spine)
        return [("hips", w_hips), ("spine", w_spine), ("chest", w_chest)]

    # ---- 1. LARGE-FACETED OVERSIZED BOXY T-SHIRT (Z = 0.610 .. 1.028) ----
    # 10 radial segments x 6 outer rings -> ~15 bold clean flat-shaded faces across front & back!
    tee_segs = 10
    tee_levels = [
        # (z, rx, ry, hem_amt, is_inner)
        (0.652, 0.132, 0.104, 0.0, True),   # inner sealed underside lip
        (0.610, 0.170, 0.132, 1.0, False),  # crisp boxy hem
        (0.688, 0.174, 0.134, 0.6, False),  # lower waist drape
        (0.790, 0.162, 0.122, 0.2, False),  # mid chest
        (0.892, 0.158, 0.114, 0.0, False),  # upper chest
        (0.974, 0.146, 0.102, 0.0, False),  # smooth dropped shoulder slope (no pad bump!)
        (1.022, 0.076, 0.070, 0.0, False),  # crewneck base
    ]
    tee_rings, tee_cols = [], []
    for z, rx, ry, hem, is_in in tee_levels:
        u = max(0.0, min(1.0, (z - 0.610) / 0.412))
        ring, crow = [], []
        for i in range(tee_segs):
            # Offset half-step so front & back have broad flat architectural panels
            a = ((i + 0.5) / float(tee_segs)) * 2 * math.pi
            sx, cz = math.sin(a), math.cos(a)  # cz > 0 is front (-Y in Blender)
            # Clean gentle boxy side lift at hem + subtle lower back drape
            side_lift = hem * 0.026 * (abs(sx) ** 1.6)
            back_drape = hem * (-0.016 * max(0.0, -cz))
            front_drape = hem * (-0.012 * max(0.0, cz))
            rear_bag = max(0.0, -cz) * (hem * 0.018 + (1.0 - u) * 0.010)
            # Single clean architectural diagonal crease across front & back (no noisy ripples!)
            diag_f = sx - (u - 0.45) * 1.45
            diag_b = -sx - (u - 0.45) * 1.35
            front_w = max(0.0, cz)
            back_w = max(0.0, -cz)
            ridge = 0.014 * (1.0 - u * 0.7) * (
                front_w * max(0.0, 1.0 - abs(diag_f) * 1.8)
                - back_w * max(0.0, 1.0 - abs(diag_b) * 1.8)
            )
            x = sx * rx
            y = -(cz * ry - rear_bag + ridge)
            zz = z + side_lift + back_drape + front_drape
            ring.append(Vector((x, y, zz)))

            # ONE crisp diagonal tonal split (upper-left darker, lower-right lighter — matching skater-angles detail #2!)
            if is_in:
                val = 0.55
            else:
                split_f = smoothstep(-0.18, 0.18, diag_f)
                split_b = smoothstep(-0.18, 0.18, diag_b)
                tone_f = 0.77 + 0.23 * split_f
                tone_b = 0.80 + 0.20 * split_b
                val = front_w * tone_f + back_w * tone_b + (1.0 - front_w - back_w) * 0.90
            crow.append((val, val, val, 1.0))
        tee_rings.append(ring)
        tee_cols.append(crow)
    parts.append(assign_weights(
        loft_mesh("Skater_Tee", tee_rings, mats["shirt"], closed_u=True, cap_bottom=True, ring_colors=tee_cols),
        w_torso,
    ))

    # Crewneck ribbed collar + sealed dark inner neck-well (zero see-through when neck detaches)
    col_rings = []
    for z, rx, ry in [(1.012, 0.084, 0.078), (1.028, 0.080, 0.074), (1.036, 0.066, 0.062),
                      (1.024, 0.056, 0.052), (0.996, 0.052, 0.048)]:
        col_rings.append([Vector((math.sin(2 * math.pi * i / 12) * rx,
                                  -math.cos(2 * math.pi * i / 12) * ry,
                                  z - 0.006 * math.cos(2 * math.pi * i / 12))) for i in range(12)])
    parts.append(assign_weights(
        loft_mesh("Skater_Collar", col_rings, mats["shirtPlain"], closed_u=True, cap_bottom=True),
        lambda co: [("chest", 1.0)],
    ))
    parts.append(assign_weights(
        make_sphere("Skater_CollarWell", (0, 0, 1.012), (0.054, 0.050, 0.018), segs=10, rings=6, mat=mats["shirtIn"]),
        lambda co: [("chest", 1.0)],
    ))

    # Compact shoulder socket plugs tucked strictly INSIDE the dropped tee contour (smooth wave + zero pad bump!)
    for sd in (-1, 1):
        parts.append(assign_weights(
            make_sphere(f"ShPlug_{sd}", (sd * 0.106, 0.0, 0.946), (0.046, 0.052, 0.044),
                        segs=10, rings=6, mat=mats["shirtPlain"]),
            lambda co: [("chest", 1.0)],
        ))

    # ---- 2. UNIFIED SHORTS PELVIS + LARGE-FACETED A-LINE CARGO SHORTS ----
    hip_rings = [[Vector((math.sin(2 * math.pi * i / 10) * rx,
                          -math.cos(2 * math.pi * i / 10) * ry, z))
                  for i in range(10)]
                 for z, rx, ry in [(0.558, 0.114, 0.095), (0.608, 0.152, 0.116), (0.658, 0.158, 0.118),
                                   (0.715, 0.144, 0.110), (0.755, 0.128, 0.100)]]
    parts.append(assign_weights(
        loft_mesh("Skater_Pelvis", hip_rings, mats["shortsPlain"], closed_u=True, cap_bottom=True, cap_top=True),
        lambda co: [("hips", 1.0)],
    ))

    # Left & Right A-line cargo shorts legs + flush slash pockets + extra-flush bellows cargo pockets + calves + socks + sneakers!
    for sd in (-1, 1):
        s_name = "left" if sd > 0 else "right"
        xc = sd * 0.112

        def w_shorts(co, _sn=s_name):
            # Shared identically by ShortsLeg, HipPocket, AND CargoPocket (ZERO separation in all 7 poses!)
            w_h = smoothstep(0.540, 0.655, co.z)
            crotch = (1.0 - smoothstep(0.015, 0.078, abs(co.x))) * smoothstep(0.44, 0.56, co.z)
            w_h = max(w_h, crotch)
            return [("hips", w_h), (f"{_sn}Hip", 1.0 - w_h)]

        # Large-faceted wide A-line cargo shorts leg (10 segs x 5 outer levels + dark inner thigh seal!)
        s_segs = 10
        s_levels = [
            (0.510, 0.048, 0.052, True),   # sealed dark inner sleeve hugging thigh
            (0.435, 0.088, 0.094, True),   # deep dark inner hem wall
            (0.380, 0.116, 0.120, True),   # inner cuff turnback
            (0.366, 0.128, 0.130, False),  # crisp flared A-line hem
            (0.440, 0.122, 0.125, False),  # lower thigh
            (0.528, 0.112, 0.115, False),  # mid thigh (cargo pocket zone!)
            (0.618, 0.094, 0.102, False),  # upper hip tapering cleanly inside tee
            (0.682, 0.074, 0.084, False),  # waist inside pelvis
        ]

        def shorts_x_center(z, is_in):
            if is_in and z > 0.47:
                return xc
            return xc * (0.90 if z > 0.62 else 1.0) + sd * 0.020 * (1.0 - smoothstep(0.366, 0.640, z))

        s_rings, s_cols = [], []
        for z, rx, ry, is_in in s_levels:
            ring, crow = [], []
            xf = shorts_x_center(z, is_in)
            for i in range(s_segs):
                a = ((i + 0.5) / float(s_segs)) * 2 * math.pi
                sx, ca = math.sin(a), math.cos(a)
                boxy = 1.0 + 0.03 * math.cos(a * 4)
                in_squash = 0.85 if (sx * sd < -0.25) else 1.0
                x = xf + sx * rx * boxy * in_squash
                y = -ca * ry * boxy
                ring.append(Vector((x, y, z)))
                inseam = max(0.0, -sd * sx)
                hem_sh = 1.0 - smoothstep(0.372, 0.405, z)
                val = 0.50 if is_in else max(0.74, 1.0 - 0.14 * (inseam ** 3) - 0.10 * hem_sh)
                crow.append((val, val, val, 1.0))
            s_rings.append(ring)
            s_cols.append(crow)
        parts.append(assign_weights(
            loft_mesh(f"ShortsLeg_{sd}", s_rings, mats["shorts"], closed_u=True, cap_bottom=True, cap_top=True, ring_colors=s_cols),
            w_shorts,
        ))

        # Flush slanted front-outer hip slash-pocket seam recessed smoothly along shorts hip curve
        hp_rot = (-0.18, sd * 0.34, -sd * 0.64)
        parts.append(assign_weights(
            make_box(f"HipPocketSlot_{sd}", (sd * 0.142, -0.072, 0.626), (0.008, 0.010, 0.064), rot_euler=hp_rot, mat=mats["shirtIn"]),
            w_shorts,
        ))

        # Extra-flush slim 3D Bellows Cargo Pocket (protrusion ~1.1cm <= 1.5cm, EXACT w_shorts weights!)
        pz = 0.495
        x_wall = shorts_x_center(pz, False) + sd * 0.111
        p_rot = (0.0, sd * -0.105, -sd * 0.04)
        for pobj in (
            make_box(f"CargoBase_{sd}", (x_wall - sd * 0.006, -0.006, pz), (0.018, 0.104, 0.114), rot_euler=p_rot, mat=mats["pocket"]),
            make_box(f"CargoPouch_{sd}_a", (x_wall + sd * 0.000, -0.030, pz - 0.003), (0.012, 0.040, 0.104), rot_euler=p_rot, mat=mats["pocket"]),
            make_box(f"CargoPouch_{sd}_b", (x_wall + sd * 0.000,  0.018, pz - 0.003), (0.012, 0.040, 0.104), rot_euler=p_rot, mat=mats["pocket"]),
            make_box(f"CargoPleat_{sd}", (x_wall + sd * 0.003, -0.006, pz - 0.003), (0.005, 0.012, 0.102), rot_euler=p_rot, mat=mats["shortsPlain"]),
            make_box(f"CargoFlap_{sd}", (x_wall + sd * 0.001, -0.006, pz + 0.047), (0.016, 0.108, 0.030), rot_euler=(0.0, sd * 0.06, -sd * 0.04), mat=mats["flap"]),
        ):
            parts.append(assign_weights(pobj, w_shorts))

        # Slim dark leg / calf (Z = 0.14 .. 0.50, smoothly articulated across knee Z = 0.376)
        calf_rings = [[Vector((xc + math.sin(2 * math.pi * i / 10) * r,
                               -math.cos(2 * math.pi * i / 10) * r * 1.04, z)) for i in range(10)]
                      for z, r in [(0.140, 0.032), (0.220, 0.034), (0.310, 0.038), (0.376, 0.043), (0.448, 0.047), (0.515, 0.050)]]
        parts.append(assign_weights(
            loft_mesh(f"Calf_{sd}", calf_rings, mats["skin"], closed_u=True, cap_bottom=True, cap_top=True),
            lambda co, _sn=s_name: [
                (f"{_sn}Hip", smoothstep(0.346, 0.408, co.z)),
                (f"{_sn}Knee", 1.0 - smoothstep(0.346, 0.408, co.z)),
            ],
        ))

        # Crinkled slouched cream socks (PRESERVED!)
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

        # Chunky platform high-top sneaker (PRESERVED!)
        parts.append(assign_weights(build_high_top(mats, sd, xc), lambda co, _sn=s_name: [(f"{_sn}Ankle", 1.0)]))

    body = join_objs(parts, "Skater_Body")
    bind_weights(body, rig, None)
    return body


def build_arm_mesh(rig, mats, side_name, side):
    """Builds Skater_LeftArm / Skater_RightArm in clean relaxed A-pose:
      - Smooth downward-draping dropped short sleeve (NO shoulder-pad bulge, -10% narrower!)
      - Trimmed dark long-sleeve undershirt with continuous wrist cuff (NO forearm balloon!)
      - Preserved stylized 5-finger low-poly peach-tan hand (Mat_Hand #d9b296)."""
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

    # 1. Clean downward-draping triangular dropped short sleeve (10 segs, tucked flush into tee slope!)
    # Sleeve top is narrow and seated smoothly inside the tee shoulder slope; sleeve hem drops BELOW shoulder!
    us, uf = frame_for(u_dir)
    ss_segs = 10
    ss_levels = [
        # (t_along_arm, r_side, r_front, drop_z_bias, is_lining)
        (-0.028, 0.032, 0.040, -0.012, False),  # tucked cleanly inside tee slope (no pad bump!)
        ( 0.010, 0.052, 0.060, -0.014, False),  # smooth dropped shoulder transition
        ( 0.075, 0.068, 0.072, -0.010, False),  # upper sleeve body
        ( 0.156, 0.088, 0.084, -0.004, False),  # crisp flared triangular cuff right above elbow!
        ( 0.148, 0.076, 0.072, -0.004, True),   # dark inner sleeve rim
        ( 0.092, 0.052, 0.054, -0.008, True),   # sealed dark inner wall
    ]
    ss_rings = []
    for t_len, r1, r2, z_drop, _ in ss_levels:
        ctr = p_sh + u_dir * t_len + Vector((0.0, 0.0, z_drop))
        ring = []
        for i in range(ss_segs):
            a = ((i + 0.5) / float(ss_segs)) * 2 * math.pi
            ring.append(ctr + us * (math.sin(a) * r1) + uf * (math.cos(a) * r2))
        ss_rings.append(ring)
    short_slv = loft_mesh(f"{side_name}_ShortSlv", ss_rings, [mats["shirtPlain"], mats["shirtIn"]],
                          closed_u=True, cap_bottom=True, flip=(side < 0),
                          face_mats=lambda r, c: 1 if r >= 3 else 0)
    parts.append(short_slv)

    # 2. Trim dark charcoal long-sleeve undershirt with smooth subtle wrist gather (NO balloon or detached cuff!)
    ls_stations = [
        (p_sh + u_dir * 0.045, 0.038, 0.040, u_dir, 0.00),
        (p_sh + u_dir * 0.115, 0.042, 0.044, u_dir, 0.01),
        (p_el - u_dir * 0.012, 0.046, 0.048, (u_dir + f_dir).normalized(), 0.02),
        (p_el + f_dir * 0.052, 0.051, 0.053, f_dir, 0.03),  # subtle natural relaxed drape (slim, not balloon!)
        (p_el + f_dir * 0.108, 0.048, 0.050, f_dir, 0.025), # soft slight gather above wrist
        (p_wr - f_dir * 0.018, 0.036, 0.038, f_dir, 0.01),  # smooth transition into cuff
        (p_wr + f_dir * 0.008, 0.032, 0.034, f_dir, 0.00),  # snug continuous wrist cuff rim
        (p_wr + f_dir * 0.004, 0.024, 0.025, f_dir, 0.00),  # closed inner cuff rim
    ]
    ls_rings = []
    for k, (ctr, r1, r2, ax, wamp) in enumerate(ls_stations):
        sv, fv = frame_for(ax)
        ring = []
        for i in range(10):
            a = 2 * math.pi * i / 10
            wr = 1.0 + wamp * math.sin(a * 3 + k)
            ring.append(ctr + sv * (math.sin(a) * r1 * wr) + fv * (math.cos(a) * r2 * wr))
        ls_rings.append(ring)
    parts.append(loft_mesh(f"{side_name}_LongSlv", ls_rings, mats["sleeve"],
                           closed_u=True, cap_bottom=True, cap_top=True, flip=(side < 0)))

    # 3. Sculpted Stylized 5-Finger Low-Poly Peach-Tan Hand (Mat_Hand #d9b296 PRESERVED!)
    h_down = f_dir
    h_in = Vector((-side, 0.0, 0.0))
    h_in = (h_in - h_down * h_in.dot(h_down)).normalized()
    h_fwd = Vector((0.0, -1.0, 0.0))
    h_fwd = (h_fwd - h_down * h_fwd.dot(h_down) - h_in * h_fwd.dot(h_in)).normalized()

    def hpt(d, fw, inn):
        return p_wr + h_down * d + h_fwd * fw + h_in * inn

    w_rings = []
    for d, r_f, r_i in [(-0.012, 0.019, 0.015), (0.010, 0.021, 0.016)]:
        w_rings.append([hpt(d, math.cos(2 * math.pi * k / 8) * r_f, math.sin(2 * math.pi * k / 8) * r_i) for k in range(8)])
    parts.append(loft_mesh(f"{side_name}_Wrist", w_rings, mats["hand"], closed_u=True, cap_bottom=True, cap_top=True))

    palm_prof = [
        (0.008,  0.021, -0.019,  0.014, -0.014),
        (0.035,  0.030, -0.026,  0.015, -0.014),
        (0.060,  0.028, -0.025,  0.013, -0.013),
    ]
    palm_rings = [[hpt(d, f_max, i_max), hpt(d, f_min, i_max), hpt(d, f_min, i_min), hpt(d, f_max, i_min)]
                  for d, f_max, f_min, i_max, i_min in palm_prof]
    parts.append(loft_mesh(f"{side_name}_Palm", palm_rings, mats["hand"], closed_u=True, cap_bottom=True, cap_top=True))

    finger_specs = [
        ( 0.020, 0.044, 0.0068),  # index
        ( 0.006, 0.049, 0.0070),  # middle
        (-0.008, 0.045, 0.0066),  # ring
        (-0.021, 0.035, 0.0058),  # pinky
    ]
    for f_i, (fw_pos, f_len, f_rad) in enumerate(finger_specs):
        pts = [
            hpt(0.056, fw_pos, 0.000),
            hpt(0.056 + f_len * 0.52, fw_pos, 0.004),
            hpt(0.056 + f_len, fw_pos, 0.013),
        ]
        parts.append(make_tube(f"{side_name}_Fing_{f_i}", pts, lambda t, r=f_rad: r * (1.0 - 0.25 * t),
                               segs=5, mat=mats["hand"]))

    th_pts = [
        hpt(0.020, 0.024, 0.006),
        hpt(0.040, 0.042, 0.012),
        hpt(0.056, 0.050, 0.016),
    ]
    parts.append(make_tube(f"{side_name}_Thumb", th_pts, lambda t: 0.0085 * (1.0 - 0.22 * t), segs=5, mat=mats["hand"]))

    arm_obj = join_objs(parts, f"Skater_{'Left' if side > 0 else 'Right'}Arm")

    def arm_weights(co):
        v_sh = co - p_sh
        t_u = v_sh.dot(u_dir)
        len_u = (p_el - p_sh).length
        v_el = co - p_el
        t_f = v_el.dot(f_dir)
        len_f = (p_wr - p_el).length

        if t_u < 0.068:
            w_sh = 0.25 + 0.75 * smoothstep(-0.032, 0.062, t_u)
            return [(f"{side_name}ShoulderBase", 1.0 - w_sh), (f"{side_name}Shoulder", w_sh)]
        if t_f < 0.048:
            w_el = smoothstep(len_u - 0.050, len_u + 0.042, t_u)
            return [(f"{side_name}Shoulder", 1.0 - w_el), (f"{side_name}Elbow", w_el)]
        w_wr = smoothstep(len_f - 0.026, len_f + 0.004, t_f)
        return [(f"{side_name}Elbow", 1.0 - w_wr), (f"{side_name}Wrist", w_wr)]

    bind_weights(arm_obj, rig, arm_weights)
    return arm_obj


def build_neck_mesh(rig, mats):
    """Skater_Neck: short slim dark neck (~30% shorter per Item 8), seated cleanly in collar well."""
    neck_rings = [[Vector((math.sin(2 * math.pi * i / 10) * r,
                           z_off - math.cos(2 * math.pi * i / 10) * r, z)) for i in range(10)]
                  for z, r, z_off in [(0.998, 0.050, 0.000), (1.020, 0.049, -0.001),
                                      (1.046, 0.046, -0.002), (1.074, 0.048, -0.001),
                                      (1.102, 0.052, 0.003)]]
    neck = loft_mesh("Skater_Neck", neck_rings, mats["skin"], closed_u=True, cap_bottom=True, cap_top=True)
    bind_weights(neck, rig, lambda co: [
        ("neckBase", 1.0 - smoothstep(1.018, 1.068, co.z)),
        ("neck", smoothstep(1.018, 1.068, co.z)),
    ])
    return neck


# Exact cranium surface parameters shared by Skater_Face and hair anti-penetration guard!
FACE_RX = 0.174
FACE_RY = 0.163
FACE_RZ = 0.175
FACE_CZ = 0.176
FACE_CY = -0.010


def push_outside_face(pt, margin=0.010):
    """Guarantees NO hair vertex ever penetrates the front cranium/face surface (Item 5)."""
    if pt.y < 0.04 and pt.z < 0.295:
        dx = pt.x / (FACE_RX + margin)
        dy = (pt.y - FACE_CY) / (FACE_RY + margin)
        dz = (pt.z - FACE_CZ) / (FACE_RZ + margin)
        d = math.sqrt(dx * dx + dy * dy + dz * dz)
        if d < 1.0 and d > 1e-5:
            scale = 1.0 / d
            return Vector((
                pt.x * scale,
                FACE_CY + (pt.y - FACE_CY) * scale,
                FACE_CZ + (pt.z - FACE_CZ) * scale,
            ))
    return pt


def build_face_mesh(mats):
    """Skater_Face: +9% larger stylized dark low-poly kid head (Item 8),
    shrunken tucked ears (Item 5), and preserved glowing vertical pill eyes (Section 4.3).
    Exported in head-local space (origin = head bone J['head'])."""
    parts = []
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=10, radius=1.0)
    for v in bm.verts:
        x, y_up, z_fwd = v.co.x, v.co.z, -v.co.y
        jaw = smoothstep(0.10, 0.95, -y_up)
        front = max(0.0, z_fwd)
        cheek = math.exp(-((abs(x) - 0.55) ** 2 / 0.08 + (y_up + 0.12) ** 2 / 0.10))
        socket = math.exp(-((abs(x) - 0.36) ** 2 / 0.04 + (y_up - 0.09) ** 2 / 0.025))
        z_fwd += front * (0.054 * cheek - 0.020 * socket + 0.044 * math.exp(-(x * x / 0.035 + (y_up + 0.04) ** 2 / 0.075)))
        nx = x * FACE_RX * (1.0 - 0.17 * jaw)
        nz = FACE_CZ + y_up * FACE_RZ + 0.024 * jaw
        ny = FACE_CY - (z_fwd * FACE_RY * (1.0 - 0.08 * jaw) + 0.018 * jaw * front)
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

    # Shrunken ears (~60% size, shifted 1.4cm back under side hair per Item 5!)
    # Preserved bright glowing cream vertical pill eyes seated cleanly on face front!
    for sd in (-1, 1):
        parts.append(make_sphere(f"ear_{sd}", (sd * 0.158, 0.024, 0.148), (0.018, 0.016, 0.027),
                                 segs=8, rings=6, mat=mats["skin"], rot_euler=(0.0, sd * 0.12, sd * 0.22)))
        parts.append(make_sphere(f"eye_{sd}", (sd * 0.059, -0.168, 0.165), (0.0175, 0.008, 0.0305),
                                 segs=12, rings=8, mat=mats["eye"], smooth=True,
                                 rot_euler=(0.0, 0.0, -sd * 0.24)))

    return join_objs(parts, "Skater_Face")


def hair_spike_obj(name, pos, length, width, thickness, bend_x, bend_fwd, rot_xyz, mat, guard_face=True):
    """Chunky low-poly anime hair lock tapering smoothly to a crisp tip (head-local space)."""
    sections = 4
    rings = []
    for i in range(sections + 1):
        t = i / float(sections)
        w = width * ((1.0 - t) ** 0.65) * (1.0 - 0.10 * t) + 0.06 * width * t
        th = thickness * ((1.0 - t) ** 0.78) + 0.06 * thickness * t
        cx = bend_x * t * t
        cz = -length * t
        cy = -bend_fwd * t * t
        r_x = width * 0.18 * math.sin(math.pi * t)
        r_f = thickness * 0.32 * math.sin(math.pi * t)
        rings.append([
            Vector((cx + r_x, cy - th - r_f, cz)),
            Vector((cx - w,   cy + th * 0.14, cz)),
            Vector((cx,       cy + th * 0.68, cz)),
            Vector((cx + w,   cy + th * 0.14, cz)),
        ])
    rot = Euler(rot_xyz).to_matrix()
    p0 = Vector(pos)
    t_rings = []
    for ring in rings:
        tr = []
        for v in ring:
            wp = p0 + rot @ v
            if guard_face:
                wp = push_outside_face(wp, margin=0.011)
            tr.append(wp)
        t_rings.append(tr)
    return loft_mesh(name, t_rings, mat=mat, closed_u=True, cap_bottom=True, cap_top=True)


def build_head_hair_cap(mats):
    """Skater_Head (1.54m total height, ~1:3.5 head ratio):
      - Clean under-cap hair dome (never intersecting lower forehead)
      - 9 bold chunky non-penetrating low-poly hair locks (Item 5) with wide outward temple flicks &
        prominent nape flicks opposite the visor (Item 6)
      - Backward 6-panel snapback cap: centered front strap, visor centered ~34 deg toward character's
        RIGHT (-X, screen-LEFT in front!), natural downward curve leaving nape visible, bold 6-panel facets."""
    parts = []
    S = 1.080  # Scales cap so head ratio lands dead-center around 1:3.47 (target 1:3.50 +- 0.15)!

    # 1. Under-cap hair dome (tucked slightly back & high so it never pokes through cheeks/forehead)
    parts.append(make_sphere("HairDome", (0.0, 0.018, 0.244), (0.186, 0.176, 0.160),
                             segs=12, rings=8, mat=mats["hair"]))

    # 2. Bold Chunky Low-Poly Hair Locks (Item 5 & Item 6):
    spikes = [
        # --- 3 Chunky Forehead Bangs (strictly ABOVE eyes, ZERO face penetration!) ---
        ((-0.056, -0.160, 0.292), 0.095, 0.056, 0.028, -0.028, 0.036, (-0.34, -0.16,  0.12), True),
        (( 0.008, -0.170, 0.296), 0.088, 0.054, 0.027,  0.012, 0.034, (-0.36,  0.04, -0.04), False),
        (( 0.068, -0.156, 0.290), 0.096, 0.056, 0.028,  0.030, 0.034, (-0.32,  0.20, -0.18), True),

        # --- 2 Wide Bold Temple Flicks flaring outward ~2cm past cheeks (iconic wide anime silhouette!) ---
        ((-0.156, -0.072, 0.250), 0.136, 0.060, 0.030, -0.082, 0.018, (-0.12, -0.46,  0.60), True),
        (( 0.158, -0.068, 0.250), 0.136, 0.060, 0.030,  0.082, 0.018, (-0.12,  0.46, -0.60), True),

        # --- 2 Side-Rear Locks covering shrunken ears cleanly ---
        ((-0.160,  0.026, 0.212), 0.122, 0.052, 0.028, -0.056, -0.016, ( 0.08, -0.32,  1.24), False),
        (( 0.160,  0.026, 0.212), 0.122, 0.052, 0.028,  0.056, -0.016, ( 0.08,  0.32, -1.24), False),

        # --- 3 Prominent Chunky Nape Flicks (clearly visible opposite visor in overShoulder 150°!) ---
        (( 0.114,  0.124, 0.194), 0.138, 0.058, 0.030,  0.072, -0.062, ( 0.34,  0.30, -2.12), True),
        (( 0.036,  0.146, 0.182), 0.132, 0.056, 0.028,  0.036, -0.068, ( 0.38,  0.16, -2.72), True),
        ((-0.056,  0.140, 0.182), 0.118, 0.048, 0.026, -0.032, -0.054, ( 0.34, -0.18,  2.42), False),
    ]
    for i, (pos, ln, w, t, bx, bf, rot, lit) in enumerate(spikes):
        parts.append(hair_spike_obj(f"Spike_{i}", pos, ln, w, t, bx, bf, rot,
                                    mats["hairLight"] if lit else mats["hair"],
                                    guard_face=(i < 7)))

    # 3. Backward 6-Panel Snapback Cap (Items 2, 6, 7, 8):
    hat_pivot = Vector((0.0, 0.012, 0.273))
    hat_euler = (-0.23, 0.05, 0.24)
    hat_rot = Euler(hat_euler).to_matrix()

    def hp(x, y_fwd_pos, z_up):
        return hat_pivot + hat_rot @ Vector((x * S, -y_fwd_pos * S, z_up * S))

    def crown_pt(angle, u):
        dist = abs(math.atan2(math.sin(angle), math.cos(angle)))
        arch = 0.36 * math.cos(dist * math.pi / 0.84) if dist < 0.42 else 0.0
        phi = arch * (1 - u) + (math.pi * 0.495) * u
        swell = math.sin(u * math.pi)
        rib = 1.0 + 0.015 * abs(math.sin(3 * angle)) * swell
        x = math.sin(angle) * (0.192 * math.cos(phi) + 0.008 * swell) * rib
        z_up = 0.004 + 0.172 * (math.sin(phi) ** 0.88)
        z_fwd = math.cos(angle) * (0.186 * math.cos(phi) + 0.008 * swell) * rib
        return hp(x, z_fwd, z_up)

    # Bold 12-segment x 4-ring dome (6 architectural flat-shaded cap panels!)
    c_segs = 12
    c_rings = [[crown_pt(s * 2 * math.pi / c_segs, r / 4.0) for s in range(c_segs)] for r in range(5)]
    parts.append(loft_mesh("CapCrown", c_rings, mats["cap"], closed_u=True, cap_top=True))

    # Hair backing inside front arched snapback cutout (zero gap from any angle)
    parts.append(make_sphere("CapHairBack", hat_pivot + hat_rot @ Vector((0, 0.002, 0.012)),
                             (0.195, 0.190, 0.155), segs=12, rings=8, mat=mats["hair"],
                             rot_euler=hat_euler))

    # Rear curved baseball-cap bill:
    # Total centerline = 14° (crown) + 20° (bill_shift) = 34° toward character's RIGHT (-X, screen-LEFT in front)!
    v_segs, v_rows = 8, 3
    bill_shift = 0.35
    start_a, end_a = math.pi * 0.69 + bill_shift, math.pi * 1.31 + bill_shift
    v_top, v_bot = [], []
    for r in range(v_rows + 1):
        u = r / float(v_rows)
        tr, br = [], []
        for s in range(v_segs + 1):
            v = s / float(v_segs)
            a = start_a + (end_a - start_a) * v
            cw = math.sin(v * math.pi)
            reach = -0.010 + u * (0.028 + 0.128 * (cw ** 0.58))
            xr = 0.188 + reach * (0.68 + 0.18 * cw)
            zr = 0.182 + reach
            cup = -0.018 * u * (1.0 - cw * cw)
            # Natural baseball-cap downward curve (clear of nape hair & neck in overShoulder 150°!)
            slope = -u * (0.030 + 0.018 * cw) - 0.032 * u * u * cw
            th = (0.013 * (1 - u) + 0.008 * u) * (0.6 + 0.4 * cw)
            x, zf, zu = math.sin(a) * xr, math.cos(a) * zr, 0.015 + slope + cup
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

    # 6-panel seam ridges + top button + sweatband + arched cutout border + 5-dot snapback strap
    for k in range(6):
        a = (k / 6.0) * 2 * math.pi + math.pi / 6.0
        parts.append(make_tube(f"CapSeam_{k}", [crown_pt(a, r / 4.0) for r in range(5)], 0.0026, segs=4, mat=mats["capDark"]))
    parts.append(make_sphere("CapBtn", hp(0, 0, 0.178), (0.018, 0.018, 0.008), segs=8, rings=4, mat=mats["capDark"]))

    band_pts = [hp(math.sin(0.41 + (2 * math.pi - 0.82) * i / 14.0) * 0.193,
                   math.cos(0.41 + (2 * math.pi - 0.82) * i / 14.0) * 0.187, 0.010) for i in range(15)]
    parts.append(make_tube("CapBand", band_pts, 0.0066, segs=5, mat=mats["capDark"]))
    arch_pts = []
    for i in range(9):
        a = -0.42 + 0.84 * (i / 8.0)
        phi = math.cos((abs(a) / 0.42) * (math.pi / 2.0)) * 0.36
        arch_pts.append(hp(math.sin(a) * 0.194 * math.cos(phi),
                           math.cos(a) * 0.188 * math.cos(phi),
                           0.005 + 0.172 * (math.sin(phi) ** 0.88)))
    parts.append(make_tube("CapArch", arch_pts, 0.0060, segs=5, mat=mats["capDark"]))

    strap_rings = []
    for i in range(9):
        a = -0.44 + 0.88 * (i / 8.0)
        strap_rings.append([hp(math.sin(a) * (r + 0.006), math.cos(a) * r, z)
                            for z, r in [(0.002, 0.183), (0.030, 0.183), (0.030, 0.193), (0.002, 0.193)]])
    parts.append(loft_mesh("CapStrap", strap_rings, mats["band"], closed_u=True, cap_bottom=True, cap_top=True))
    for k, frac in enumerate((-0.28, -0.14, 0.0, 0.14, 0.28)):
        parts.append(make_sphere(f"CapStud_{k}", hp(math.sin(frac) * 0.198, math.cos(frac) * 0.195, 0.016),
                                 (0.0050, 0.0050, 0.0050), segs=6, rings=4, mat=mats["hair"]))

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
