# 읍내시장 입구 아치 (`market-arch`)

> 콘크리트 주춧돌 위 철제 트러스 기둥, 주홍빛 읍내시장 아치 간판, 줄에 매단 오일장 깃발을 구성한 시장 관문입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![market-arch model](../../renders/market-arch-model.webp) | ![market-arch action](../../renders/market-arch-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`읍내 시장`) |
| 규격 (W × H × D) | `6.8 × 4.65 × 1.15 m` |
| 삼각형 수 / 예산 | `3,306 / 5,000 △` |
| 접지 | `y = 0` 자동 접지 (`checkGround` 검증 완료) |
| 팩토리 함수 | `createMarketArch(options?)` |
| 주요 파트 (`api.parts`) | `pillarL`, `pillarR`, `archBeam`, `signMain`, `lampL`, `lampR`, `pennants` |
| 노을 점등 | 양쪽 원형 가로등 웜 글로우 점등 (`setSunset(true)`) |

## 연출 동작 (`playGag()`)

읍내시장 간판이 들썩이고 만국기 열한 장이 펄럭이며 양쪽 둥근 가로등이 번갈아 반짝입니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/market-arch/market-arch.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/market-arch/market-arch.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createMarketArch } from './market-arch.js';

const asset = createMarketArch({ position: [0, 0, 0], rotationY: -0.18 });
scene.add(asset.root);

// 매 프레임 업데이트 및 개그/노을 연출
asset.update(dt, elapsed);
asset.setSunset(true);
asset.playGag();
```
