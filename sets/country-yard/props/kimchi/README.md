# 포기김치 (`kimchi`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 길이 약 0.35 m
- **삼각형 / 예산**: `22,984 / 28,000 △`
- **이전 모델 윤곽 겹침률 (IoU)**: `88.9%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/kimchi/kimchi.preview.html

포기의 가운데와 겉잎의 부피를 키우고 끝을 불규칙하게 말았어요. 겉잎의 붉은 양념을 넓게 번지게 하고 속잎은 노란색으로 구분해요. [검수 이슈](https://github.com/sankim87/K-3D-Asset/issues/15)

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 | 속 레퍼런스 |
| :---: | :---: | :---: | :---: | :---: |
| ![포기김치 레퍼런스](../../references/kimchi.png) | ![포기김치 3D 모델](../../renders/kimchi-model.webp) | ![포기김치 개그](../../renders/kimchi-action.webp) | ![측면](../../renders/kimchi-side.webp) ![후면](../../renders/kimchi-back.webp) | ![속 레퍼런스](../../references/kimchi-inside.png) |

## 제작 디테일 및 상호작용

- **조형·재질**: 단면 레퍼런스(kimchi-inside.png)에 맞춰 4단 동심원 구조(속대·버터옐로우 속심 5엽·내피 7엽·중피 9엽·외피 10엽)와 초승달 양념 패드·무채·쪽파·마늘·참깨 소를 채우고, 하단 잎 지면 관통 방지(minY 0m)를 적용했습니다.
- **상호작용 (`playGag`)**: 밑동을 축으로 휘두르면 4단 배춧잎이 원심력·감쇠 탄성으로 순차 개방되고 고춧가루 방울이 포물선으로 튑니다.
- **주요 파츠 (`api.parts`)**: `core, innerCore, budLeaves, heartLeaves, midLeaves, leaves, seasoningBits`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [kimchi.js](kimchi.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createKimchi } from './sets/country-yard/props/kimchi/kimchi.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createKimchi();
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

단독 뷰어 페이지는 [kimchi.preview.html](kimchi.preview.html)에서 바로 확인할 수 있습니다.
