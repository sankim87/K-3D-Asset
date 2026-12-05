# 갈대 끝 고추잠자리

마른 갈대 끝에 앉은 고추잠자리 수컷이에요. 맞닿은 붉은 겹눈, 검은 줄이 있는 가슴, 마디 아홉 개로 나뉜 붉은 배, 줄기를 움켜쥔 다리 세 쌍을 빚었어요. 날개 네 장은 밑동이 호박색이고, 세로맥·가로맥과 끝의 검붉은 연지를 그려 넣은 투명한 막이에요. 개그를 누르면 날개를 치켜들고 붕 날아올라 8자를 두 번 그린 뒤 같은 갈대 끝에 다시 앉아요.

[마당 전체](https://sankim87.github.io/K-3D-Asset/sets/country-yard/) · [개별 3D 미리보기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/dragonfly/dragonfly.preview.html) · [Three.js 모듈](dragonfly.js)

| 모델 정면 | 측면 | 동작 |
|---|---|---|
| ![정면](../../renders/dragonfly-model.webp) | ![측면](../../renders/dragonfly-side.webp) | ![동작](../../renders/dragonfly-action.webp) |

[후면 렌더](../../renders/dragonfly-back.webp)

## 형태와 출처

늦여름 마당에서 흔히 보는 붉은 잠자리 수컷의 생김새를 따랐어요. 겹눈이 머리 위에서 맞닿고, 배가 가늘고 길며, 날개가 투명한 잠자리 무리의 특징을 살렸어요. [한국민족문화대백과사전 고추잠자리](https://encykorea.aks.ac.kr/Article/E0075016)

별도 제작 레퍼런스 그림은 없어요. 갤러리 레퍼런스 칸에는 모델 정면 렌더를 보여 줘요. 치수와 동작은 게임 마당에 쓰기 위해 설정했어요.

## 사용

- 몸길이 약 0.044 m, 날개 편 너비 약 0.07 m, 갈대 줄기 0.17 m
- 삼각형 약 3,400 / 4,000개
- +Y가 위쪽이고 1단위는 1m예요. 머리가 +Z 쪽이에요.
- `perch: false`를 주면 갈대 없이 잠자리만 만들어요. 날개 경첩은 `parts.wingFL`·`wingFR`·`wingHL`·`wingHR`이고 Z축으로 돌리면 위아래로 쳐요.

```js
import { createDragonfly } from './sets/country-yard/props/dragonfly/dragonfly.js';

const prop = createDragonfly({ perch: true });
scene.add(prop.root);
// 렌더 루프에서 매 프레임 초 단위로 호출해요.
prop.update(dt);
// 상호작용 이벤트에서 호출해요.
prop.playGag();
// 소품을 장면에서 제거할 때 호출해요.
prop.dispose();
```
