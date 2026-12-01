# 오일장 좌판 천막 (`market-stall`)

> 기울어진 나무 진열대, 무·배추·감이 담긴 대바구니, 매달린 손저울과 시골채소 팻말을 배치한 장터 노점입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![market-stall model](../../renders/market-stall-model.webp) | ![market-stall action](../../renders/market-stall-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`읍내 시장`) |
| 규격 (W × H × D) | `3.6 × 2.85 × 2.4 m` |
| 삼각형 수 / 예산 | `3,120 / 5,500 △` |
| 접지 | `y = 0` 자동 접지 (`checkGround` 검증 완료) |
| 팩토리 함수 | `createMarketStall(options?)` |
| 주요 파트 (`api.parts`) | `frame`, `canopy`, `lamp`, `counter`, `basket0`, `basket1`, `basket2`, `scale` |
| 노을 점등 | 알전구 갓등 호박색 점등 (`setSunset(true)`) |

## 연출 동작 (`playGag()`)

청록 천막이 바람에 부풀고 알전구 갓등이 흔들리며 채소·감 바구니 세 개가 번갈아 튀어 오릅니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/market-stall/market-stall.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/market-stall/market-stall.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createMarketStall } from './market-stall.js';

const asset = createMarketStall({ position: [0, 0, 0], rotationY: -0.82 });
scene.add(asset.root);

// 매 프레임 업데이트 및 개그/노을 연출
asset.update(dt, elapsed);
asset.playGag();
asset.setSunset(true);
```
