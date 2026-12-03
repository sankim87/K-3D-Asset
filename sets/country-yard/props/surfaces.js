import * as THREE from 'three';

// Periodic 512px procedural PBR generator with Sobel tangent-space normal maps and metalness masks.
const N=512, TAU=2*Math.PI, limit=x=>Math.max(0,Math.min(1,x));
const smooth=x=>x*x*(3-2*x);
const templates=new Map();

function hash(x,y,seed) {
  let n=Math.imul(x+37,1597334677)^Math.imul(y+73,3812015801)^Math.imul(seed,1103515245);
  n=Math.imul(n^(n>>>16),2246822519);
  return ((n^(n>>>13))>>>0)/4294967296;
}

function field(u,v,nx,ny,s) {
  const x=u*nx,y=v*ny,i=Math.floor(x),j=Math.floor(y),a=smooth(x-i),b=smooth(y-j);
  const get=(dx,dy)=>hash(((i+dx)%nx+nx)%nx,((j+dy)%ny+ny)%ny,s);
  return (get(0,0)*(1-a)+get(1,0)*a)*(1-b)+(get(0,1)*(1-a)+get(1,1)*a)*b;
}

function canvas(){const el=document.createElement('canvas');el.width=el.height=N;return el;}

// [baseRoughness, bumpDepth, normalStrength, defaultMetalness]
const response={
  timber:[.82,.0026,2.0,0], veneer:[.38,.0006,0.9,0], textile:[.88,.0008,1.3,0], canvas:[.90,.0012,1.6,0],
  zinc:[.40,.0006,1.0,.65], enamel:[.34,.0006,1.0,.20], concrete:[.90,.0024,2.2,0], stone:[.88,.0028,2.4,0],
  glaze:[.18,.0005,0.75,.04], rubber:[.72,.0008,1.15,0], bakelite:[.34,.0004,0.75,0], cabbage:[.32,.0009,1.8,0], iron:[.62,.0018,2.0,.58],
};

function buildNormalFromRelief(reliefCanvas, strength) {
  const nCanvas=canvas(), nCtx=nCanvas.getContext('2d');
  const src=reliefCanvas.getContext('2d').getImageData(0,0,N,N).data;
  const out=nCtx.createImageData(N,N), dst=out.data;
  const h=(x,y)=>src[4*(((y%N+N)%N)*N+((x%N+N)%N))]/255;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const tl=h(x-1,y-1), t=h(x,y-1), tr=h(x+1,y-1);
    const l=h(x-1,y),               r=h(x+1,y);
    const bl=h(x-1,y+1), b=h(x,y+1), br=h(x+1,y+1);
    const dx=(tr+2*r+br)-(tl+2*l+bl);
    const dy=(bl+2*b+br)-(tl+2*t+tr);
    const nx=-dx*strength, ny=dy*strength, nz=1.0;
    const inv=1/Math.hypot(nx,ny,nz);
    const i=4*(y*N+x);
    dst[i]=Math.round((nx*inv*.5+.5)*255);
    dst[i+1]=Math.round((ny*inv*.5+.5)*255);
    dst[i+2]=Math.round((nz*inv*.5+.5)*255);
    dst[i+3]=255;
  }
  nCtx.putImageData(out,0,0);
  return nCanvas;
}

