# 짐자전거 (`cargo-bike`)

- **세트**: [시골 마당 (Country Yard)](../../README.md) · 2차 추가 소품
- **규격**: 길이 약 1.85 m (+X 앞바퀴 방향) · 핸들 높이 약 1.10 m · 핸들 폭 약 0.62 m (28인치 바퀴 지름 0.71 m)
- **삼각형 / 예산**: `5,684 / 9,000 △` (`checkGround` 최소 y `0.001 m` 검증 완료)
- **강조색**: 진갈색 버건디 안장·체인 커버 띠 `#6B2E2C`
- **의존성**: `three`, `../workshop.js`, `../surfaces.js`
- **3D 미리보기**: [cargo-bike.preview.html](cargo-bike.preview.html)

## 레퍼런스 및 3D 렌더

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![짐자전거 레퍼런스](../../references/cargo-bike.png) | ![짐자전거 3D 모델](../../renders/cargo-bike-model.webp) | ![짐자전거 개그](../../renders/cargo-bike-action.webp) | ![측면](../../renders/cargo-bike-side.webp) ![후면](../../renders/cargo-bike-back.webp) |

## 제작 디테일

1. 굵은 이중 상단 파이프를 갖춘 검정 다이아몬드 프레임(`enamel` `#2D2B29`, `age 0.60`, `flatShading: true`)에 윗관·이음새 페인트 벗겨짐과 흙받이 하단 흙때를 입혔습니다.
2. 지름 `0.71 m`(28인치) 두툼한 타이어(`#272522`, 튜브 반지름 `0.022 m`, 20×8 분할)와 은색 크롬 림·허브·18 스포크(`#7D7A73`, `metalness 0.70`)로 앞·뒷바퀴(`wheelF`, `wheelR`)를 구성했습니다.
3. 정지 상태에서는 뒷바퀴 축 아래 경첩 기준의 양발 U자 받침대(`stand`)가 내려와 있어 뒷바퀴가 바닥에서 `0.02 m` 떠 있습니다.
4. 뒤 평판 철제 5단 짐받이(`rack`, `#34312D`, `iron`, `age 0.65`, 뒤 돌출 `0.23 m <= 0.25 m`) 위에 2줄 보강 리브·열린 아치형 손잡이·큰 붉은 "막걸리" 글자가 들어간 흰 말통 2개를 서로 반대 방향으로 살짝 비틀어(`±0.06 rad`) 실었습니다.
5. 은빛 크롬 핸들(`#8E8A82`, `metalness 0.70`)과 검정 고무 그립(`0.12 m`), 크롬 벨(`bell`, `0.00~0.35초` 음파 고리 2개)을 구성하고 짙은 버건디 가죽 안장(`#6B2E2C`, `fade 0.20`, `age 0.45`)과 얇은 체인 커버 띠로 포인트를 주었습니다.
6. 두 바퀴 접지선 중앙 바닥(`y = 0`)에 `bike` 피벗을 두고 기울기 시 타이어 단면 높이 보정을 적용해 전 구간에서 바닥을 뚫지 않습니다.

## 동작

- **대기 동작**: 기본 정지 상태를 유지하며 `5.2초` 간격으로 핸들이 `0.02 rad` 작게 까딱합니다(`idleWeight` 연동).
- **개그 타임라인 (`2.8초`)**:
  1. `0.00~0.35초`: 벨 레버가 두 번 튕기며 벨 돔이 `0.004 m` 떨리고 막걸리 말통이 `0.01 m` 들썩입니다.
  2. `0.35~0.55초`: 양발 받침대가 뒤로 `-1.4 rad` 접혀 올라가며 뒷바퀴가 `0.02 m` 내려앉고 `-3.5%` 스쿼시가 들어갑니다.
  3. `0.55~1.25초`: 자전거가 `+Z` 쪽으로 `0.38 rad` 기울고(`easeOutBack`) 핸들이 `0.5 rad` 꺾이며 바퀴 회전각에 맞춰 `+0.15 m` 구릅니다. `0.85초` 부근에서 기운 쪽 말통이 고무줄에 걸려 `0.06 m` 미끄러졌다 탄성 복귀합니다.
  4. `1.25~2.10초`: 반대쪽 `-0.12 rad` 반동 후 `spring`으로 두 번 출렁이며 핸들과 함께 똑바로 섭니다.
  5. `2.10~2.45초`: 받침대가 다시 내려와 착지 스쿼시(`-3.5%`)와 함께 뒷바퀴를 `0.02 m` 들어 올립니다.
  6. `2.45~2.62초`: 굴러간 `0.15 m`만큼 천천히 뒤로 돌아옵니다.
  7. `2.62~2.80초`: 완전한 정지 자세로 복귀합니다.

## 주요 파츠 (`api.parts`)

`bike, frame, rack, load, steer, bell, wheelF, wheelR, saddle, crank, stand`

## 사용법

```js
import * as THREE from 'three';
import { createCargoBike } from './sets/country-yard/props/cargo-bike/cargo-bike.js';

const prop = createCargoBike();
scene.add(prop.root);

function animate(dt) {
  prop.update(dt);
}

await prop.playGag();
prop.dispose();
```
