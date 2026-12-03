# 할머니 유모차 (`walker-cart`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 너비 0.55 m · 높이 0.85 m
- **삼각형 / 예산**: `12,272 / 18,000 △`
- **이전 모델 윤곽 겹침률 (IoU)**: `69.4%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/walker-cart/walker-cart.preview.html

앞 캐스터를 넓히고 손잡이와 등받이 사이에 여유를 두었어요. 보자기 윗부분을 편심으로 모아 매듭 아래에 주름을 만들고, 매듭 옆에서 대파가 나오게 배치했어요. [검수 이슈](https://github.com/sankim87/K-3D-Asset/issues/15)

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![할머니 유모차 레퍼런스](../../references/walker-cart.png) | ![할머니 유모차 3D 모델](../../renders/walker-cart-model.webp) | ![할머니 유모차 개그](../../renders/walker-cart-action.webp) | ![측면](../../renders/walker-cart-side.webp) ![후면](../../renders/walker-cart-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 감색 꽃무늬 캔버스, 후면 축까지 끊김 없이 연결된 강관 프레임, 올리브 줄무늬 린넨 보자기 속 흰 뿌리·잔뿌리·흰 대까지 온전한 통대파 3뿌리, 바구니 내부 배추·무·사과·감을 채웠습니다.
- **상호작용 (`playGag`)**: 손수레가 1 m를 앞으로 내달리며 뚜껑이 열리고 통대파·바구니 속 채소가 들썩입니다.
- **주요 파츠 (`api.parts`)**: `body, basketContents, lid, handle, wheelFL, wheelFR, wheelBL, wheelBR, bundle`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [walker-cart.js](walker-cart.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createWalkerCart } from './sets/country-yard/props/walker-cart/walker-cart.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createWalkerCart();
scene.add(prop.root);

// 애니메이션 루프에서 매 프레임 호출 (초 단위 dt)
function animate(dt) {
  prop.update(dt);
}

// 개그 동작 1회 실행
await prop.playGag();

// 더 이상 사용하지 않을 때 GPU 리소스 정리
prop.dispose();
```

단독 뷰어 페이지는 [walker-cart.preview.html](walker-cart.preview.html)에서 바로 확인할 수 있습니다.
