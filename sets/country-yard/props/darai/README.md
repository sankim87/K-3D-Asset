# 빨간 고무 다라이 (`darai`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 지름 0.80 m · 깊이 0.30 m
- **삼각형 / 예산**: `4,624 / 12,000 △`
- **윤곽 겹침률 (IoU)**: `89.2%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/darai/darai.preview.html

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![빨간 고무 다라이 레퍼런스](../../references/darai.png) | ![빨간 고무 다라이 3D 모델](../../renders/darai-model.webp) | ![빨간 고무 다라이 개그](../../renders/darai-action.webp) | ![측면](../../renders/darai-side.webp) ![후면](../../renders/darai-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 48각 빨간 고무 몸체, 내벽 수위선(~65% 높이)의 옅은 물때·스크래치 1024px 텍스처와 뒤집어질 때 드러나는 밑바닥 2단 동심원 바닥 링·8개 방사형 보강 리브·사출 게이트를 구현했습니다.
- **상호작용 (`playGag`)**: 모서리로 일어서 3회전한 뒤 3겹 먼지 구름을 일으키며 바닥에 주저앉습니다.
- **주요 파츠 (`api.parts`)**: `basin, rim, dustPuffs`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [darai.js](darai.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createDarai } from './sets/country-yard/props/darai/darai.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createDarai();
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

단독 뷰어 페이지는 [darai.preview.html](darai.preview.html)에서 바로 확인할 수 있습니다.
