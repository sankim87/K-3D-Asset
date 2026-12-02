# 꽃무늬 몸빼 (`mompe`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 기둥 1.6 m · 바지 약 1.3 m
- **삼각형 / 예산**: `12,428 / 14,000 △`
- **윤곽 겹침률 (IoU)**: 2026-12-02 형태 수정 후 재측정 전입니다 · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/mompe/mompe.preview.html

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![꽃무늬 몸빼 레퍼런스](../../references/mompe.png) | ![꽃무늬 몸빼 3D 모델](../../renders/mompe-model.webp) | ![꽃무늬 몸빼 개그](../../renders/mompe-action.webp) | ![측면](../../renders/mompe-side.webp) ![후면](../../renders/mompe-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 채도를 높인 진분홍 바탕에 흰 꽃·노란 수술·초록 잎을 찍은 512px 날염·직조 노멀맵, 허리에서 밑위(약 0.55 m)까지 한 몸판으로 이어지다 가랑이에서 두 다리로 갈라지는 28각 곡면, 발목 고무줄로 오므린 풍선형 다리통, 겉감이 위로 접혀 안쪽으로 내려오는 허리 고무줄 접단과 그 아래 박음선, 빨래집게 자리만 집히고 나머지는 벌어진 허리 입구, 밧줄 3겹 감김과 돌·풀잎, 들릴 때 보이는 허리·발목 안감과 물림 홈·스프링이 있는 입체 빨래집게를 구현했습니다.
- **상호작용 (`playGag`)**: 큰바람이 불면 두 다리가 치솟고 왼쪽 빨래집게가 회전하며 튀어 오릅니다.
- **주요 파츠 (`api.parts`)**: `postL, postR, line, pants (waist, legL0..5, legR0..5), pinL, pinR`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [mompe.js](mompe.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createMompe } from './sets/country-yard/props/mompe/mompe.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createMompe();
scene.add(prop.root);

// 애니메이션 루프에서 매 프레임 호출 (초 단위 dt)
function animate(dt) {
  prop.update(dt);
}

// 개그 동작 1회 실행
await prop.playGag();

// 더 이상 사용하지 않을 때 GPU 리소스 정리
prop.dispose();
```

단독 뷰어 페이지는 [mompe.preview.html](mompe.preview.html)에서 바로 확인할 수 있습니다.
