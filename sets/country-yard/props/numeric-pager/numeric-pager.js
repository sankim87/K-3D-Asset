import {setup,paint,wire,box,pulse,TAU} from '../workshop.js';
import {casing,printFace} from '../pocket-case.js';

function display(text) {
  return (c,n)=>{
    const segments=[
      [3,2,17,2],[18,3,18,12],[18,15,18,24],[3,25,17,25],
      [2,15,2,24],[2,3,2,12],[3,13.5,17,13.5]
    ];
    const masks={0:'012345',1:'12',2:'01643',8:'0123456'};
    c.scale(n/110,n/35);
    for(let i=0;i<text.length;i++){
      c.save(); c.translate(6+i*25,3); c.transform(1,0,-.06,1,1,0);
      segments.forEach(([x1,y1,x2,y2],j)=>{
        c.strokeStyle=masks[text[i]].includes(String(j))?'#303426':'rgba(52,60,41,.10)';
        c.lineWidth=2.6;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
      });
      c.restore();
    }
  };
}

export function createNumericPager(options={}) {
  const {stage,part,finish}=setup('numeric-pager',options);
  const body=part('receiver',stage),clip=part('beltClip',body);
  if(options.proportions!=='metric') body.scale.y=1.05;
  const plum=paint('#49303e',{roughness:.48}),rubber=paint('#2a2229'),steel=paint('#a89e89',{metalness:.58});
  casing(body,.065,.044,.015,.006,plum,0,.022,0);
  casing(body,.063,.042,.004,.005,rubber,0,.022,-.009);
  // The AAA hatch sits below the spring clip on the back cover.
  box(body,.053,.011,.001,'#352c33',0,.007,-.0113);
  for(const x of [-.018,-.015,-.012]) box(body,.0011,.004,.0005,rubber,x,.007,-.012);
  for(const x of [-.025,.025]) box(body,.003,.0007,.0006,steel,x,.037,-.0114);
  for(const x of [-.017,.017]) box(clip,.008,.005,.006,rubber,x,.039,-.013);
  casing(clip,.043,.030,.0025,.004,rubber,0,.026,-.016);
  casing(clip,.028,.009,.003,.002,rubber,0,.0435,-.013);
  box(clip,.036,.002,.004,rubber,0,.012,-.014);
  casing(body,.041,.018,.002,.0035,rubber,0,.029,.0081);
  casing(body,.037,.014,.001,.002,paint('#a6ac85',{roughness:.32}),0,.029,.0095);
  const clock=printFace(body,.035,.0135,0,.029,.0102,display('1208'));
  const message=printFace(body,.035,.0135,0,.029,.0103,display('8282'));
  for(const x of [-.008,.008]){
    casing(body,.011,.006,.002,.0016,rubber,x,.010,.0087);
  }
  wire(body,[[-.010,.009,.010],[-.008,.0115,.010],[-.006,.009,.010]],.00032,steel,4,4);
  box(body,.004,.002,.0003,steel,.008,.010,.010);
  printFace(body,.062,.041,0,.022,.0079,(c,n)=>{
    for(let i=0;i<200;i++){
      const x=i*71%n,y=i*113%n;
      if(Math.min(x,n-x,y,n-y)>12)continue;
      c.fillStyle='rgba(190,154,134,.34)';c.fillRect(x,y,1+i%3,.8);
    }
  });
  return finish(1.8,(_t,u)=>{
    const buzz=pulse(u,.08,.29)+pulse(u,.34,.55);
    body.position.x=.0016*buzz*Math.sin(10*TAU*u);
    body.rotation.y=.045*buzz*Math.sin(10*TAU*u);
    message.visible=u>.16 && u<.90; clock.visible=!message.visible;
  });
}