function fields(kind) {
  if(templates.has(kind))return templates.get(kind);
  const albedo=canvas(), relief=canvas(), gloss=canvas(), pigment=canvas(), metal=canvas();
  const surfaces=[albedo,relief,gloss,pigment,metal], contexts=surfaces.map(c=>c.getContext('2d'));
  const arrays=contexts.map(c=>c.createImageData(N,N));
  const seed=Object.keys(response).indexOf(kind)+29;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++) {
    const u=x/N,v=y/N,rand=hash(x,y,seed);
    const cloud=field(u,v,6,8,seed), medium=field(u,v,28,32,seed+1), fine=field(u,v,96,88,seed+2);
    const micro=field(u,v,192,192,seed+3);
    const mottled=(cloud-.5)*.62+(medium-.5)*.30+(fine-.5)*.16+(micro-.5)*.08;
    const edge=1-Math.min(1,Math.min(v,1-v)*15), edgeU=1-Math.min(1,Math.min(u,1-u)*15), speck=rand-.5;
    let tone=1, h=.50, rough=response[kind][0], mask=0, r=153, g=126, b=94, met=response[kind][3];

    if(kind==='timber'||kind==='veneer'){
      const along=kind==='timber'?u:v, across=kind==='timber'?v:u;
      const bend=.030*Math.sin(TAU*across)+.014*Math.sin(TAU*(2*across+along));
      const knot=Math.exp(-((along-.40)**2/.012+(across-.43)**2/.009));
      const line=Math.pow(.5+.5*Math.sin(TAU*(along*(kind==='veneer'?14:18)+18*bend+.95*knot+.94*cloud)),3.5);
      const split=limit((field(along+bend,across,128,6,seed)-.70)*4.2);
      if(kind==='timber'){
        tone=1.04-line*.20-split*.36+mottled*.52+speck*.08;
        h=.46+.22*line-.32*split+.12*fine;
        const moss=limit((cloud-.54)*2.2+edge*.22);
        mask=moss*.58; [r,g,b]=[122,126,82];
        rough=limit(.76+.18*medium-line*.06);
      }else{
        tone=1.03-line*.14-split*.08+mottled*.24+speck*.04;
        h=.48+.12*line-.06*split+.06*fine;
        const edgeWear=limit((Math.max(edge,edgeU)*.65+medium*.55-.92)*2.6);
        mask=edgeWear*.55; [r,g,b]=[206,166,112];
        rough=limit(.38+.12*medium+mask*.22);
      }
    }else if(kind==='textile'||kind==='canvas'){
      const freq=kind==='canvas'?1.0:1.25;
      const warp=.5+.5*Math.sin(x*Math.PI*.55*freq), weft=.5+.5*Math.cos(y*Math.PI*.55*freq);
      const weave=(warp-.5)*(weft-.5)*2;
      const crease=Math.sin(TAU*(3*u+.18*Math.sin(TAU*v)+cloud*.28));
      tone=1.01+mottled*.30+weave*.10+speck*.04+crease*(kind==='canvas'?.07:.04);
      h=.48+weave*.30+.12*fine+crease*.06;
      mask=.14*cloud+.15*edge; [r,g,b]=kind==='canvas'?[176,158,125]:[195,180,148];
      rough=limit(rough+.10*(medium-.5));
    }else if(kind==='glaze'){
      const rings=Math.sin(TAU*(v*34+.08*Math.sin(TAU*u)+.14*medium));
      const drip=field(u,v,84,6,seed+8);
      tone=1.06+mottled*.46+rings*.018+speck*.04;
      const bloom=limit((v-.66)*4.2)*limit((drip*.48+fine*.26+rand*.26-.52)*6.5);
      mask=bloom*.55+limit((rand+.34*fine-1.26)*6)*.24;
      [r,g,b]=[186,168,142];
      rough=limit(.38+.22*medium+.35*mask);
      h=.48+rings*.03+drip*.06+mask*.14;
    }else if(kind==='rubber'){
      const drag=Math.pow(.5+.5*Math.sin(TAU*(v*48+cloud*1.4)),12)*limit((fine-.45)*3);
      const dirt=limit((v-.68)*2.4+medium*.6-.28);
      tone=1.01+mottled*.36+speck*.10;
      mask=.30*dirt+.24*edge*medium+.12*drag;
      [r,g,b]=[192,158,134];
      rough=limit(.68+.22*medium+.12*mask);
      h=.48+.08*fine+drag*.06-.06*limit((.18-rand)*4);
    }else if(kind==='concrete'||kind==='stone'){
      const pit=limit((.24-rand)*4.5)*(.50+.50*fine);
      const streak=field(u,v,24,4,seed+5);
      tone=1.07+mottled*.74+speck*.20-.24*pit-(kind==='concrete'?.10*limit((streak-.6)*3):0);
      mask=limit((medium+.45*cloud-.86)*2.1)*.45;
      [r,g,b]=kind==='stone'?[108,112,72]:[132,120,94];
      h=.46+fine*.20+.22*medium-.34*pit;
      rough=limit(rough+.10*(medium-.5));
    }else if(kind==='cabbage'){
      const vein=Math.pow(.5+.5*Math.cos(TAU*(u*10+v*1.8+.28*cloud)),6);
      const chili=limit((medium*.44+rand*.34+cloud*.22-.57)*5);
      tone=1.10+mottled*.46-.14*vein;
      mask=chili*(.38+.58*(1-v));
      [r,g,b]=[164,42,16];
      h=.34+.34*vein+.22*fine+.22*chili;
      rough=limit(.18+.22*medium-.08*chili);
    }else{
      const aged=kind==='iron'?.58:kind==='zinc'?.74:kind==='enamel'?.76:.90;
      const rust=limit((.48*medium+.34*fine+.18*rand+.36*Math.max(edge,edgeU*.5)-aged)*6);
      const hairline=Math.pow(.5+.5*Math.sin(TAU*(u*68+v*4+.34*cloud)),18)*limit((medium-.55)*3);
      const mAmp=kind==='bakelite'?.12:kind==='enamel'?.18:kind==='zinc'?.22:.32;
      tone=1.02+mottled*mAmp+speck*.04-hairline*.05;
      [r,g,b]=kind==='bakelite'?[176,152,106]:kind==='enamel'?[146,102,68]:[136,90,56];
      mask=rust*(kind==='bakelite'?.22:.72);
      if(kind==='enamel'){
        // Paint is glossy/non-metallic; chipped spots expose raw metal underneath, rust is matte non-metallic.
        const bare=limit((Math.max(edge,edgeU*.6)+fine*.5-.94)*4.5)*(1-rust);
        met=limit(.14 + bare*.86 - rust*.14);
        rough=limit(rough+.10*(medium-.5)+rust*.38-bare*.14);
      }else if(kind==='zinc'||kind==='iron'){
        met=limit(response[kind][3]*(1-rust*.76)+hairline*.20);
        rough=limit(rough+.12*(medium-.5)+rust*.34-hairline*.10);
      }else{
        rough=limit(rough+.10*(medium-.5)+mask*.24);
      }
      h=.48+.08*fine+mask*.18-hairline*.12;
    }

    const i=4*(y*N+x);
    const a=arrays[0].data,hh=arrays[1].data,gg=arrays[2].data,pa=arrays[3].data,mm=arrays[4].data;
    a[i]=a[i+1]=a[i+2]=Math.round(Math.min(255,199*tone));a[i+3]=255;
    hh[i]=hh[i+1]=hh[i+2]=Math.round(255*limit(h));hh[i+3]=255;
    gg[i]=gg[i+1]=gg[i+2]=Math.round(255*limit(rough));gg[i+3]=255;
    pa[i]=r;pa[i+1]=g;pa[i+2]=b;pa[i+3]=Math.round(255*limit(mask));
    mm[i]=mm[i+1]=mm[i+2]=Math.round(255*limit(met));mm[i+3]=255;
  }
  contexts.forEach((c,i)=>c.putImageData(arrays[i],0,0));

  // Directional micro-scratches & edge chips for worn painted/rubber/wood surfaces.
  if(['enamel','rubber','zinc','bakelite','veneer','iron'].includes(kind)){
    const c=contexts[3], rhs=contexts[1], gCtx=contexts[2], mCtx=contexts[4];
    const density=kind==='rubber'?70:28;
    for(let k=0;k<density;k++){
      const x=hash(k,2,seed)*N, y=hash(k,3,seed)*N, len=3+Math.pow(hash(k,4,seed),2.8)*24;
      const dy=(hash(k,5,seed)-.5)*len*.55;
      const stroke=(ct,ink,w)=>{
        ct.strokeStyle=ink;ct.lineWidth=w;ct.beginPath();ct.moveTo(x,y);
        ct.quadraticCurveTo(x+len*.45,y+dy*.7+1.2,x+len,y+dy);ct.stroke();
      };
      const w=.50+hash(k,6,seed)*.75;
      stroke(c, kind==='rubber'?'rgba(220,185,160,.28)':kind==='enamel'?'rgba(210,196,170,.24)':'rgba(199,181,150,.26)', w);
      stroke(rhs, 'rgba(80,80,80,.28)', w);
      if(kind==='enamel'||kind==='zinc'||kind==='iron'){
        stroke(gCtx, 'rgba(95,95,95,.35)', w);
        stroke(mCtx, 'rgba(220,220,220,.50)', w);
      }
    }
  }
  const normal=buildNormalFromRelief(relief, response[kind][2]);
  const entry={albedo,relief,gloss,pigment,metal,normal};
  templates.set(kind,entry);
  return entry;
}

