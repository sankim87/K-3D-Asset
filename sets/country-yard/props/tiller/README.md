# 경운기 (`tiller`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 참조형 길이 약 2.3 m
- **삼각형 / 예산**: `16,540 / 24,000 △`
- **이전 모델 윤곽 겹침률 (IoU)**: `65.2%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/tiller/tiller.preview.html

곡면 연료통과 라디에이터 어깨의 단차를 잡고, 타이어에 더 깊은 V자 러그를 만들었어요. 좌우 타이어는 차축에 정렬돼요. [검수 이슈](https://github.com/sankim87/K-3D-Asset/issues/15)

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![경운기 레퍼런스](../../references/tiller.png) | ![경운기 3D 모델](../../renders/tiller-model.webp) | ![경운기 개그](../../renders/tiller-action.webp) | ![측면](../../renders/tiller-side.webp) ![후면](../../renders/tiller-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 일체형 진흙 쉐브론 농업용 타이어, 6스포크 주철 플라이휠, 이중 V벨트, 속빈 배기관과 힌지 레인캡, 라디에이터 내부 코어 및 클러치·에어필터 브래킷을 구현했습니다.
- **상호작용 (`playGag`)**: 시동을 걸면 엔진·핸들바가 진동하고 배기관에서 다섯 번의 링 매연 뒤에 큰 연기 구름이 터집니다.
- **주요 파츠 (`api.parts`)**: `chassis, engine, radiator, flywheel, belt, exhaust, exhaustCap, handlebars, wheelL, wheelR`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [tiller.js](tiller.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createTiller } from './sets/country-yard/props/tiller/tiller.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createTiller();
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

단독 뷰어 페이지는 [tiller.preview.html](tiller.preview.html)에서 바로 확인할 수 있습니다.
