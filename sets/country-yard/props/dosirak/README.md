# 난롯가 양은 도시락

모서리를 둥글린 노란 금속 통, 말아 접은 테두리, 눌러 찍은 뚜껑과 김치 칸을 만들었어요. 덮개가 옆으로 들리고 흰밥 위 달걀프라이가 한 번 들썩여요.

[마당 전체](https://sankim87.github.io/K-3D-Asset/sets/country-yard/) · [개별 3D 미리보기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/dosirak/dosirak.preview.html) · [Three.js 모듈](dosirak.js)

| 제작 레퍼런스 | 모델 정면 | 동작 |
|---|---|---|
| ![난롯가 양은 도시락 제작 레퍼런스](../../references/dosirak.png) | ![정면](../../renders/dosirak-model.webp) | ![동작](../../renders/dosirak-action.webp) |

[측면 렌더](../../renders/dosirak-side.webp) · [후면 렌더](../../renders/dosirak-back.webp)

## 형태와 출처

교실 난로 위에 노란 사각 도시락을 쌓아 데웠다는 회고를 바탕으로 했어요. 밥·김치·달걀 구성과 비스듬히 벗긴 뚜껑은 이번 연출이에요. [한국교육신문 추억의 양은 도시락](https://www.hangyo.com/news/article.html?no=60035)

제작 레퍼런스는 자료를 참고해 생성한 이미지예요. 치수와 동작은 게임 마당에 쓰기 위해 설정했어요.

## 사용

- 몸통 너비 약 0.19 m
- 삼각형 5,088 / 8,000개
- +Y가 위쪽이고 1단위는 1m예요. `reference`와 `metric` 비율을 지원해요.

```js
import { createDosirak } from './sets/country-yard/props/dosirak/dosirak.js';

const prop = createDosirak({ proportions: 'reference' });
scene.add(prop.root);
// 렌더 루프에서 매 프레임 초 단위로 호출해요.
prop.update(dt);
// 상호작용 이벤트에서 호출해요.
prop.playGag();
// 소품을 장면에서 제거할 때 호출해요.
prop.dispose();
```
