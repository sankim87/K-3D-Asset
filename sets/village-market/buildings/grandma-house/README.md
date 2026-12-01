# 할머니 슬레이트집 (`grandma-house`)

> 새마을 파랑 골슬레이트 지붕, 툇마루와 돗자리, 댓돌 위 검정 고무신 한 켤레까지 담은 1980~90년대 시골 가정집입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![grandma-house model](../../renders/grandma-house-model.webp) | ![grandma-house action](../../renders/grandma-house-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`시골 마당`) |
| 규격 (W × H × D) | `6.4 × 3.45 × 4.6 m` |
| 삼각형 수 / 예산 | `3,196 / 8,000 △` |
| 접지 | `y = 0` 자동 접지 (`checkGround` 검증 완료) |
| 팩토리 함수 | `createGrandmaHouse(options?)` |
| 주요 파트 (`api.parts`) | `foundation`, `walls`, `maru`, `doorL`, `doorR`, `window`, `roof`, `eavesProps`, `chimney` |
| 노을 점등 | 실내 전등 웜 글로우 점등 (`setSunset(true)`) |

## 연출 동작 (`playGag()`)

미닫이 창호지 문이 열리고 굴뚝에서 5연타 연기 고리와 큰 매연이 터지며 처마의 고추·옥수수가 흔들립니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/grandma-house/grandma-house.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/grandma-house/grandma-house.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createGrandmaHouse } from './grandma-house.js';

const asset = createGrandmaHouse({ position: [0, 0, 0], rotationY: 0.14 });
scene.add(asset.root);

// 매 프레임 업데이트 및 개그/노을 연출
asset.update(dt, elapsed);
asset.playGag();
asset.setSunset(true);
```
