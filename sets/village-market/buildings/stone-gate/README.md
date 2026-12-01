# 돌담과 철대문 (`stone-gate`)

> 기와를 얹은 돌담, 낡은 우체통과 대문 등, 담장 너머로 뻗은 감나무 가지를 배치한 시골 집 대문 세트입니다.

| 기본 모델 (Daylight) | 연출 동작 (Action · `playGag()`) |
| :---: | :---: |
| ![stone-gate model](../../renders/stone-gate-model.webp) | ![stone-gate action](../../renders/stone-gate-action.webp) |

## 사양

| 항목 | 값 |
| --- | --- |
| 세트 / 구역 | Set 02 · 시골 동네·읍내 시장 (`시골 마당`) |
| 규격 (W × H × D) | `5.6 × 2.35 × 0.85 m` |
| 삼각형 수 / 예산 | `4,398 / 5,000 △` |
| 접지 | `y = 0` 자동 접지 (`checkGround` 검증 완료) |
| 팩토리 함수 | `createStoneGate(options?)` |
| 주요 파트 (`api.parts`) | `wallL`, `wallR`, `pillarL`, `pillarR`, `gateL`, `gateR`, `persimmonBranch` |
| 노을 점등 | 대문 기둥등 온기 점등 (`setSunset(true)`) |

## 연출 동작 (`playGag()`)

양쪽 초록 철대문이 경첩을 축으로 활짝 열렸다가 퉁겨 닫히며 우체통 뚜껑이 세 번 덜컹거립니다.

## 라이브 미리보기 & 독립 실행

- **GitHub Pages 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/stone-gate/stone-gate.preview.html
- 로컬 오프라인(`file://`)에서도 `buildings/stone-gate/stone-gate.preview.html`을 직접 열어 확인할 수 있습니다.

```js
import { createStoneGate } from './stone-gate.js';

const asset = createStoneGate({ position: [0, 0, 0], rotationY: 0.12 });
scene.add(asset.root);

// 매 프레임 업데이트 및 개그/노을 연출
asset.update(dt, elapsed);
asset.playGag();
asset.setSunset(true);
```
