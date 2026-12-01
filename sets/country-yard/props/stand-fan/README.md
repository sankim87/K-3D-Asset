# 스탠드 선풍기 (`stand-fan`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 높이 약 1.2 m · 망 지름 0.62 m
- **삼각형 / 예산**: `14,020 / 20,000 △`
- **윤곽 겹침률 (IoU)**: `72.1%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/stand-fan/stand-fan.preview.html

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![스탠드 선풍기 레퍼런스](../../references/stand-fan.png) | ![스탠드 선풍기 3D 모델](../../renders/stand-fan-model.webp) | ![스탠드 선풍기 개그](../../renders/stand-fan-action.webp) | ![측면](../../renders/stand-fan-side.webp) ![후면](../../renders/stand-fan-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 민트 에나멜 돔 받침과 4건반 버튼, 브러시드 스틸 상단 기둥이 아이보리 넥 소켓과 U자형 틸트 요크에 빈틈없이 결합된 동축 헤드 구조, 반투명 3엽 날개와 20살 철망, 밑면 주철 무게추를 구현했습니다.
- **상호작용 (`playGag`)**: 터보 버튼이 눌리며 날개가 가속 회전하고 고개를 끄덕이며 받침이 두 번 점프합니다.
- **주요 파츠 (`api.parts`)**: `base, keys, pole, head, tilt, motor, blades, guard`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [stand-fan.js](stand-fan.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createStandFan } from './sets/country-yard/props/stand-fan/stand-fan.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createStandFan();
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

단독 뷰어 페이지는 [stand-fan.preview.html](stand-fan.preview.html)에서 바로 확인할 수 있습니다.
