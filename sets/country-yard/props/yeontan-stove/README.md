# 연탄 화덕 (`yeontan-stove`)

- **세트**: [시골 마당 (Country Yard)](../../README.md) · 추가 소품
- **규격**: 가로 약 0.95 m · 깊이 약 0.55 m · 화덕 높이 0.38 m (주전자 포함 0.62 m)
- **삼각형 / 예산**: `4,496 / 8,000 △` (`checkGround` 최소 y `0.000 m` 검증 완료)
- **강조색**: 바랜 주황 불빛 `#E0793A` (연탄 불씨)
- **의존성**: `three`, `../workshop.js`, `../surfaces.js`
- **3D 미리보기**: [yeontan-stove.preview.html](yeontan-stove.preview.html)

## 레퍼런스 및 3D 렌더

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![연탄 화덕 레퍼런스](../../references/yeontan-stove.png) | ![연탄 화덕 3D 모델](../../renders/yeontan-stove-model.webp) | ![연탄 화덕 개그](../../renders/yeontan-stove-action.webp) | ![측면](../../renders/yeontan-stove-side.webp) ![후면](../../renders/yeontan-stove-back.webp) |

## 제작 디테일

1. 16각 함석 원통 화덕(`zinc`, `age 0.65`)에 세로 이음매와 하단 10 cm 그을음 그라데이션, 정점 찌그러짐 자국 2곳을 적용했습니다.
2. 화덕 안쪽에는 내화 시멘트 라이닝(`concrete`)과 상단 무쇠 받침(`grate`), 하단 슬라이딩 공기구 문을 구성했습니다.
3. 22구멍 연탄(중앙 1 + 안쪽 7 + 바깥 14)은 512px 캔버스 텍스처로 표현하고 불씨(`ember`)에 바랜 주황 발광을 넣었습니다.
4. 화덕 위 양은 주전자(`kettle`)는 바닥 그을음과 뒤쪽 경첩 회전축을 가진 뚜껑(`kettleLid`), 베이클라이트 손잡이를 갖추었습니다.
5. 오른쪽에는 새 연탄 7장 더미(`stack`)를 약 ±0.12 rad 비틀어 쌓고, 왼쪽 앞에는 모서리가 깨진 다 탄 연탄재(`ash`) 2장을 배치했습니다.
6. 화덕 옆에 기댄 무쇠 연탄집게(`tongs`)와 개그 시 굴러가는 별도 연탄재(`rollAsh`)를 분리해 부품 펼치기와 연출이 자연스럽습니다.

## 동작

- **대기 동작**: 연탄 불씨(`ember`)가 `0.45~0.70` 강도로 일렁이고, 주전자 주둥이에서 김 4줄기가 `0.4 m` 높이로 피어오릅니다.
- **개그 타임라인 (`2.6초`)**:
  1. `0.00~0.30초`: 주전자가 `0.004 m` 진동하고 뚜껑이 두 번 달깍거립니다.
  2. `0.30~0.95초`: 뚜껑이 `0.6 rad` 튀어 오르며 김 입자 8개가 `0.7 m`까지 분출되고, `0.40초` 부근에서 화덕이 `-4%` 스쿼시되며 불씨가 밝아집니다.
  3. `0.55~1.80초`: 앞쪽 연탄재(`rollAsh`)가 넘어지며 `+X` 방향으로 `0.45 m` 구르고 착지 순간 회색 가루 입자 5개가 튑니다.
  4. `0.95~1.80초`: 주전자 뚜껑이 탄성 바운스로 닫힙니다.
  5. `1.80~2.47초`: 굴러간 연탄재가 사라졌다 제자리에서 복원되고 김·가루 입자가 모두 사라집니다.
  6. `2.47~2.60초`: 완전한 정지 자세로 복귀합니다.

## 주요 파츠 (`api.parts`)

`stove, grate, ember, kettle, kettleLid, stack, ash, tongs, steam, rollAsh`

## 사용법

```js
import * as THREE from 'three';
import { createYeontanStove } from './sets/country-yard/props/yeontan-stove/yeontan-stove.js';

const prop = createYeontanStove();
scene.add(prop.root);

function animate(dt) {
  prop.update(dt);
}

await prop.playGag();
prop.dispose();
```
