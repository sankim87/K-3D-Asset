# 떡방앗간 (`rice-mill`)

> 노란 떡방앗간 현판, 외벽 회전 풀리, 헛간형 미닫이문, 마대자루 네 포대와 지붕 환기구를 담은 읍내 방앗간입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![rice-mill model](../../renders/rice-mill-model.webp) | ![rice-mill action](../../renders/rice-mill-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`읍내 시장`) |
| 규격 (W × H × D) | `5.4 × 4.15 × 4.4 m` |
| 삼각형 수 / 예산 | `3,160 / 7,500 △` |
| 접지 | `y = 0` 자동 접지 (`checkGround` 검증 완료) |
| 팩토리 함수 | `createRiceMill(options?)` |
| 주요 파트 (`api.parts`) | `base`, `body`, `hopper`, `signboard`, `barnDoorL`, `barnDoorR`, `pulley`, `steamPipe`, `sacks` |
| 노을 점등 | 방앗간 작업등 온기 점등 (`setSunset(true)`) |

## 연출 동작 (`playGag()`)

건물이 방아 찧듯 세 번 들썩이고 굴뚝에서 하얀 김이 솟구치며 쌀자루들이 파렛트 위에서 뜁니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/rice-mill/rice-mill.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/rice-mill/rice-mill.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createRiceMill } from './rice-mill.js';

const asset = createRiceMill({ position: [0, 0, 0], rotationY: -0.05 });
scene.add(asset.root);

// 매 프레임 업데이트 및 개그/노을 연출
asset.update(dt, elapsed);
asset.playGag();
asset.setSunset(true);
```
