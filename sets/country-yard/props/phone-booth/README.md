# 공중전화 부스 (`phone-booth`)

- **세트**: [시골 마당 (Country Yard)](../../README.md) · 2차 추가 소품
- **규격**: 가로 0.95 m · 높이 2.25 m · 깊이 0.95 m (시멘트 바닥판 0.98 × 0.06 × 0.98 m, 정면 문 폭 0.70 m)
- **삼각형 / 예산**: `3,520 / 6,000 △` (`checkGround` 최소 y `0.000 m` 검증 완료)
- **강조색**: 진청 오버행 지붕판 `#2B3F66` · 쿨 실버 알루미늄 `#9AA3A6`
- **의존성**: `three`, `../workshop.js`, `../surfaces.js`
- **3D 미리보기**: [phone-booth.preview.html](phone-booth.preview.html)

## 레퍼런스 및 3D 렌더

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![공중전화 부스 레퍼런스](../../references/phone-booth.png) | ![공중전화 부스 3D 모델](../../renders/phone-booth-model.webp) | ![공중전화 부스 개그](../../renders/phone-booth-action.webp) | ![측면](../../renders/phone-booth-side.webp) ![후면](../../renders/phone-booth-back.webp) |

## 제작 디테일

1. 모서리를 깎은 시멘트 바닥판(`concrete`, `age 0.5`) 위에 차가운 은회색 아연도금 알루미늄 기둥(`#9AA3A6`, `zinc`, `metalness 0.60`, `age 0.55`, `flatShading: true`)과 하단 15 cm 녹물·흙때 텍스처를 입혔습니다.
2. 진청 에나멜 오버행 지붕판(`#2B3F66`, `fade 0.15`, 돌출 `0.16 m`)에 상표 없이 흰 수화기 픽토그램과 "공중전화" 글자만 정면에 캔버스로 그렸습니다.
3. 3면 통유리(`glassL`, `glassR`, `glassBack`, `opacity 0.20`, `depthWrite: false`)는 하단 불투명 패널 없이 바닥부터 천장까지 이어지고 대각선 반사 빗살과 낡은 벽보 자국을 담았습니다.
4. 앞쪽 여닫이문(`door`)은 왼쪽 경첩 축을 원점으로 배치해 개그 시 바깥쪽(`+Z`)으로 자연스럽게 열립니다.
5. 뒷면 중앙 알루미늄 장착 기둥 위에 1.15배 키운 상아색 다이얼 공중전화(`phone`), 검정 수화기(`handset`), 11단 링 묶음 전화줄(`cord`), 반원형 D자 선반과 전화번호부(`shelf`)를 배치했습니다.
6. 천장 형광등 막대 재질은 Set 02 노을 점등 규약(`root.userData.nightLights`)에 등록하고, `0.00~0.40초` 예고 구간에 전화기 앞 음파 고리 2개(최대 지름 `0.25 m`)를 추가했습니다.

## 동작

- **대기 동작**: 기본 정지 상태를 유지하며 `4.6초` 간격으로 수화기가 `0.02 rad` 작게 달깍거립니다(`idleWeight` 연동).
- **개그 타임라인 (`2.6초`)**:
  1. `0.00~0.40초`: 수화기가 두 번 달깍거리고 전화기 몸통이 `0.004 m`로 진동합니다.
  2. `0.40~0.85초`: 수화기가 튀어 올라 앞쪽으로 `0.35 m` 나오고(`easeOutBack`), 꼬인 전화줄이 `2.5배`로 늘어납니다.
  3. `0.45초`: 여닫이문이 바깥쪽으로 `0.6 rad` 벌컥 열립니다(`easeOutBack`).
  4. `0.50~1.00초`: 반환구에서 동전 8개가 `0.04초` 간격으로 튀어나와 바닥 바운스(`0.3`) 후 2개가 문 밖으로 굴러 나가며, 형광등 덮개가 3회 깜빡입니다.
  5. `0.85~1.90초`: 수화기·전화줄과 문이 `spring` 반동으로 흔들리며 제자리로 돌아갑니다.
  6. `1.65~2.45초`: 동전들이 서로 다른 시각에 작아지며 사라집니다.
  7. `2.45~2.60초`: 완전한 정지 자세로 복귀합니다.

## 주요 파츠 (`api.parts`)

`base, frame, roof, lamp, glassL, glassR, glassBack, door, phone, handset, cord, shelf, coins`

## 사용법

```js
import * as THREE from 'three';
import { createPhoneBooth } from './sets/country-yard/props/phone-booth/phone-booth.js';

const prop = createPhoneBooth();
scene.add(prop.root);

// 노을 모드 점등 연동 (선택)
for (const light of prop.root.userData.nightLights) {
  light.material.emissive.copy(light.duskColor);
  light.material.emissiveIntensity = light.duskIntensity;
}

function animate(dt) {
  prop.update(dt);
}

await prop.playGag();
prop.dispose();
```