function asTexture(canvas,source,colour=false){
  const tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=colour?THREE.SRGBColorSpace:THREE.NoColorSpace;
  tex.anisotropy=8;
  tex.wrapS=source?source.wrapS:THREE.RepeatWrapping;
  tex.wrapT=source?source.wrapT:THREE.RepeatWrapping;
  if(source){tex.repeat.copy(source.repeat);tex.offset.copy(source.offset);}
  return tex;
}

export function finishMaterial(base,kind,{metalness,depth,flatShading,clearcoat,clearcoatRoughness,normalScale,age=0,fade=0}={}){
  const baseMat=typeof base==='string'?new THREE.MeshStandardMaterial({color:base,flatShading:flatShading??false}):base;
  let material=baseMat;
  if(flatShading!==undefined) material.flatShading=flatShading;
  else if(typeof base==='string') material.flatShading=false;

  if(kind==='glaze'||clearcoat!==undefined){
    material=new THREE.MeshPhysicalMaterial({
      color:baseMat.color.clone(),
      map:baseMat.map??null,
      side:baseMat.side,
      flatShading:flatShading??false,
      transparent:baseMat.transparent,
      opacity:baseMat.opacity,
      depthWrite:baseMat.depthWrite,
      metalness:kind==='glaze'?.04:(baseMat.metalness??0),
      clearcoat:clearcoat??(kind==='glaze'?.88:.45),
      clearcoatRoughness:clearcoatRoughness??(kind==='glaze'?.13:.22),
      ior:1.52,
      envMapIntensity:kind==='glaze'?1.35:1.15
    });
  }

  const source=material.map, maps=fields(kind), art=canvas(), c=art.getContext('2d');
  c.fillStyle='#'+material.color.getHexString();c.fillRect(0,0,N,N);
  if(source)c.drawImage(source.image,0,0,N,N);
  // Neutral 199 encodes unity in the tone field.
  const rgb=c.getImageData(0,0,N,N), shade=maps.albedo.getContext('2d').getImageData(0,0,N,N).data;
  for(let i=0;i<rgb.data.length;i+=4){
    const k=shade[i]/199;
    rgb.data[i]=Math.min(255,rgb.data[i]*k);
    rgb.data[i+1]=Math.min(255,rgb.data[i+1]*k);
    rgb.data[i+2]=Math.min(255,rgb.data[i+2]*k);
  }
  c.putImageData(rgb,0,0);c.drawImage(maps.pigment,0,0);

  if(age>0 || fade>0){
    const pixels=c.getImageData(0,0,N,N), data=pixels.data;
    const strength=limit(age), fading=limit(fade);
    const metal=['iron','zinc','enamel'].includes(kind);
    const wood=kind==='veneer'||kind==='timber';
    const substrate=kind==='veneer'||metal?[104,94,82]:wood?[200,167,122]:[239,230,207];
    const chipped=metal||wood||kind==='bakelite';
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      const i=(y*N+x)*4, u=x/N, v=1-y/N;
      const stain=field(u,v,18,12,67);
      const edge=1-limit(Math.min(u,1-u,v,1-v)*14);
      const smallChip=chipped?field(u,v,36,24,67):0;
      const patch=field(u,v,8,8,71);
      const chip=chipped && patch>.60?limit((smallChip-1+strength*(.06+.19*edge))*28):0;
      const grime=.35*strength*limit(1-v/.20)*(.48+.52*stain);
      const rust=metal?.30*strength*limit((field(u,v,56,3,92)-.60)*3):0;
      const grey=.299*data[i]+.587*data[i+1]+.114*data[i+2];
      const dye=fading?1+.06*(2*stain-1):1;
      for(let k=0;k<3;k++){
        let value=(data[i+k]*(1-fading)+grey*fading)*dye;
        value=value*(1-chip)+substrate[k]*chip;
        value*=1-grime*(1-[107,90,67][k]/255);
        data[i+k]=value*(1-rust)+[138,75,42][k]*rust;
      }
    }
    c.putImageData(pixels,0,0);
  }
  material.color.set(0xffffff);
  material.map=asTexture(art,source,true);
  material.bumpMap=asTexture(maps.relief,source);
  material.normalMap=asTexture(maps.normal,source);
  const ns=normalScale??(depth?depth*320:0.65);
  material.normalScale=new THREE.Vector2(ns,ns);
  material.roughnessMap=asTexture(maps.gloss,source);
  material.roughness=1;
  material.bumpScale=depth??response[kind][1];
  if(['enamel','zinc','iron'].includes(kind)){
    material.metalnessMap=asTexture(maps.metal,source);
    material.metalness=metalness??(kind==='enamel'?.58:kind==='zinc'?.75:.68);
  }else if(metalness!==undefined){
    material.metalness=metalness;
  }
  material.userData.surface=kind;
  return material;
}

