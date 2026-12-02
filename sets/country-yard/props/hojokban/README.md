# 열두 모 호족반

붉은 갈색 열두 모 상판 아래에 S자로 휜 네 다리와 족대를 짰어요. 한쪽 발이 들썩이고 반대쪽으로 한 번 더 흔들린 뒤 자리를 잡아요.

[마당 전체](https://sankim87.github.io/K-3D-Asset/sets/country-yard/) · [개별 3D 미리보기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/hojokban/hojokban.preview.html) · [Three.js 모듈](hojokban.js)

| 제작 레퍼런스 | 모델 정면 | 동작 |
|---|---|---|
| ![열두 모 호족반 제작 레퍼런스](../../references/hojokban.png) | ![정면](../../renders/hojokban-model.webp) | ![동작](../../renders/hojokban-action.webp) |

[측면 렌더](../../renders/hojokban-side.webp) · [후면 렌더](../../renders/hojokban-back.webp)

## 형태와 출처

박물관은 다리 어깨가 밖으로 휘었다 안으로 들어오고 발끝이 다시 나온다고 설명해요. 이 곡선을 중심으로 낮은 상을 설계했어요. [국립중앙박물관 호족반](https://www.museum.go.kr/JPN/contents/M0502000000.do?relicId=881&schM=view)

제작 레퍼런스는 자료를 참고해 생성한 이미지예요. 치수와 동작은 게임 마당에 쓰기 위해 설정했어요.

## 사용

- 상판 너비 약 0.46 m
- 삼각형 1,592 / 4,000개
- +Y가 위쪽이고 1단위는 1m예요. `reference`와 `metric` 비율을 지원해요.

```js
import { createHojokban } from './sets/country-yard/props/hojokban/hojokban.js';

const prop = createHojokban({ proportions: 'reference' });
scene.add(prop.root);
// 렌더 루프에서 매 프레임 초 단위로 호출해요.
prop.update(dt);
// 상호작용 이벤트에서 호출해요.
prop.playGag();
// 소품을 장면에서 제거할 때 호출해요.
prop.dispose();
```
