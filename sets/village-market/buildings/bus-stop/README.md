# 시골 버스 정류장 (`bus-stop`)

> 골함석 지붕 나무 대합실, 손때 묻은 긴 벤치, 손글씨 시간표와 찢어진 벽보, 칠 벗겨진 둥근 정류장 표지판을 배치한 마을 끝 정류장입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![bus-stop model](../../renders/bus-stop-model.webp) | ![bus-stop action](../../renders/bus-stop-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`읍내 시장`) |
| 규격 (W × H × D) | `3.2 × 2.6 × 1.6 m` |
| 삼각형 수 / 예산 | `1,602 / 5,000 △` |
| 접지 | `y = 0` 자동 접지 (`checkGround` 최소 y `0.000 m` 검증 완료) |
| 팩토리 함수 | `createBusStop(options?)` |
| 주요 파트 (`api.parts`) | `base`, `posts`, `roof`, `bench`, `posters`, `timetable`, `signPole`, `sign`, `lamp`, `grass`, `chicken`, `feathers` |
| 노을 점등 | 처마 백열등 온기 점등 (`addLight(bulbMat, '#ffba52', 2.4)`) |

## 연출 동작 (`playGag()`)

`2.6초` 동안 표지판 원판이 기둥을 축으로 두 바퀴 반 돌며 처마 전등이 깜빡이고, 벤치 아래에서 닭 한 마리가 깃털을 흩날리며 튀어나와 세 번 뛴 뒤 사라집니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/bus-stop/bus-stop.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/bus-stop/bus-stop.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createBusStop } from './bus-stop.js';

const asset = createBusStop({ position: [-10.2, 0, 6.4], rotationY: 0.38 });
scene.add(asset.root);

// 매 프레임 업데이트 및 연출/노을 점등
asset.update(dt, elapsed);
asset.playGag();
asset.setSunset(true);
```
