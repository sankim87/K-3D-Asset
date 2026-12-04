# 리어카 (`handcart`)

- **세트**: [시골 마당 (Country Yard)](../../README.md) · 추가 소품
- **규격**: 길이 약 2.1 m · 너비 약 1.0 m · 높이 약 0.75 m (짐칸 1.2 × 0.85 m, 바퀴 지름 0.55 m)
- **삼각형 / 예산**: `5,916 / 9,000 △` (`checkGround` 최소 y `0.000 m` 검증 완료)
- **강조색**: 바랜 회청색 철제 프레임 `#5F7480`
- **의존성**: `three`, `../workshop.js`, `../surfaces.js`
- **3D 미리보기**: [handcart.preview.html](handcart.preview.html)

끝까지 이어진 가로대를 없애 끝이 분리된 두 손잡이를 만들었어요. 옆 난간 위로 두 포대의 묶음이 보이고, 추가 자루는 짐칸의 빈 곳에 떨어져요. [검수 이슈](https://github.com/sankim87/K-3D-Asset/issues/15)

## 레퍼런스 및 3D 렌더

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![리어카 레퍼런스](../../references/handcart.png) | ![리어카 3D 모델](../../renders/handcart-model.webp) | ![리어카 개그](../../renders/handcart-action.webp) | ![측면](../../renders/handcart-side.webp) ![후면](../../renders/handcart-back.webp) |

## 제작 디테일

1. `0.01 m` 틈새와 ±6% 목재 색조 변화를 둔 5장의 바닥 판재와 앞쪽이 트인 3면 나무 옆판(`timber`, `age 0.55`)으로 짐칸을 구성했습니다.
2. 바퀴 축 중심에 회전 피벗 그룹(`cart`)을 두어 정지 자세에서 손잡이 끝이 바닥에 자연스럽게 닿아 앞으로 기울어집니다.
3. 손잡이 그립과 모서리의 페인트 벗겨짐·녹 흔적을 담은 회청색 철제 각파이프 프레임(`#5F7480`, `enamel`, `age 0.60`)을 입혔습니다.
4. 흙때가 묻은 매끈한 고무 타이어(`rubber`), 철제 림·허브와 12개 `rod` 스포크로 2개의 바퀴(`wheelL`, `wheelR`)를 제작했습니다.
5. 위쪽을 묶어 세운 마대 쌀자루 2포대와 접은 빈 마대 1장(`load`), 개그 시 떨어지는 추가 자루(`extraSack`)를 실었습니다.
6. 정점 지지점 계산(`lowestLocalY`)으로 앞으로 기댈 때와 뒤로 젖혀질 때 모두 바닥을 뚫지 않습니다.

## 동작

- **대기 동작**: 없음 (완전 정지).
- **개그 타임라인 (`2.8초`)**:
  1. `0.00~0.40초`: 추가 쌀자루(`extraSack`)가 위에서 떨어져 `y -10%` 스쿼시로 착지합니다.
  2. `0.40~0.55초`: 예비 동작으로 짐칸이 앞으로 살짝 눌립니다.
  3. `0.55~1.20초`: 무게중심이 뒤로 넘어가며 손잡이가 약 `1.05 m` 높이까지 솟고 짐칸 뒤가 `1.05초`에 바닥에 닿으며 먼지 구름 4개가 퍼지고 자루들이 튑니다.
  4. `1.20~2.10초`: 손잡이가 `spring` 탄성으로 두세 번 까딱거립니다.
  5. `2.10~2.66초`: 세 번째 자루가 사라지고 짐칸이 원래 기울기로 돌아와 작은 스쿼시와 함께 착지합니다.
  6. `2.66~2.80초`: 완전한 정지 자세로 복귀합니다.

## 주요 파츠 (`api.parts`)

`cart, bed, frame, stand, load, extraSack, wheelL, wheelR, dust`

## 사용법

```js
import * as THREE from 'three';
import { createHandcart } from './sets/country-yard/props/handcart/handcart.js';

const prop = createHandcart();
scene.add(prop.root);

function animate(dt) {
  prop.update(dt);
}

await prop.playGag();
prop.dispose();
```
