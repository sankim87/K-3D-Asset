# 마을 평상과 작두펌프 (`village-pump`)

> 남색 무쇠 작두펌프, 물구유, 소반과 양은주전자가 놓인 나무 평상, 그늘 감나무를 한 세트로 묶은 마당 휴식 공간입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![village-pump model](../../renders/village-pump-model.webp) | ![village-pump action](../../renders/village-pump-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`시골 마당`) |
| 규격 (W × H × D) | `4.4 × 3.25 × 3.4 m` |
| 삼각형 수 / 예산 | `2,682 / 6,000 △` |
| 접지 | `y = 0` 접지 (`checkGround` 검증 완료) |
| 팩토리 함수 | `createVillagePump(options?)` |
| 주요 파트 (`api.parts`) | `apron`, `pumpBody`, `pumpHandle`, `pyeongsang`, `trellisTree` |
| 노을 점등 | 노을 환경광 조응 (`setSunset(true)`) |

## 연출 동작 (`playGag()`)

작두펌프 손잡이가 세 번 씩씩하게 움직이고 물줄기가 돌구유로 포물선을 그리며 쏟아집니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/village-pump/village-pump.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/village-pump/village-pump.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createVillagePump } from './village-pump.js';

const asset = createVillagePump({ position: [0, 0, 0], rotationY: -0.06 });
scene.add(asset.root);

// 매 프레임 업데이트 및 개그/노을 연출
asset.update(dt, elapsed);
asset.playGag();
asset.setSunset(true);
```
