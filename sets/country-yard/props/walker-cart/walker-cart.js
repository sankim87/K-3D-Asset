import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,group,paint,box,bevelBox,bulb,cyl,lathe,rod,ring,wire,texture,wave,ease,seg,hop,spring,easeInCubic,easeOutCubic,TAU} from '../workshop.js';

export function createWalkerCart(options={}) {
  const {stage,parts,part,finish}=setup('walker-cart',options);
  const reference=options.proportions!=='metric';
  const body=part('body',stage,0,.155);
  const frame=finishMaterial('#a9a8a0','zinc',{age:.6,fade:.16,metalness:.46,normalScale:0.30});
  const clampMat=finishMaterial('#8f8e86','iron',{age:.6,metalness:.50,normalScale:0.35});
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
      const R=1.2*r*sc;
      c.strokeStyle='#7a8656';c.lineWidth=3.2*sc;
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(R*.65,R*.65,R*1.15,R*1.05);c.stroke();
      c.fillStyle='#7c8856';
      c.beginPath();c.ellipse(R*.92,R*.74,13*sc,31*sc,-.75,0,TAU);c.fill();
      c.beginPath();c.ellipse(R*.45,R*1.04,12*sc,26*sc,.35,0,TAU);c.fill();
      c.fillStyle='#b9ab8a';
      for(let i=0;i<5;i++){
        c.rotate(TAU/5);
        c.beginPath();c.ellipse(0,-R*.50,R*.42,R*.48,0,0,TAU);c.fill();
      }
      c.fillStyle='#8d8063';c.beginPath();c.arc(0,0,6.2*sc,0,TAU);c.fill();
      c.restore();
    }
  },512);
  const cloth=finishMaterial(paint('#ffffff',{map:print}),'canvas',{normalScale:0.42,fade:.2});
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

  const gripY=reference?.728:.690;
  const backY=reference?.515:.498;

  // Continuous tubular handlebar extending cleanly down to the rear lower frame joints (no floating stub)
  const handle=part('handle',body);
  wire(handle,[
    [-.248,.018,-.216],[-.242,.31,-.135],[-.236,gripY-.045,-.238],[-.19,gripY,-.245],[0,gripY,-.245],
    [.19,gripY,-.245],[.236,gripY-.045,-.238],[.242,.31,-.135],[.248,.018,-.216]
  ],.0165,frame,44,12);
  for(const x of [-.108,.108]){
    rod(handle,[x-.088,gripY,-.245],[x+.088,gripY,-.245],.025,rubber,16);
    ring(handle,.025,.003,rubber,x-.086,gripY,-.245,16,8).rotation.y=Math.PI/2;
    ring(handle,.025,.003,rubber,x+.086,gripY,-.245,16,8).rotation.y=Math.PI/2;
  }
  const back=cushion(handle,.416,.172,.050,0,backY,-.174,cloth);
  back.rotation.x=-.16;
  for(const x of [-.222,.222]){
    bevelBox(handle,.038,.092,.048,.006,clampMat,x,backY-.006,-.186,2);
    const bolt=cyl(handle,.012,.012,.014,clampMat,x*1.08,backY-.006,-.186,8);
    bolt.rotation.z=Math.PI/2;
  }

  // Front piping cords along basket corners
  const cord=finishMaterial('#79786f','textile');
  for(const s of [-1,1]){
    wire(body,[[s*.232,.043,.202],[s*.236,.102,.208],[s*.236,.268,.208],[s*.228,.292,.203]],.004,cord,10,6);
  }

  // Wheels: chunky front swivel caster forks + larger rear spoked wheels
  const tread=finishMaterial('#6a655c','rubber',{age:.32});
  const wheels=[];
  for(const [label,x,z,front] of [['FL',-.244,.224,true],['FR',.244,.224,true],['BL',-.248,-.214,false],['BR',.248,-.214,false]]){
    const R=front?(reference?.092:.085):.105;
    const swivel=part('wheel'+label,stage,x,R,z);
    const axle=group(swivel,'spin');swivel.spin=axle;
    if(front){
      const forkY=.166-R;
      cyl(swivel,.026,.026,.022,clampMat,0,forkY+.012,-.018,16);
      for(const side of [-1,1])rod(swivel,[side*.037,0,0],[side*.028,forkY,-.018],.0095,frame,8);
      bevelBox(swivel,.074,.017,.034,.004,frame,0,forkY,-.018,2);
    }else{
      for(const side of [-1,1])rod(swivel,[side*.027,0,0],[side*.023,.082,0],.0095,frame,8);
    }
    const tyre=cyl(axle,R,R,front?.061:.050,tread,0,0,0,28);
    tyre.material=[tread,rubber,rubber];tyre.rotation.z=Math.PI/2;
    const rim=cyl(axle,R*.56,R*.56,front?.066:.054,'#635f56',0,0,0,20);rim.rotation.z=Math.PI/2;
    cyl(axle,.019,.019,front?.076:.062,brass,0,0,0,14).rotation.z=Math.PI/2;
    const spokes=front?4:5;
    for(let i=0;i<spokes;i++){
      const a=i*TAU/spokes;
      for(const s of [-1,1])rod(axle,[s*(front?.034:.025),0,0],[s*(front?.034:.025),R*.56*Math.cos(a),R*.56*Math.sin(a)],.0058,'#7f796d',6);
    }
    wheels.push({swivel,R});
  }

  // Smooth woven tan-linen bojagi (cloth bundle) with soft olive stripes, tight knot & wide flat ears
  // Leave space behind the bundle for the backrest when the lid swings up.
  const bundle=part('bundle',lid,0,.030,.271);
  const bojagiTex=texture((c,s)=>{
    c.fillStyle='#a6865d';c.fillRect(0,0,s,s);
    c.fillStyle='rgba(93,91,48,.47)';
    for(let i=0;i<s;i+=s/7){
      c.fillRect(i,0,3,s);c.fillRect(0,i,s,3);
      c.fillRect(i+7,0,1,s);c.fillRect(0,i+7,s,1);
    }
    c.fillStyle='rgba(155,134,98,.18)';
    for(let y=0;y<s;y+=4)c.fillRect(0,y,s,1.3);
  },512);
  bojagiTex.center.set(.5,.5);bojagiTex.rotation=.36;
  const wrap=finishMaterial(paint('#ffffff',{map:bojagiTex}),'canvas',{normalScale:.35,flatShading:true,fade:.16});

  const bundleWidth=reference?.350:.334;
  const bag=bulb(bundle,bundleWidth,.235,.282,wrap,0,.106,0,18,11);
  const vertices=bag.geometry.attributes.position;
  for(let k=0;k<vertices.count;k++){
    const x=vertices.getX(k),y=vertices.getY(k),z=vertices.getZ(k),angle=Math.atan2(z,x);
    const top=Math.max(0,y), lower=Math.max(0,-y);
    const fold=(.07+.14*top)*Math.cos(7*angle+y*2.8)+.042*Math.sin(11*angle);
    const gather=1-.56*top**3;
    vertices.setXYZ(k,x*(1+fold)*gather-.16*top,y+.12*lower**3,z*(1+fold)*gather+.08*top);
  }
  bag.geometry.computeVertexNormals();

  const knot=bulb(bundle,.074,.062,.070,wrap,-.032,.215,.012,14,8);
  knot.rotation.set(.16,.34,.23);
  for(const s of [-1,1]){
    const ear=bulb(bundle,.096,.031,.064,wrap,-.030+s*.046,.220-s*.007,-.003,14,8);
    ear.rotation.set(-.17,-s*.49,s*.29);
    wire(bundle,[[-.033+s*.023,.205,.028],[s*.057,.167,.065],[s*.106,.103,.094]],.008,wrap,10,6);
  }

  // Complete whole green scallions (통대파): white root bulb + slender rootlets + white stalk + forked green leaves.
  // At rest, root bulb & white stalk stay tucked inside the bojagi folds while green tips emerge on the right.
  // Each root stays inside the knot during the braking recoil.
  const onions=parts.onions=[];
  const bulbMat=paint('#f3efd8',{roughness:.58}), stalkMat=paint('#e8e7c5',{roughness:.55});
  const sheathMat=paint('#8fb053',{roughness:.50}), leafMat=paint('#486830',{roughness:.48});
  const rootMat=paint('#d8ceb0',{roughness:.75});

  for(let i=0;i<3;i++){
    const g=group(bundle,'onion'+i,-.003,.208,.015-i*.012);
    // Swollen white root bulb tucked inside bag at rest
    const base=[0,0,0];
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
      const tip=[.197+i*.010+k*.008, .079+i*.017+dy, -.018+dz];
      rod(g,fork,tip,.0095,leafMat,10,.004);
      // Hollow dark green leaf opening at tip
      bulb(g,.005,.006,.006,'#2d421d',tip[0],tip[1],tip[2],6,4);
    }
    onions.push(g);
  }

  // A near-linear return with short eased ends keeps its peak below half
  // the forward peak while preserving the one-metre run and two-second clip.
  function rollHome(x){
    const ramp=.10;
    if(x<ramp)return x*x/(2*ramp*(1-ramp));
    if(x>1-ramp)return 1-(1-x)**2/(2*ramp*(1-ramp));
    return (x-ramp/2)/(1-ramp);
  }
  return finish(2,(_t,u)=>{
    const dash=-.03*ease(seg(u,0,.10))+1.03*easeInCubic(seg(u,.10,.40))-rollHome(seg(u,.70,.95));
    const stop=easeOutCubic(seg(u,.40,.43))*(1-ease(seg(u,.45,.57)));
    const rattle=hop(seg(u,.22,.31))+.55*hop(seg(u,.31,.40));
    const lean=.025*rattle, pivotX=-.248;
    stage.rotation.order='ZXY';
    stage.rotation.z=lean;stage.rotation.x=.08*stop;
    const pitch=stage.rotation.x, pivotZ=.224;
    const lift=pivotZ*Math.sin(pitch);
    // Leave room for the tread shoulders when the wider casters turn under load.
    const casterClearance=.042*Math.abs(Math.sin(pitch))+.020*Math.abs(Math.sin(lean));
    stage.position.set(pivotX*(1-Math.cos(lean))-lift*Math.sin(lean),
      -pivotX*Math.sin(lean)+lift*Math.cos(lean)+.008*rattle+casterClearance,
      dash+pivotZ*(1-Math.cos(pitch)));
    const rebound=seg(u,.43,.69);
    wheels.forEach(({swivel,R},i)=>{
      swivel.spin.rotation.x=dash/R;
      if(i<2)swivel.rotation.y=(i?1:-1)*.25*easeOutCubic(seg(u,.40,.43))*spring(rebound,3,4)*(1-ease(rebound));
    });
    const open=easeOutCubic(seg(u,.40,.44))*(1-ease(seg(u,.44,.51)));
    lid.rotation.x=-.45*open-.12*hop(seg(u,.51,.57))-.04*hop(seg(u,.57,.62));
    groceries.rotation.z=.035*rattle;
    const whip=easeOutCubic(seg(u,.40,.43))*spring(rebound,2.5,4)*(1-ease(rebound));
    onions.forEach(g=>{g.rotation.y=-.90*whip;});
  });
}
