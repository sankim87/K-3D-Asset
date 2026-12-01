# 브라운관 TV (`crt-tv`)

- **세트**: [시골 마당 (Country Yard)](../../README.md)
- **규격**: 너비 0.70 m · 안테나 포함 약 1.04 m
- **삼각형 / 예산**: `4,056 / 18,000 △`
- **윤곽 겹침률 (IoU)**: `80.9%` · **지면 침하**: 없음 (`minY >= 0m`)
- **라이브 3D 미리보기**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/crt-tv/crt-tv.preview.html

## 레퍼런스 및 3D 렌더 비교

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![브라운관 TV 레퍼런스](../../references/crt-tv.png) | ![브라운관 TV 3D 모델](../../renders/crt-tv-model.webp) | ![브라운관 TV 개그](../../renders/crt-tv-action.webp) | ![측면](../../renders/crt-tv-side.webp) ![후면](../../renders/crt-tv-back.webp) |

## 제작 디테일 및 상호작용

- **조형·재질**: 매끈한 새틴 월넛 합판 캐비닛, 고광택 청록 브라운관 유리, 3단 안테나와 함께 부품 펼치기 시 드러나는 내부 CRT 깔때기·구리 편향 요크·녹색 PCB 기판·스피커 드라이버를 구성했습니다.
- **상호작용 (`playGag`)**: 캐비닛이 덜컹거리고 토끼귀 안테나가 흔들리며 청록 노이즈 화면이 컬러 테스트바로 바뀝니다.
- **주요 파츠 (`api.parts`)**: `cabinet, internals, screen, dialA, dialB, buttons, antennaL, antennaR`

## 개별 에셋 사용법

이 소품만 따로 프로젝트에 가져다 쓰려면 [crt-tv.js](crt-tv.js)와 같은 `props/` 폴더의 공통 헬퍼([workshop.js](../workshop.js), [surfaces.js](../surfaces.js))를 함께 복사한 뒤 Three.js와 연결하세요.

```js
import * as THREE from 'three';
import { createCrtTv } from './sets/country-yard/props/crt-tv/crt-tv.js';

// 기본값: 레퍼런스 비율 / 게임용 실측 미터 비율은 { proportions: 'metric' }
const prop = createCrtTv();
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

단독 뷰어 페이지는 [crt-tv.preview.html](crt-tv.preview.html)에서 바로 확인할 수 있습니다.
