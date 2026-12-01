# 장독대 (`jangdok`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 참조형 큰 독 약 0.84 m
- **삼각형 / 예산**: `11,340 / 20,000 △`
- **윤곽 겹침률 (IoU)**: `85.5%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/jangdok/jangdok.preview.html

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![장독대 레퍼런스](../../references/jangdok.png) | ![장독대 3D 모델](../../renders/jangdok-model.webp) | ![장독대 개그](../../renders/jangdok-action.webp) | ![측면](../../renders/jangdok-side.webp) ![후면](../../renders/jangdok-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 2단 자연석 돌단 위 40각 유약 옹기 3기, 주름진 광목천과 전면 삼베끈 리본 매듭, 큰 독(간장·참숯·건고추)·중간 독(고추장)·작은 독(된장) 내부 표현을 구현했습니다.
- **상호작용 (`playGag`)**: 작은 독부터 뚜껑이 솟아 회전하고 큰 독부터 차례로 내려앉아 내부 장류가 드러납니다.
- **주요 파츠 (`api.parts`)**: `platform, jarL, lidL, cloth, jarM, lidM, jarS, lidS`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [jangdok.js](jangdok.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createJangdok } from './sets/country-yard/props/jangdok/jangdok.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createJangdok();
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

단독 뷰어 페이지는 [jangdok.preview.html](jangdok.preview.html)에서 바로 확인할 수 있습니다.
