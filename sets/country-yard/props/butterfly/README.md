# 코스모스 위 나비

분홍 코스모스 한 송이에 앉은 나비예요. 호랑나비(기본), 배추흰나비, 노랑나비 세 종을 `variant`로 고를 수 있어요. 날개 네 장에 종마다 다른 무늬를 그렸고, 호랑나비 뒷날개에는 꼬리와 파란 점, 주황 눈알 무늬를 넣었어요. 몸에는 보송한 가슴, 옆줄 있는 배, 곤봉 더듬이, 말린 대롱 입, 다리 세 쌍을 달았어요. 개그를 누르면 팔랑팔랑 떠올라 꽃 둘레를 한 바퀴 돌고 다시 앉아요.

[마당 전체](https://sankim87.github.io/K-3D-Asset/sets/country-yard/) · [개별 3D 미리보기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/butterfly/butterfly.preview.html) · [Three.js 모듈](butterfly.js)

| 모델 정면 | 측면 | 동작 |
|---|---|---|
| ![정면](../../renders/butterfly-model.webp) | ![측면](../../renders/butterfly-side.webp) | ![동작](../../renders/butterfly-action.webp) |

[후면 렌더](../../renders/butterfly-back.webp)

## 형태와 출처

호랑나비의 노란 바탕과 검은 띠, 뒷날개 꼬리를 따랐어요. 배추흰나비는 흰 바탕에 검은 앞날개 끝과 점 두 개, 노랑나비는 노란 바탕에 검은 바깥 테를 그렸어요. [한국민족문화대백과사전 호랑나비](https://encykorea.aks.ac.kr/Article/E0075035) · [Papilio xuthus (Wikipedia)](https://en.wikipedia.org/wiki/Papilio_xuthus)

별도 제작 레퍼런스 그림은 없어요. 갤러리 레퍼런스 칸에는 모델 정면 렌더를 보여 줘요. 치수와 동작은 게임 마당에 쓰기 위해 설정했어요.

## 사용

- 호랑나비 날개 편 너비 약 0.08 m, 배추흰나비·노랑나비 약 0.05 m, 코스모스 0.18 m
- 삼각형 약 2,700 / 4,000개
- +Y가 위쪽이고 1단위는 1m예요. 머리가 +Z 쪽이에요.
- `variant: 'swallowtail' | 'white' | 'yellow'`로 종을 골라요. `perch: false`를 주면 꽃 없이 나비만 만들어요. 날개 경첩은 `parts.wingFL`·`wingFR`·`wingHL`·`wingHR`이고 Z축으로 돌리면 접혔다 펴져요.

```js
import { createButterfly } from './sets/country-yard/props/butterfly/butterfly.js';

const prop = createButterfly({ variant: 'white' });
scene.add(prop.root);
// 렌더 루프에서 매 프레임 초 단위로 호출해요.
prop.update(dt);
// 상호작용 이벤트에서 호출해요.
prop.playGag();
// 소품을 장면에서 제거할 때 호출해요.
prop.dispose();
```
