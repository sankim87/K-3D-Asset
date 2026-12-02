# 댓돌 검정 고무신

코와 뒤축을 올리고, 발등의 가로줄과 깊게 파인 신 안쪽을 한 쌍으로 빚었어요. 빈 고무신 두 짝이 한 발씩 엇갈려 폴짝 뛰어요.

[마당 전체](https://sankim87.github.io/K-3D-Asset/sets/country-yard/) · [개별 3D 미리보기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/gomusin/gomusin.preview.html) · [Three.js 모듈](gomusin.js)

| 제작 레퍼런스 | 모델 정면 | 동작 |
|---|---|---|
| ![댓돌 검정 고무신 제작 레퍼런스](../../references/gomusin.png) | ![정면](../../renders/gomusin-model.webp) | ![동작](../../renders/gomusin-action.webp) |

[측면 렌더](../../renders/gomusin-side.webp) · [후면 렌더](../../renders/gomusin-back.webp)

## 형태와 출처

민무늬 검정 고무신과 남성용 발등에 가로선이 생긴 과정을 참고했어요. 코 위 가느다란 세 줄과 낮은 옆선을 살렸어요. [국립민속박물관 한국민속대백과사전 고무신](https://folkency.nfm.go.kr/topic/detail/6861)

제작 레퍼런스는 자료를 참고해 생성한 이미지예요. 치수와 동작은 게임 마당에 쓰기 위해 설정했어요.

## 사용

- 한 짝 길이 약 0.25 m
- 삼각형 4,288 / 6,500개
- +Y가 위쪽이고 1단위는 1m예요. `reference`와 `metric` 비율을 지원해요.

```js
import { createGomusin } from './sets/country-yard/props/gomusin/gomusin.js';

const prop = createGomusin({ proportions: 'reference' });
scene.add(prop.root);
// 렌더 루프에서 매 프레임 초 단위로 호출해요.
prop.update(dt);
// 상호작용 이벤트에서 호출해요.
prop.playGag();
// 소품을 장면에서 제거할 때 호출해요.
prop.dispose();
```
