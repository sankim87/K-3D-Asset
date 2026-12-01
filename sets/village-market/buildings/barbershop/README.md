# 삼거리 이발관 (`barbershop`)

> 타일 허리벽과 바랜 미장벽, 가로·세로 이발관 간판, 영업중 팻말과 삼색 회전등을 구현한 읍내 이발관입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![barbershop model](../../renders/barbershop-model.webp) | ![barbershop action](../../renders/barbershop-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`읍내 시장`) |
| 규격 (W × H × D) | `4.4 × 3.85 × 3.8 m` |
| 삼각형 수 / 예산 | `3,684 / 7,000 △` |
| 접지 | `y = 0` 자동 접지 (`checkGround` 검증 완료) |
| 팩토리 함수 | `createBarbershop(options?)` |
| 주요 파트 (`api.parts`) | `base`, `body`, `signMain`, `signVert`, `barberPole`, `windowFront`, `door` |
| 노을 점등 | 회전등 원통 및 출입문 간접등 점등 (`setSunset(true)`) |

## 연출 동작 (`playGag()`)

삼색 회전등이 고속 회전하며 여닫이문이 열리고 출입문에서 비눗방울 여섯 개가 둥실 떠오릅니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/barbershop/barbershop.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/barbershop/barbershop.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createBarbershop } from './barbershop.js';

const asset = createBarbershop({ position: [0, 0, 0], rotationY: -0.52 });
scene.add(asset.root);

// 매 프레임 업데이트 및 개그/노을 연출
asset.update(dt, elapsed);
asset.playGag();
asset.setSunset(true);
```
