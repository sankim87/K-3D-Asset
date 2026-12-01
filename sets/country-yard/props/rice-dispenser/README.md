# 계량 쌀통 (`rice-dispenser`)

- **세트**: [시골 마당 (Country Yard)](../../README.md) · 추가 샘플 소품 (11번)
- **출처**: Claude 대화에서 만든 샘플 (레퍼런스 이미지 → Three.js 변환, v2 + 레버 정중앙·서랍 여닫기 반영본)
- **규격**: 가로 0.40 m · 높이 0.62 m · 깊이 0.32 m (1 단위 = 1 m, 원점 = 바닥 중앙, 정면 = +Z)
- **삼각형 / 예산**: `2,946 / 3,000 △`
- **강조색**: 하늘색 `#4FA3D9` (레버·꽃무늬 띠)
- **의존성**: `three`만 사용해요. 다른 소품과 달리 `../workshop.js`, `../surfaces.js`를 쓰지 않는 단독 모듈이에요.
- **3D 미리보기**: [rice-dispenser.preview.html](rice-dispenser.preview.html) (로컬 정적 서버에서 열어요)

## 레퍼런스 및 3D 렌더

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![계량 쌀통 레퍼런스](../../references/rice-dispenser.jpg) | ![계량 쌀통 3D 모델](../../renders/rice-dispenser-model.webp) | ![계량 쌀통 개그](../../renders/rice-dispenser-action.webp) | ![측면](../../renders/rice-dispenser-side.webp) ![후면](../../renders/rice-dispenser-back.webp) |

- 레퍼런스 이미지는 Gemini로 만들었어요 (480×480 JPG).
- 레퍼런스에 보이지 않는 뒷면과 서랍 안쪽은 추정해서 만들었어요.

## 제작 디테일

1. 몸통은 모서리를 깎은 크림색 상자 2단이고, 회색 금속 띠 3줄과 리벳이 있어요.
2. 파란 레버와 쌀 창은 정면 가운데에 한 줄로 있어요. 레버는 쌀 창과 겹치지 않게 조금 위에 있어요.
3. 쌀알은 끝이 둥근 타원형 낱알이에요. 쏟아지는 140알과 쌀더미 위 60알, 모두 200알이에요.
4. 쌀알 크기는 80~125%로 다르고, 색은 흰색·미색 4가지에 누렇게 바랜 낱알 8%를 섞었어요.
5. 모서리에 누렇게 바랜 마모가 있고, 금속 배출구와 오른쪽 옆면 계량 다이얼이 있어요.

## 동작

1. **서랍**: 0.5초 동안 스르륵 열리고 끝에서 살짝 튕겨요. 닫힐 때는 몸통이 4 mm 정도 쿵 하고 들썩여요.
2. **대기 동작**: 레버가 숨 쉬듯 살짝 떨리고, 3.4초마다 뚜껑이 달깍해요.
3. **개그 동작 (`playGag`)**: 모두 약 2.7초예요.
   1. 0.0초: 레버가 쾅 눌리고 몸통이 찌그러지며, 옆 다이얼이 한 바퀴 돌아요.
   2. 0.3초: 몸통이 덜덜 떨리고 쌀알이 배출구에서 쏟아져요. 쌀 창의 쌀 높이가 내려가요.
   3. 0.9초: 서랍이 튀어나오고 쌀더미가 부풀어요. 넘친 쌀알은 바닥으로 흩어져요.
   4. 1.4초: 뚜껑이 퐁 열렸다가 털썩 닫혀요.
   5. 2.0초: 쌀알이 하나씩 다른 때에 사라지고, 쌀더미가 가라앉아요.
   6. 2.7초: 모든 부품이 대기 자세로 돌아와요.
4. 서랍이 닫힌 채로 개그를 실행하면 서랍이 먼저 열리고, 개그가 끝나면 다시 닫혀요.

## 주요 파츠 (`api.parts`)

`body, lever, window, dial, lid, drawer, riceMound`

## 사용법

```js
import * as THREE from 'three';
import { createRiceDispenser } from './sets/country-yard/props/rice-dispenser/rice-dispenser.js';

// 옵션: seed (쌀알 배치 난수, 기본 7), drawerOpen (기본 true)
const prop = createRiceDispenser({ drawerOpen: false });
scene.add(prop.root);

// 매 프레임 호출 (초 단위 dt)
function animate(dt) {
  prop.update(dt);
}

// 개그 동작 1회 실행 — 끝나면 Promise가 풀려요
await prop.playGag();

// 서랍 조작
await prop.setDrawer(true);   // 열기
prop.toggleDrawer();          // 반대로 바꾸기
prop.isDrawerOpen();          // 현재 상태

console.log(prop.triangleCount); // 2946

// GPU 리소스 정리
prop.dispose();
```

## 미리보기 페이지 메모

- 미리보기 HTML은 원본 샘플 페이지를 그대로 옮겼어요.
- 저장소 안에서 동작하도록 세 곳만 바꿨어요.
  1. `three`는 CDN 대신 `../../vendor/three.module.min.js`를 써요.
  2. `OrbitControls`는 `../../vendor/OrbitControls.js`를 써요.
  3. 레퍼런스 이미지는 `../../references/rice-dispenser.jpg`를 가리켜요.
- 이 페이지는 `vendor/local-preview.js` 번들을 쓰지 않아서 `file://`로는 열리지 않아요. `python -m http.server` 같은 정적 서버로 열어요.
- 세트 갤러리(`catalog.js`)에는 어댑터(`createRiceDispenserProp`)로 감싸서 등록했어요. 이 파일의 API는 그대로예요.
