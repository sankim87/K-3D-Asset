# 만물상회 (구멍가게) (`general-store`)

> 주황 줄무늬 차양, 쌍 갓등, 만물상회 현판, 나무 평벤치와 좌판의 사탕 병 세 개를 표현한 동네 구멍가게입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![general-store model](../../renders/general-store-model.webp) | ![general-store action](../../renders/general-store-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`읍내 시장`) |
| 규격 (W × H × D) | `5.2 × 3.65 × 4.2 m` |
| 삼각형 수 / 예산 | `2,530 / 8,000 △` |
| 접지 | `y = 0` 자동 접지 (`checkGround` 검증 완료) |
| 팩토리 함수 | `createGeneralStore(options?)` |
| 주요 파트 (`api.parts`) | `base`, `body`, `signboard`, `awning`, `doorL`, `doorR`, `stallDisplay`, `bench` |
| 노을 점등 | 쌍 갓등 및 매장 창 웜 글로우 점등 (`setSunset(true)`) |

## 연출 동작 (`playGag()`)

유리 미닫이문이 열리고 간판이 흔들리며 앞쪽 사탕 병과 과일 상자가 차례로 껑충 뜁니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/general-store/general-store.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/general-store/general-store.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createGeneralStore } from './general-store.js';

const asset = createGeneralStore({ position: [0, 0, 0], rotationY: 0.48 });
scene.add(asset.root);

// 매 프레임 업데이트 및 개그/노을 연출
asset.update(dt, elapsed);
asset.playGag();
asset.setSunset(true);
```