// High-resolution 512px seasoned cabbage leaf with crisp pale ribs, deep chili folds, and glossy paste.
export function seasonedLeaf(seed) {
  const el=canvas(),c=el.getContext('2d'),img=c.createImageData(N,N),data=img.data;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const t=y/(N-1),h=x/(N-1)*2-1,u=x/N,v=y/N;
    const coarse=field(u,v,6,8,seed+22),detail=field(u,v,32,38,seed),grit=hash(x,y,seed);
    const rib=Math.abs(h+.035*Math.sin(t*9+seed));
    const tip=smooth(limit((t-.72+.085*coarse+.042*Math.sin(h*9+seed))/.20));
    const vein=Math.pow(.5+.5*Math.cos(TAU*(rib*3.1-t*6+.34*coarse)),8);
    const flank=smooth(limit((rib-.10+.30*smooth(limit((t-.22)/.55)))*3.8));
    const creases=.5+.5*Math.sin(TAU*(h*3.2+t*1.4+.42*coarse));
    let amount=(.23+.77*flank)*limit((coarse*.38+detail*.24+creases*.20+.49)*2.4-.42);
    amount*=1-tip*(.60+.25*detail);
    const dots=amount*limit((grit+.42*detail-1.08)*4.5);
    const green=limit((t-.7)/.3);
    const leafColour=[232+(92+24*green-232)*tip,216+(103+32*green-216)*tip,178+(38+17*green-178)*tip];
    const paste=[158+34*coarse,37+17*detail,15+10*detail];
    const foldShade=1-.24*creases**5*(.24+.76*t);
    const i=4*(y*N+x);
    for(let k=0;k<3;k++){
      const base=leafColour[k]*(.88+.15*detail+.11*vein);
      data[i+k]=Math.min(255,(base*(1-amount)+paste[k]*amount)*(1-.28*dots)*foldShade);
    }
    data[i+3]=255;
  }
  c.putImageData(img,0,0);
  const source=asTexture(el,null,true);
  const mat=finishMaterial(new THREE.MeshStandardMaterial({map:source,side:THREE.DoubleSide,flatShading:false}),'cabbage',{
    clearcoat:0.35, clearcoatRoughness:0.38, normalScale:0.78
  });
  source.dispose();
  return mat;
}
