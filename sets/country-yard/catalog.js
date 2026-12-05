import {createNumericPager} from './props/numeric-pager/numeric-pager.js';
import {createPortableCassette} from './props/portable-cassette/portable-cassette.js';
import {createHojokban} from './props/hojokban/hojokban.js';
import {createNajeonBox} from './props/najeon-box/najeon-box.js';
import {createYugiSetting} from './props/yugi-setting/yugi-setting.js';
import {createGomusin} from './props/gomusin/gomusin.js';
import {createDosirak} from './props/dosirak/dosirak.js';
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
import {createYeontanStove} from './props/yeontan-stove/yeontan-stove.js';
import {createHandcart} from './props/handcart/handcart.js';
import {createPopper} from './props/popper/popper.js';
import {createPhoneBooth} from './props/phone-booth/phone-booth.js';
import {createCargoBike} from './props/cargo-bike/cargo-bike.js';
import {createNureongi} from './props/nureongi/nureongi.js';
import {createDragonfly} from './props/dragonfly/dragonfly.js';
import {createButterfly} from './props/butterfly/butterfly.js';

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
  ['numeric-pager','숫자 삐삐',createNumericPager,1800,'너비 0.065 m · 높이 0.044 m','두 번 짧게 떨린 뒤 액정에 8282가 나타납니다.','자주색 케이스 뒤에 벨트 클립을 달고 녹회색 숫자창과 두 개의 키를 구성했습니다.',[-0.76, 0, 1.56]],
  ['portable-cassette','휴대용 카세트와 헤드폰',createPortableCassette,4500,'본체 너비 0.12 m · 높이 0.10 m','재생 키가 눌리면 두 릴이 감기고 정지 키가 내려옵니다.','은색 앞문과 남색 몸체 옆에 주황 스펀지 헤드폰과 플러그를 선으로 연결했습니다.',[-0.49, 0, 1.64]],

  ['mompe','꽃무늬 몸빼',createMompe,14000,'기둥 1.6 m · 바지 약 1.3 m','바람이 불면 허리에 고정된 바짓단이 아래로 갈수록 크게 휘고 왼쪽 집게가 벌어집니다.','채도를 높인 진분홍 512px 날염·직조 노멀맵, 허리에서 밑위까지 한 몸판으로 이어지다 가랑이에서 두 다리로 갈라지는 28각 곡면 실루엣, 발목 고무줄로 오므린 풍선형 다리통, 겉감을 안으로 접어 박은 허리 고무줄 접단과 열린 허리 입구, 기둥 밧줄·돌·풀잎과 함께 들릴 때 보이는 허리·발목 안감 테두리와 물림 홈·스프링이 있는 입체 빨래집게를 구현했습니다.',[-2.20,0,-1.25]],
  ['walker-cart','할머니 유모차',createWalkerCart,18000,'너비 0.55 m · 높이 0.85 m','유모차가 1 m를 내달려 급정거한 뒤 천천히 제자리로 돌아옵니다.','넓은 앞 캐스터와 높인 손잡이, 감색 꽃무늬 바구니, 비대칭 매듭과 통대파가 보이는 보자기.',[-1.52,0,.35]],
  ['kimchi','포기김치',createKimchi,28000,'길이 약 0.35 m','밑동을 축으로 김치를 휘두르면 배춧잎이 벌어지고 양념 방울이 바닥에 튑니다.','물결치는 붉은 겉잎과 노란 속잎, 잎 사이 무채·쪽파, 휘두를 때 벌어지는 네 겹의 포기.',[.22,0,1.39]],
  ['tiller','경운기',createTiller,24000,'참조형 길이 약 2.3 m','시동이 걸리면 배기구에서 작은 매연 다섯 번과 큰 매연 한 번이 피어오릅니다.','단차가 있는 둥근 엔진 덮개, 한 쌍씩 맞물린 V자 트레드, 6스포크 플라이휠과 이중 벨트.',[1.83,0,-.12]],
  ['village-speaker','마을 방송 확성기',createVillageSpeaker,16000,'전봇대 2.2 m · 가로대 1.55 m','두 나팔에서 방송 차임에 맞춰 네 차례 음파 고리가 퍼집니다.','가로목 위 철제 받침과 정면 쪽 큰 나팔, 어두운 목, 도자기 애자를 따라 내려오는 전선.',[-.32,0,-1.62]],
  ['jangdok','장독대',createJangdok,20000,'참조형 큰 독 약 0.64 m','작은 독부터 뚜껑이 솟고 큰 독부터 내려앉아 두 번 달그락거립니다.','18각 유약 옹기·자연석 돌단·누런 무명천 덮개와 매듭과 함께 뚜껑 안쪽 테두리 턱, 큰 독(간장·참숯·건고추)·중간 독(고추장)·작은 독(된장) 내부 장류 표면을 채웠습니다.',[1.04,0,-1.73]],
  ['darai','빨간 고무 다라이',createDarai,12000,'지름 0.80 m · 깊이 0.30 m','다라이가 모서리로 일어선 뒤 기울기 방향이 돌며 먼지를 내고 주저앉습니다.','48각 고무 몸체·1024px 물때와 긁힘에 더해 뒤집혀 회전할 때 드러나는 밑바닥 2단 동심원 바닥 링, 8개 방사형 보강 리브, 사출 게이트 흔적과 3겹 먼지 구름을 구현했습니다.',[-.57,0,1.12]],
  ['crt-tv','브라운관 TV',createCrtTv,18000,'너비 0.70 m · 안테나 포함 약 1.04 m','TV가 발끝에서 덜컹하고 화면이 두 번 구른 뒤 컬러바가 나타납니다.','고광택 청록 유리·베벨 합판 캐비닛·3단 안테나와 함께 부품 펼치기 및 통풍구에서 보이는 내부 CRT 깔때기, 구리 편향 코일, 녹색 PCB 기판과 스피커 콘을 구성했습니다.',[-2.33,0,1.22]],
  ['rice-cooker','꽃무늬 보온밥솥',createRiceCooker,16000,'지름 약 0.32 m · 손잡이 포함 약 0.37 m','압력이 차면 손잡이가 뒤로 젖혀지고 뚜껑이 들리며 김이 치솟습니다.','정면 중앙 꽃무늬 띠·슬롯 증기구와 함께 뚜껑이 열릴 때 드러나는 수위 눈금 내솥 속 윤기 나는 고봉 흰쌀밥, 스테인리스 속뚜껑·고무 패킹·경첩을 구현했습니다.',[.13,0,.76]],
  ['stand-fan','스탠드 선풍기',createStandFan,20000,'높이 약 1.2 m · 망 지름 0.62 m','날개가 터보로 가속하고 받침이 두 번 뛰며, 두 번째 점프가 더 낮습니다.','레퍼런스 비율에 맞춘 민트 돔·반투명 날개·14살 철망과 함께 점프 시 보이는 밑면 주철 무게추·체결 볼트, 모터 내부 구리 코일 힌트와 회전축 부싱을 보강했습니다.',[.60,0,-.22]],
  ['rice-dispenser','계량 쌀통',createRiceDispenserProp,3000,'가로 0.40 m · 높이 0.62 m','레버를 누르면 쌀이 쏟아져 서랍이 넘치고 뚜껑이 퐁 열립니다.','모서리를 깎은 크림색 2단 몸통·금속 띠와 리벳, 하늘색 레버·꽃무늬 띠, 쌀 창 수위, 옆면 계량 다이얼, 서랍 속 쌀더미와 200알 낱알 물리를 구현했습니다.',[.80,0,.70],'rice-dispenser.jpg'],
  ['yeontan-stove','연탄 화덕',createYeontanStove,8000,'화덕 높이 0.38 m · 주전자 포함 0.62 m','주전자가 끓어 뚜껑이 튀고, 연탄재가 데굴데굴 굴러갑니다.','함석 원통 화덕·22구멍 연탄 더미·깨진 연탄재·연탄집게·양은 주전자와 불씨 발광, 그을음과 찌그러짐을 구현했습니다.',[-1.20,0,-.75]],
  ['handcart','리어카',createHandcart,9000,'길이 2.1 m · 너비 1.0 m','짐을 하나 더 얹자 손잡이가 하늘로 솟고 짐칸 뒤가 쿵 내려앉습니다.','두 갈래 손잡이, 높인 옆 난간, 차축 위 짐칸과 세워 묶은 마대 두 포대.',[2.25,0,1.15]],
  ['popper','뻥튀기 기계',createPopper,10000,'가로 1.6 m · 높이 0.95 m','압력계가 끝까지 오르면 뻥! 소리와 함께 뚜껑이 열리고 튀밥이 쏟아집니다.','굵은 무쇠 압력통, 낮은 철제 받침, 바닥의 촘촘한 원통 철망, 주황 가스통과 튀밥 자루.',[2.38,0,-1.65]],
  ['hojokban','열두 모 호족반',createHojokban,4000,'상판 너비 약 0.46 m','한쪽 발이 들썩이고 반대쪽으로 한 번 더 흔들린 뒤 자리를 잡습니다.','붉은 갈색 열두 모 상판 아래에 S자로 휜 네 다리와 족대를 짰습니다.',[-1.24,0,1.65]],
  ['najeon-box','매화 자개함',createNajeonBox,4000,'너비 약 0.25 m','앞 장석이 달린 뚜껑이 열리면서 자줏빛 안감이 나타납니다.','검은 칠 위의 가지와 다섯 잎 꽃을 코드로 그리고 꽃잎마다 자개의 빛깔을 달리했습니다.',[-1.77,0,1.77]],
  ['yugi-setting','놋주발과 수저',createYugiSetting,5000,'주발 지름 약 0.13 m','손잡이 달린 뚜껑이 들려 주발 안쪽을 보여 주고 살짝 달그락거립니다.','뚜껑 있는 주발과 열린 국대접을 나란히 놓고 긴 숟가락과 젓가락을 한 벌로 맞췄습니다.',[-0.95,0,2.05]],
  ['gomusin','댓돌 검정 고무신',createGomusin,6500,'한 짝 길이 약 0.25 m','빈 고무신 두 짝이 한 발씩 엇갈려 폴짝 뜁니다.','코와 뒤축을 올리고, 발등의 가로줄과 깊게 파인 신 안쪽을 한 쌍으로 빚었습니다.',[-2.7,0,0.65]],
  ['dosirak','난롯가 양은 도시락',createDosirak,8000,'몸통 너비 약 0.19 m','덮개가 옆으로 들리고 흰밥 위 달걀프라이가 한 번 들썩입니다.','모서리를 둥글린 노란 금속 통, 말아 접은 테두리, 눌러 찍은 뚜껑과 김치 칸을 만들었습니다.',[-0.18,0,1.95]],
  ['phone-booth','공중전화 부스',createPhoneBooth,6000,'높이 2.25 m · 가로 0.95 m','아무도 없는데 벨이 울리고, 수화기가 튀어 오르며 반환구에서 동전이 쏟아집니다.','은회색 아연도금 알루미늄 틀·진청 오버행 지붕판·3면 통유리(모서리 빗살 반사)와 여닫이문·후면 중앙 장착기둥 위 다이얼 공중전화·반원형 전화번호부 선반·꼬인 전화줄, 전단지 자국과 하단 녹물, 노을 형광등 점등을 구현했습니다.',[3.25,0,.05]],
  ['cargo-bike','짐자전거',createCargoBike,9000,'길이 1.85 m · 핸들 높이 1.10 m','따르릉 벨이 울리자 받침대가 풀려 자전거가 휘청거리다 겨우 다시 섭니다.','검정 다이아몬드 프레임·28인치 두툼한 타이어와 18스포크·양발 받침대·후륜 뒤 5단 철제 평판 짐받이와 고무줄로 묶은 막걸리 말통 두 개·진갈색 버건디 안장과 크롬 핸들바·벨, 칠 벗겨짐과 흙받이 흙때를 구현했습니다.',[-2.95,0,-.40]],
  ['nureongi','누렁이와 나무 개집',createNureongi,8000,'개집 가로 0.68 m · 깊이 0.54 m','살짝 웅크린 누렁이가 귀를 쫑긋 세우고 꼬리를 프로펠러처럼 돌리며 세 번 왈왈 짖어 개집과 양은 밥그릇을 들썩인 뒤, 고개를 갸웃하며 돌아옵니다.','아치형 출입구와 짚단이 깔린 나무 판자 박공 개집, 녹슨 골판 함석 지붕, 반접힘 갈색 귀·크림색 가슴과 양말·둥근 C자 꼬리를 갖춘 로우폴리 누렁이, 모서리 아이볼트 13단 쇠사슬과 사다리꼴 양은 밥그릇·흰밥 알갱이를 구현했습니다.',[-3.20,0,1.70]],
  ['dragonfly','갈대 끝 고추잠자리',createDragonfly,4000,'몸길이 약 0.044 m · 줄기 0.17 m','날개를 치켜든 고추잠자리가 붕 날아올라 8자를 두 번 그리고 같은 갈대 끝에 다시 앉습니다.','맞닿은 붉은 겹눈, 검은 줄이 있는 가슴, 마디 아홉 개와 마디 고리가 있는 붉은 배, 줄기를 움켜쥔 다리 세 쌍, 밑동이 호박색이고 맥과 연지가 그려진 투명 날개 네 장을 만들었습니다.',[1.15,0,.55],'../renders/dragonfly-model.webp'],
  ['butterfly','코스모스 위 나비',createButterfly,4000,'호랑나비 날개 편 너비 약 0.08 m · 꽃 0.18 m','날개를 폈다 접던 나비가 팔랑팔랑 떠올라 꽃 둘레를 한 바퀴 돌고 다시 앉습니다.','호랑나비(기본)·배추흰나비·노랑나비 세 종의 날개 무늬, 꼬리 달린 뒷날개, 보송한 가슴과 옆줄 있는 배, 곤봉 더듬이와 말린 대롱 입, 분홍 코스모스 한 송이를 만들었습니다.',[.95,0,2.0],'../renders/butterfly-model.webp'],
].map(([id,name,create,budget,size,gag,difference,position,ref=id+'.png'])=>({id,name,create,budget,size,gag,difference,position,ref}));
