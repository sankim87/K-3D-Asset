# 뻥튀기 기계 (`popper`)

- **세트**: [시골 마당 (Country Yard)](../../README.md) · 추가 소품
- **규격**: 가로 약 1.6 m · 높이 약 0.95 m · 깊이 약 0.7 m
- **삼각형 / 예산**: `7,832 / 10,000 △` (`checkGround` 최소 y `0.000 m` 검증 완료)
- **강조색**: 바랜 주황 가스통 `#C9663B`
- **의존성**: `three`, `../workshop.js`, `../surfaces.js`
- **3D 미리보기**: [popper.preview.html](popper.preview.html)

압력통의 방사 방향 크기를 키우고 받침을 낮췄어요. 경첩은 같은 비율로 이동해 뚜껑이 통에 맞물리고, 짧은 철망통 안의 곡면을 튀밥 충돌 계산에도 반영했어요. [검수 이슈](https://github.com/sankim87/K-3D-Asset/issues/15)

## 레퍼런스 및 3D 렌더

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![뻥튀기 기계 레퍼런스](../../references/popper.png) | ![뻥튀기 기계 3D 모델](../../renders/popper-model.webp) | ![뻥튀기 기계 개그](../../renders/popper-action.webp) | ![측면](../../renders/popper-side.webp) ![후면](../../renders/popper-back.webp) |

## 제작 디테일

1. 화구 열기에 그을린 18각 무쇠 압력통(`iron`, `age 0.7`)에 철제 보강 띠 2줄과 녹슨 볼트 8개, 하단 경첩을 축으로 열리는 돔 뚜껑(`drumLid`)을 구성했습니다.
2. 네 다리 흙때가 묻은 철제 받침대(`stand`)와 Y자 베어링 브래킷, 뒤쪽 L자 손잡이 크랭크(`crank`)를 장착했습니다.
3. 상단 브래킷 위 노란 테 압력계(`gauge`)와 붉은 바늘(`needle`), 하단 가스 화구와 반투명 파란 불꽃 3개(`burner`)를 배치했습니다.
4. 손잡이 링과 하단 테가 벗겨진 바랜 주황색 LPG 가스통(`tank`, `#C9663B`, `enamel`, `age 0.55`)과 고무 호스를 연결했습니다.
5. 앞쪽 철망 받침통(`cage`, 원형 보강 링과 절차적 격자 마스크)과 옆면의 흰 튀밥이 수북한 마대자루(`sack`)를 함께 구성했습니다.
6. 단일 36삼각형 낱알 지오메트리를 공유하는 튀밥 90알(`puffs`)에 `g = 9.8 m/s²`, 반발 계수 `0.28` 물리를 사전 시뮬레이션해 프레임과 무관하게 결정적으로 동작합니다.

## 동작

- **대기 동작**: 가열 중인 압력통과 크랭크가 `0.25 Hz`로 회전하고, 파란 불꽃이 일렁이며 압력계 바늘이 미세하게 떨립니다.
- **개그 타임라인 (`2.9초`)**:
  1. `0.00~0.55초`: 압력계 바늘이 위험 구간까지 오르고 통이 점점 세게 떨리다 `-X` 방향으로 살짝 움찔합니다.
  2. `0.55초 ("뻥!")`: 뚜껑이 `1.9 rad` 열리며 흰 연기 5덩이와 튀밥 90알이 철망 통 쪽으로 폭발하고, 본체가 반동으로 `-X 0.08 m` 밀리며 가스통이 기우뚱합니다.
  3. `0.55~1.80초`: 튀밥이 중력과 바운스로 철망 바닥 및 지면에 튕깁니다.
  4. `0.70~1.60초`: 뚜껑이 `spring`으로 진동하고 바늘이 `0`으로 떨어져 두 번 튕기며 본체가 복귀합니다.
  5. `1.60~2.75초`: 연기가 흩어지고 튀밥이 서로 다른 시각에 작아져 사라진 뒤 뚜껑이 닫힙니다.
  6. `2.75~2.90초`: 완전한 정지 자세로 복귀합니다.

## 주요 파츠 (`api.parts`)

`stand, gauge, needle, drum, drumBody, drumLid, crank, burner, tank, cage, sack, puffs, smoke`

## 사용법

```js
import * as THREE from 'three';
import { createPopper } from './sets/country-yard/props/popper/popper.js';

const prop = createPopper();
scene.add(prop.root);

function animate(dt) {
  prop.update(dt);
}

await prop.playGag();
prop.dispose();
```
