import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,group,paint,box,bevelBox,bulb,cyl,lathe,rod,ring,wire,texture,wave,pulse,ease,TAU} from '../workshop.js';

export function createWalkerCart(options={}) {
  const {stage,parts,part,finish}=setup('walker-cart',options);
  const body=part('body',stage,0,.155);
  const frame=finishMaterial('#a9a8a0','zinc',{metalness:.46,normalScale:0.30});
  const clampMat=finishMaterial('#8f8e86','iron',{metalness:.50,normalScale:0.35});
  const rubber=finishMaterial('#433f3a','rubber',{normalScale:0.40});
  const leather=finishMaterial('#855e42','rubber',{normalScale:0.35});
  const brass=finishMaterial('#ad905e','zinc',{metalness:.65,normalScale:0.25});

  function cushion(p,w,h,d,x,y,z,material){
    const cr=Math.min(.028,h*.42),shape=new THREE.Shape(),hw=w/2-cr,hd=d/2-cr;
    shape.moveTo(-hw+cr,-hd);shape.lineTo(hw-cr,-hd);shape.quadraticCurveTo(hw,-hd,hw,-hd+cr);
    shape.lineTo(hw,hd-cr);shape.quadraticCurveTo(hw,hd,hw-cr,hd);shape.lineTo(-hw+cr,hd);
    shape.quadraticCurveTo(-hw,hd,-hw,hd-cr);shape.lineTo(-hw,-hd+cr);shape.quadraticCurveTo(-hw,-hd,-hw+cr,-hd);
    const g=new THREE.ExtrudeGeometry(shape,{depth:Math.max(.004,h-2*cr),bevelEnabled:true,bevelSize:cr,bevelThickness:cr,bevelSegments:4,curveSegments:6});
    g.rotateX(-Math.PI/2);g.translate(0,-h/2+cr,0);
    g.computeVertexNormals();
    const uv=g.attributes.uv,pt=g.attributes.position;
    for(let i=0;i<pt.count;i++)uv.setXY(i,pt.getX(i)/w+.5+.08*pt.getY(i)/h,.5+pt.getZ(i)/d);
    const o=new THREE.Mesh(g,material);o.position.set(x,y,z);o.name=p.name+'-upholstery';o.castShadow=o.receiveShadow=true;p.add(o);return o;
  }

  // 512px navy floral canvas print matching reference palette & bold blossom spacing
  const print=texture((c,s)=>{
    c.fillStyle='#34426b';c.fillRect(0,0,s,s);
    const sc=s/256;
    for(const [x,y,r,ang] of [[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){
      c.save();c.translate(x*sc,y*sc);c.rotate(ang);
      const R=r*sc;
      c.strokeStyle='#7a8656';c.lineWidth=3.2*sc;
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(R*.65,R*.65,R*1.15,R*1.05);c.stroke();
      c.fillStyle='#7c8856';
      c.beginPath();c.ellipse(R*.92,R*.74,10*sc,24*sc,-.75,0,TAU);c.fill();
      c.beginPath();c.ellipse(R*.45,R*1.04,9*sc,20*sc,.35,0,TAU);c.fill();
      c.fillStyle='#cfc1a0';
      for(let i=0;i<5;i++){
        c.rotate(TAU/5);
        c.beginPath();c.ellipse(0,-R*.50,R*.42,R*.48,0,0,TAU);c.fill();
      }
      c.fillStyle='#8d8063';c.beginPath();c.arc(0,0,6.2*sc,0,TAU);c.fill();
      c.restore();
    }
  },512);
  const cloth=finishMaterial(paint('#ffffff',{map:print}),'canvas',{normalScale:0.42});
  const lining=finishMaterial('#2b334f','canvas',{normalScale:0.35});

  // Main fabric basket walls (wider/lower-slung matching reference), dark navy interior lining & floorboard
  for(const z of [-.188,.206])bevelBox(body,.472,.258,.018,.006,cloth,0,.167,z,2);
  for(const x of [-.228,.228])bevelBox(body,.018,.258,.396,.006,cloth,x,.167,.009,2);
  box(body,.462,.018,.402,lining,0,.042,.009);
  box(body,.438,.010,.378,'#3a415b',0,.052,.009);

  // Market groceries inside the basket (revealed when the lid flips up during gag)
  const groceries=part('basketContents',body,0,.058,.009);
  // 1) Plump napa cabbage + white Korean radish
  const cabMat=finishMaterial('#8da356','cabbage',{normalScale:0.55});
  bulb(groceries,.18,.13,.15,cabMat,-.09,.075,-.06,14,10);
  const radBody=cyl(groceries,.040,.034,.18,'#ece5ce',.08,.055,-.08,16);radBody.rotation.z=1.18;radBody.rotation.y=.3;
  const radTop=cyl(groceries,.040,.028,.045,'#7da350',.015,.082,-.06,14);radTop.rotation.z=1.18;radTop.rotation.y=.3;
  // 2) Brown paper market parcel & folded cloth
  bevelBox(groceries,.16,.09,.13,.010,finishMaterial('#b99768','canvas',{normalScale:0.6}),.09,.05,.07,2);
  bevelBox(groceries,.15,.055,.12,.014,finishMaterial('#8f4a53','textile',{normalScale:0.5}),-.08,.035,.09,2);
  // 3) Red apples & persimmons tucked on top
  const appleMat=new THREE.MeshPhysicalMaterial({color:'#c43928',roughness:.28,clearcoat:.55});
  const persMat=new THREE.MeshPhysicalMaterial({color:'#df6d26',roughness:.32,clearcoat:.45});
  bulb(groceries,.075,.072,.075,appleMat,-.08,.09,.09,12,8);
  bulb(groceries,.072,.070,.072,appleMat,-.01,.085,.11,12,8);
  bulb(groceries,.068,.056,.068,persMat,.07,.105,.06,12,8);

  // Side elastic pockets with gathered piping
  for(const x of [-.240,.240]){
    const pocket=bevelBox(body,.018,.142,.235,.007,cloth,x,.146,.015,2);
    pocket.rotation.z=Math.sign(x)*.05;
    wire(body,[[x,.215,-.105],[x+.006*Math.sign(x),.211,0],[x,.215,.135]],.006,cloth,10,6);
  }

  // Hinged padded lid + underside dark lining & rear hinge bar + leather snap latch
  const lid=part('lid',body,0,.304,-.194);
  cushion(lid,.496,.062,.436,0,0,.212,cloth);
  bevelBox(lid,.440,.012,.380,.003,lining,0,-.027,.212,1);
  rod(lid,[-.20,-.028,.025],[.20,-.028,.025],.009,clampMat,10);
  bevelBox(lid,.046,.078,.016,.004,leather,0,-.022,.432,2);
  cyl(lid,.010,.010,.010,brass,0,-.038,.441,14).rotation.x=Math.PI/2;

  // Tubular galvanized steel frame struts & crossbars (diagonal strut anchored cleanly into upper side frame)
  for(const x of [-.248,.248]){
    rod(body,[x,0,.218],[x,.592,-.198],.0145,frame,12);
    rod(body,[x,0,-.220],[x,.246,.174],.0135,frame,12);
    bevelBox(body,.028,.028,.028,.004,clampMat,x,.244,.172,2);
    rod(body,[x,.018,-.252],[x,.018,.244],.0145,frame,12);
    bevelBox(body,.034,.034,.034,.005,clampMat,x,.018,.220,2);
    bevelBox(body,.032,.032,.032,.005,clampMat,x,.018,-.216,2);
  }
  for(const z of [-.210,.228])rod(body,[-.248,.034,z],[.248,.034,z],.0145,frame,12);

  // Continuous tubular handlebar extending cleanly down to the rear lower frame joints (no floating stub)
  const handle=part('handle',body);
  wire(handle,[
    [-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.690,-.245],[0,.690,-.245],
    [.19,.690,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]
  ],.0165,frame,44,12);
  for(const x of [-.108,.108]){
    rod(handle,[x-.088,.690,-.245],[x+.088,.690,-.245],.025,rubber,16);
    ring(handle,.025,.003,rubber,x-.086,.690,-.245,16,8).rotation.y=Math.PI/2;
    ring(handle,.025,.003,rubber,x+.086,.690,-.245,16,8).rotation.y=Math.PI/2;
  }
  const back=cushion(handle,.416,.172,.050,0,.498,-.174,cloth);
  back.rotation.x=-.16;
  for(const x of [-.222,.222]){
    bevelBox(handle,.038,.092,.048,.006,clampMat,x,.492,-.186,2);
    const bolt=cyl(handle,.012,.012,.014,clampMat,x*1.08,.492,-.186,8);
    bolt.rotation.z=Math.PI/2;
  }

  // Front piping cords along basket corners
  const cord=finishMaterial('#79786f','textile');
  for(const s of [-1,1]){
    wire(body,[[s*.232,.043,.202],[s*.236,.102,.208],[s*.236,.268,.208],[s*.228,.292,.203]],.004,cord,10,6);
  }

  // Wheels: chunky front swivel caster forks + larger rear spoked wheels
  const wheels=[];
  for(const [label,x,z,front] of [['FL',-.244,.224,true],['FR',.244,.224,true],['BL',-.248,-.214,false],['BR',.248,-.214,false]]){
    const R=front?.072:.090;
    const swivel=part('wheel'+label,stage,x,R,z);
    const axle=group(swivel,'spin');swivel.spin=axle;
    if(front){
      cyl(swivel,.026,.026,.022,clampMat,0,.095,-.018,16);
      for(const side of [-1,1])rod(swivel,[side*.028,0,0],[side*.024,.086,-.018],.0095,frame,8);
      bevelBox(swivel,.064,.015,.034,.004,frame,0,.085,-.018,2);
    }else{
      for(const side of [-1,1])rod(swivel,[side*.027,0,0],[side*.023,.082,0],.0095,frame,8);
    }
    const tyre=cyl(axle,R,R,front?.044:.050,rubber,0,0,0,28);tyre.rotation.z=Math.PI/2;
    const rim=cyl(axle,R*.56,R*.56,front?.048:.054,'#635f56',0,0,0,20);rim.rotation.z=Math.PI/2;
    cyl(axle,.019,.019,front?.056:.062,brass,0,0,0,14).rotation.z=Math.PI/2;
    const spokes=front?4:5;
    for(let i=0;i<spokes;i++){
      const a=i*TAU/spokes;
      for(const s of [-1,1])rod(axle,[s*.025,0,0],[s*.025,R*.56*Math.cos(a),R*.56*Math.sin(a)],.0058,'#7f796d',6);
    }
    wheels.push(swivel);
  }

  // Smooth woven tan-linen bojagi (cloth bundle) with soft olive stripes, tight knot & wide flat ears
  const bundle=part('bundle',lid,0,.030,.215);
  const bojagiTex=texture((c,s)=>{
    c.fillStyle='#ceb993';c.fillRect(0,0,s,s);
    // Distinct soft-edged woven olive stripes sweeping across + delicate linen weave cross-lines
    for(let i=0;i<6;i++){
      const cx=(i+.5)*s/6, g=c.createLinearGradient(cx-s/14,0,cx+s/14,0);
      g.addColorStop(0,'rgba(82,94,52,0)');
      g.addColorStop(.5,'rgba(82,94,52,.72)');
      g.addColorStop(1,'rgba(82,94,52,0)');
      c.fillStyle=g;c.fillRect(cx-s/14,0,s/7,s);
    }
    c.fillStyle='rgba(155,134,98,.18)';
    for(let y=0;y<s;y+=4)c.fillRect(0,y,s,1.3);
  },512);
  bojagiTex.center.set(.5,.5);bojagiTex.rotation=.36;
  const wrap=finishMaterial(paint('#ffffff',{map:bojagiTex}),'canvas',{normalScale:0.35});

  const bag=bulb(bundle,.365,.156,.278,wrap,0,.068,0,32,16);
  const vertices=bag.geometry.attributes.position;
  for(let k=0;k<vertices.count;k++){
    const x=vertices.getX(k),y=vertices.getY(k),z=vertices.getZ(k),angle=Math.atan2(z,x);
    const fold=.10*Math.cos(7*angle+y*2.8)+.045*Math.sin(11*angle);
    const f=1+fold*(.42+.58*y);
    vertices.setXYZ(k,x*f,y*(1-.08*Math.max(0,y)),z*f);
  }
  bag.geometry.computeVertexNormals();

  const knot=bulb(bundle,.076,.052,.068,wrap,0,.145,.004,16,10);knot.rotation.y=.22;
  for(const s of [-1,1]){
    const ear=bulb(bundle,.158,.024,.092,wrap,s*.072,.146,-.010,18,10);
    ear.rotation.z=s*.16;ear.rotation.y=-s*.34;ear.rotation.x=-.08;
    wire(bundle,[[s*.018,.142,.016],[s*.062,.122,.052],[s*.104,.088,.076]],.008,wrap,10,6);
  }

  // Complete whole green scallions (통대파): white root bulb + slender rootlets + white stalk + forked green leaves.
  // At rest, root bulb & white stalk stay tucked inside the bojagi folds while green tips emerge on the right.
  // During playGag(), the whole scallions spring out cleanly with intact white stalks and dangling roots.
  const onions=parts.onions=[];
  const bulbMat=paint('#f3efd8',{roughness:.58}), stalkMat=paint('#e8e7c5',{roughness:.55});
  const sheathMat=paint('#8fb053',{roughness:.50}), leafMat=paint('#486830',{roughness:.48});
  const rootMat=paint('#d8ceb0',{roughness:.75});

  for(let i=0;i<3;i++){
    const g=group(bundle,'onion'+i,.018,.078,.026-i*.024);
    // Swollen white root bulb tucked inside bag at rest
    const base=[-0.045, -0.022, 0];
    const bulbObj=bulb(g,.030,.024,.024,bulbMat,base[0],base[1],base[2],12,8);
    bulbObj.rotation.z=.45;
    // 7 slender dangling rootlets at bottom of white bulb
    for(let r=0;r<7;r++){
      const ra=r*TAU/7, rr=.0075;
      wire(g,[
        [base[0]-.008, base[1]-.004, base[2]],
        [base[0]-.026, base[1]-.012+.006*Math.sin(ra), base[2]+rr*Math.cos(ra)],
        [base[0]-.044, base[1]-.022+.008*Math.cos(ra), base[2]+rr*1.3*Math.sin(ra)]
      ],.0014,rootMat,6,5);
    }
    // Smooth white lower stalk -> pale green sheath -> 3 forked hollow green leaf blades
    const mid=[.065, .034, -.005];
    const fork=[.105, .054, -.008];
    rod(g,base,mid,.0105,stalkMat,12,.0115);
    rod(g,mid,fork,.010,sheathMat,12,.0105);
    for(let k=0;k<3;k++){
      const dy=(k-1)*.012, dz=(k-1)*.013;
      const tip=[.225+i*.012+k*.008, .105+i*.018+dy, -.018+dz];
      rod(g,fork,tip,.0095,leafMat,10,.004);
      // Hollow dark green leaf opening at tip
      bulb(g,.005,.006,.006,'#2d421d',tip[0],tip[1],tip[2],6,4);
    }
    onions.push(g);
  }

  return finish(2,(t,u)=>{
    const dash=ease((u-.09)/.32)*(1-ease((u-.56)/.42)), bumps=Math.abs(wave(u,4))*pulse(u,.09,.94);
    stage.position.z=dash-.035*pulse(u,0,.1);body.position.y+=.048*bumps;
    body.rotation.z=.008*wave(t,.7)+.045*bumps;lid.rotation.x=-.36*bumps;
    bundle.position.y+=.042*bumps;
    groceries.position.y=.018*bumps;groceries.rotation.z=.04*bumps;
    wheels.forEach((w,i)=>{if(i<2)w.rotation.y=.037*wave(t+i*.12,1.3)+.18*bumps;w.spin.rotation.x=dash/.071;});
    onions.forEach((g,i)=>{
      const jump=pulse(u,.23+i*.036,.69+i*.032);
      g.position.y+=.24*jump;g.position.x+=.055*jump;g.rotation.z=.026*wave(t+i*.2,.8)+.48*jump;
    });
  });
}
