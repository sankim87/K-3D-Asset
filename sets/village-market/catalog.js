import { createGrandmaHouse } from './buildings/grandma-house/grandma-house.js';
import { createStoneGate } from './buildings/stone-gate/stone-gate.js';
import { createGeneralStore } from './buildings/general-store/general-store.js';
import { createBarbershop } from './buildings/barbershop/barbershop.js';
import { createRiceMill } from './buildings/rice-mill/rice-mill.js';
import { createMarketStall } from './buildings/market-stall/market-stall.js';
import { createMarketArch } from './buildings/market-arch/market-arch.js';
import { createVillagePump } from './buildings/village-pump/village-pump.js';
import { createBusStop } from './buildings/bus-stop/bus-stop.js';

import { createVideoRental } from './buildings/video-rental/video-rental.js';

export const catalog = [
  {
    id: 'video-rental',
    name: '은하비디오',
    zone: '읍내 시장',
    accent: '#35645c',
    create: createVideoRental,
    budget: 8000,
    size: '정면 폭 4.2 m · 지붕 높이 3.2 m',
    gag: '반납구가 VHS를 삼켰다가 도로 밀어내고 덮개가 닫힙니다.',
    note: '청록 간판 아래 유리문과 세 줄의 VHS 진열창, 금속 반납구와 노을 형광등을 구성했습니다.',
    position: [10.6, 0, -5.9],
    rotationY: 0
  },
  {
    id: 'grandma-house',
    name: '할머니 슬레이트집',
    zone: '시골 마당',
    accent: '#2E6896',
    create: createGrandmaHouse,
    budget: 8000,
    size: '너비 6.4 m · 높이 3.45 m · 깊이 4.6 m',
    gag: '미닫이 창호지 문이 열리고 굴뚝에서 5연타 연기 고리와 큰 매연이 터지며 처마의 고추·옥수수가 흔들립니다.',
    note: '새마을 파랑 골슬레이트 지붕, 툇마루와 돗자리, 댓돌 위 검정 고무신 한 켤레까지 담았습니다.',
    position: [-6.8, 0, -4.6],
    rotationY: 0.14
  },
  {
    id: 'stone-gate',
    name: '돌담과 철대문',
    zone: '시골 마당',
    accent: '#3E7C59',
    create: createStoneGate,
    budget: 5000,
    size: '너비 5.6 m · 높이 2.35 m · 깊이 0.85 m',
    gag: '양쪽 초록 철대문이 경첩을 축으로 활짝 열렸다가 퉁겨 닫히며 우체통 뚜껑이 세 번 덜컹거립니다.',
    note: '기와를 얹은 돌담, 낡은 우체통과 대문 등, 담장 너머로 뻗은 감나무 가지를 배치했습니다.',
    position: [-6.4, 0, 2.6],
    rotationY: 0.12
  },
  {
    id: 'village-pump',
    name: '마을 평상과 작두펌프',
    zone: '시골 마당',
    accent: '#3A5998',
    create: createVillagePump,
    budget: 6000,
    size: '너비 4.4 m · 높이 3.25 m · 깊이 3.4 m',
    gag: '작두펌프 손잡이가 세 번 씩씩하게 움직이고 물줄기가 돌구유로 포물선을 그리며 쏟아집니다.',
    note: '남색 무쇠 작두펌프, 물구유, 소반과 양은주전자가 놓인 나무 평상, 그늘 감나무를 한 세트로 묶었습니다.',
    position: [-0.85, 0, -4.2],
    rotationY: -0.06
  },
  {
    id: 'general-store',
    name: '만물상회 (구멍가게)',
    zone: '읍내 시장',
    accent: '#D45D2A',
    create: createGeneralStore,
    budget: 8000,
    size: '너비 5.2 m · 높이 3.65 m · 깊이 4.2 m',
    gag: '유리 미닫이문이 열리고 간판이 흔들리며 앞쪽 사탕 병과 과일 상자가 차례로 껑충 뜁니다.',
    note: '주황 줄무늬 차양, 쌍 갓등, 만물상회 현판, 나무 평벤치와 좌판의 사탕 병 세 개를 표현했습니다.',
    position: [1.35, 0, 1.25],
    rotationY: 0.48
  },
  {
    id: 'barbershop',
    name: '삼거리 이발관',
    zone: '읍내 시장',
    accent: '#CC3333',
    create: createBarbershop,
    budget: 7000,
    size: '너비 4.4 m · 높이 3.85 m · 깊이 3.8 m',
    gag: '삼색 회전등이 고속 회전하며 여닫이문이 열리고 출입문에서 비눗방울 여섯 개가 둥실 떠오릅니다.',
    note: '타일 허리벽과 바랜 미장벽, 가로·세로 이발관 간판, 영업중 팻말과 회전등을 구현했습니다.',
    position: [8.6, 0, -1.0],
    rotationY: -0.52
  },
  {
    id: 'rice-mill',
    name: '떡방앗간',
    zone: '읍내 시장',
    accent: '#D99B26',
    create: createRiceMill,
    budget: 7500,
    size: '너비 5.4 m · 높이 4.15 m · 깊이 4.4 m',
    gag: '건물이 방아 찧듯 세 번 들썩이고 굴뚝에서 하얀 김이 솟구치며 쌀자루들이 파렛트 위에서 뜁니다.',
    note: '노란 떡방앗간 현판, 외벽 회전 풀리, 헛간형 미닫이문, 마대자루 네 포대와 지붕 환기구를 담았습니다.',
    position: [5.0, 0, -5.6],
    rotationY: -0.05
  },
  {
    id: 'market-stall',
    name: '오일장 좌판 천막',
    zone: '읍내 시장',
    accent: '#2B857D',
    create: createMarketStall,
    budget: 5500,
    size: '너비 3.6 m · 높이 2.85 m · 깊이 2.4 m',
    gag: '청록 천막이 바람에 부풀고 알전구 갓등이 흔들리며 채소·감 바구니 세 개가 번갈아 튀어 오릅니다.',
    note: '기울어진 나무 진열대, 무·배추·감이 담긴 대바구니, 매달린 손저울과 시골채소 팻말을 배치했습니다.',
    position: [6.8, 0, 2.6],
    rotationY: -0.82
  },
  {
    id: 'market-arch',
    name: '읍내시장 입구 아치',
    zone: '읍내 시장',
    accent: '#A83248',
    create: createMarketArch,
    budget: 5000,
    size: '너비 6.8 m · 높이 4.65 m · 깊이 1.15 m',
    gag: '읍내시장 간판이 들썩이고 만국기 열한 장이 펄럭이며 양쪽 둥근 가로등이 번갈아 반짝입니다.',
    note: '콘크리트 주춧돌 위 철제 트러스 기둥, 주홍빛 읍내시장 아치 간판, 줄에 매단 오일장 깃발을 구성했습니다.',
    position: [4.5, 0, 5.4],
    rotationY: -0.18
  },
  {
    id: 'bus-stop',
    name: '시골 버스 정류장',
    zone: '읍내 시장',
    accent: '#5F8A5A',
    create: createBusStop,
    budget: 5000,
    size: '너비 2.85 m · 높이 2.40 m · 깊이 1.35 m',
    gag: '표지판이 팽이처럼 빙글 돌고 처마 알전구가 깜빡이며, 벤치 밑에 숨어 있던 시골 닭이 푸드덕 튀어나와 깃털을 날리며 도망칩니다.',
    note: '나무 기둥과 골함석 차양·세월 탄 나무 벤치·초록 원형 정류장 표지판·비닐 느낌의 버스 시간표·전단지·노을 처마 알전구를 구현했습니다.',
    position: [-10.2, 0, 6.4],
    rotationY: 0.38
  }
];
