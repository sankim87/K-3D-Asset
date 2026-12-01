# 꽃무늬 보온밥솥 (`rice-cooker`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 지름 약 0.32 m · 손잡이 포함 약 0.37 m
- **삼각형 / 예산**: `6,304 / 16,000 △`
- **윤곽 겹침률 (IoU)**: `83.7%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/rice-cooker/rice-cooker.preview.html

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![꽃무늬 보온밥솥 레퍼런스](../../references/rice-cooker.png) | ![꽃무늬 보온밥솥 3D 모델](../../renders/rice-cooker-model.webp) | ![꽃무늬 보온밥솥 개그](../../renders/rice-cooker-action.webp) | ![측면](../../renders/rice-cooker-side.webp) ![후면](../../renders/rice-cooker-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 복고풍 주황 꽃무늬 띠(스위치 상단 회피 정렬), 볼록 돔 뚜껑, 나무 그립 손잡이, 개방 시 보이는 눈금 내솥 속 윤기 나는 고봉 흰쌀밥과 스테인리스 속뚜껑·고무 패킹·경첩을 구현했습니다.
- **상호작용 (`playGag`)**: 압력이 차오르며 뚜껑이 들썩이다가 손잡이가 뒤로 젖혀지고 하얀 김이 치솟습니다.
- **주요 파츠 (`api.parts`)**: `body, riceMound, flowerBand, lid, handle, vent, button, lamp, steam`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [rice-cooker.js](rice-cooker.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createRiceCooker } from './sets/country-yard/props/rice-cooker/rice-cooker.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createRiceCooker();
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

단독 뷰어 페이지는 [rice-cooker.preview.html](rice-cooker.preview.html)에서 바로 확인할 수 있습니다.
