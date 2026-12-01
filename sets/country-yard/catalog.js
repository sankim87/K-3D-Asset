import {createMompe} from './props/mompe/mompe.js';
import {createWalkerCart} from './props/walker-cart/walker-cart.js';
import {createKimchi} from './props/kimchi/kimchi.js';
import {createTiller} from './props/tiller/tiller.js';
import {createVillageSpeaker} from './props/village-speaker/village-speaker.js';
import {createJangdok} from './props/jangdok/jangdok.js';
import {createDarai} from './props/darai/darai.js';
import {createCrtTv} from './props/crt-tv/crt-tv.js';
import {createRiceCooker} from './props/rice-cooker/rice-cooker.js';
import {createStandFan} from './props/stand-fan/stand-fan.js';
import {createRiceDispenser} from './props/rice-dispenser/rice-dispenser.js';

// The rice dispenser is a standalone module with its own API (triangleCount, always-on idle,
// parts that are not reset every frame). This adapter gives it the same shape as the other props.
function createRiceDispenserProp(options={}) {
  const prop=createRiceDispenser(options);
  const poses=[];prop.root.traverse(o=>{if(o.isGroup&&o!==prop.root)poses.push([o,o.position.clone()]);});
  let gagging=false;
  const api={root:prop.root,parts:prop.parts,triangles:prop.triangleCount,idleEnabled:options.idle!==false,
    update(dt){
      for(const [o,p] of poses)o.position.copy(p);
      if(api.idleEnabled||gagging)prop.update(dt);
      else prop.update(0);
    },
    playGag(){gagging=true;return prop.playGag().finally(()=>{gagging=false;});},
    setDrawer:prop.setDrawer,toggleDrawer:prop.toggleDrawer,isDrawerOpen:prop.isDrawerOpen,
    dispose(){prop.dispose();}
  };
  return api;
}

export const catalog=[
  ['mompe','꽃무늬 몸빼',createMompe,14000,'기둥 1.6 m · 바지 약 1.3 m','바람이 불면 허리에 고정된 바짓단이 휘고 왼쪽 집게가 벌어져요.','다리 여섯 관절이 차례로 굽고, 바지는 오른쪽 집게를 축으로 흔들려요.',[-2.20,0,-1.25]],
  ['walker-cart','할머니 유모차',createWalkerCart,18000,'너비 0.55 m · 높이 0.85 m','1m를 내달린 유모차가 급정거한 뒤 천천히 돌아와요.','급정거할 때 뚜껑과 매듭에 고정된 대파가 흔들려요.',[-1.52,0,.35]],
  ['kimchi','포기김치',createKimchi,28000,'길이 약 0.35 m','밑동을 축으로 김치를 휘두르면 잎 사이에서 양념 방울이 튀어요.','방울은 잎에서 떨어져 포물선을 그리고, 바닥에 납작한 자국을 남겼다가 사라져요.',[.22,0,1.39]],
  ['tiller','경운기',createTiller,24000,'참조형 길이 약 2.3 m','시동이 걸리면 배기구에서 작은 매연 다섯 번과 큰 매연 한 번이 나와요.','플라이휠이 가속하는 동안 엔진과 손잡이가 떨리고 둥근 연기가 커지며 옅어져요.',[1.83,0,-.12]],
  ['village-speaker','마을 방송 확성기',createVillageSpeaker,16000,'전봇대 2.2 m · 가로대 1.55 m','두 나팔에서 방송 차임에 맞춰 네 차례 음파가 퍼져요.','전봇대가 고정된 상태에서 팔각 나팔이 짧게 뒤로 밀려요.',[-.32,0,-1.62]],
  ['jangdok','장독대',createJangdok,20000,'참조형 큰 독 약 0.64 m','작은 독부터 뚜껑이 솟고 큰 독부터 내려앉아 두 번 달그락거려요.','큰 독 뚜껑을 덮은 누런 무명천의 아랫단이 바람에 살짝 움직여요.',[1.04,0,-1.73]],
  ['darai','빨간 고무 다라이',createDarai,12000,'지름 0.80 m · 깊이 0.30 m','다라이가 모서리로 일어선 뒤 기울기 방향이 다섯 바퀴 돌며 내려앉아요.','테두리가 바닥에 닿는 위치를 따라 기울다가 마지막에 먼지가 퍼져요.',[-.57,0,1.12]],
  ['crt-tv','브라운관 TV',createCrtTv,18000,'너비 0.70 m · 안테나 포함 약 1.04 m','TV가 발끝에서 덜컹하고 화면이 두 번 구른 뒤 컬러바가 나타나요.','세 단 안테나가 끝으로 갈수록 늦게 흔들리고 다이얼이 한 눈금 움직여요.',[-2.33,0,1.22]],
  ['rice-cooker','꽃무늬 보온밥솥',createRiceCooker,16000,'지름 약 0.32 m · 손잡이 포함 약 0.37 m','손잡이가 뒤로 젖혀지고 뚜껑이 들리면서 김이 퍼져요.','보온 중에는 김 세 줄기가 오르고 압력이 찰 때만 표시등이 깜빡여요.',[.13,0,.76]],
  ['stand-fan','스탠드 선풍기',createStandFan,20000,'높이 약 1.2 m · 망 지름 0.62 m','회전하던 날개가 터보로 가속하고 받침이 두 번 뛰어요.','첫 점프보다 두 번째 점프가 낮고 착지할 때마다 받침이 눌려요.',[.60,0,-.22]],
  ['rice-dispenser','계량 쌀통',createRiceDispenserProp,3000,'가로 0.40 m · 높이 0.62 m','레버를 누르면 쌀이 쏟아져 서랍이 넘치고 뚜껑이 퐁 열립니다.','모서리를 깎은 크림색 2단 몸통·금속 띠와 리벳, 하늘색 레버·꽃무늬 띠, 쌀 창 수위, 옆면 계량 다이얼, 서랍 속 쌀더미와 200알 낱알 물리를 구현했습니다.',[.80,0,.70],'rice-dispenser.jpg']
].map(([id,name,create,budget,size,gag,difference,position,ref=id+'.png'])=>({id,name,create,budget,size,gag,difference,position,ref}));
