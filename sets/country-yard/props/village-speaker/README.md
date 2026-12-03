# 마을 방송 확성기 (`village-speaker`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 전봇대 2.2 m · 가로대 1.55 m
- **삼각형 / 예산**: `7,032 / 16,000 △`
- **이전 모델 윤곽 겹침률 (IoU)**: `65.1%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/village-speaker/village-speaker.preview.html

두 나팔을 개별 브래킷에 올렸어요. 큰 나팔은 앞쪽으로 더 돌아오고, 작은 나팔은 옆을 향해요. 전선은 각 후면 단자부터 가로목과 애자를 거쳐 내려와요. [검수 이슈](https://github.com/sankim87/K-3D-Asset/issues/15)

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![마을 방송 확성기 레퍼런스](../../references/village-speaker.png) | ![마을 방송 확성기 3D 모델](../../renders/village-speaker-model.webp) | ![마을 방송 확성기 개그](../../renders/village-speaker-action.webp) | ![측면](../../renders/village-speaker-side.webp) ![후면](../../renders/village-speaker-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 28각 매끈한 아연 나팔, 도자기 애자, 마을방송 에나멜 표지판과 함께 전선 끝이 글랜드에 정확히 꽂혀 표지판 간섭 없이 전봇대 우측면 U-클램프를 통과하도록 배선하고 기울기 지면 침하를 보정했습니다.
- **상호작용 (`playGag`)**: 전봇대가 흔들리며 두 아연 나팔이 부풀고 각자 세 개의 노란 음파 고리를 발사합니다.
- **주요 파츠 (`api.parts`)**: `pole, crossarm, sign, hornA, hornB, cables`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [village-speaker.js](village-speaker.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createVillageSpeaker } from './sets/country-yard/props/village-speaker/village-speaker.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createVillageSpeaker();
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

단독 뷰어 페이지는 [village-speaker.preview.html](village-speaker.preview.html)에서 바로 확인할 수 있습니다.
