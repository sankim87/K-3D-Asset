# 숫자 삐삐

자주색 케이스 뒤에 벨트 클립을 달고 녹회색 숫자창과 두 개의 키를 구성했습니다. 두 번 짧게 떨린 뒤 액정에 8282가 나타납니다.

[개별 3D 보기](numeric-pager.preview.html) · [모델 모듈](numeric-pager.js) · [시대 자료와 원화 기획](../../../../concepts/saturday-street/README.md)

| 제작 원화 | 실제 모델 | 동작 |
|---|---|---|
| ![제작 원화](../../references/numeric-pager.png) | ![모델](../../renders/numeric-pager-model.webp) | ![동작](../../renders/numeric-pager-action.webp) |

[측면](../../renders/numeric-pager-side.webp) · [후면](../../renders/numeric-pager-back.webp) · [은하비디오 대여대의 세 에셋](../../../../sets/village-market/renders/saturday-counter.webp)

- 너비 0.065 m · 높이 0.044 m
- 삼각형 1,406 / 1,800개
- 모델의 앞쪽은 +Z이고 한 단위는 1 m입니다. 원화는 비교용이며 모델의 재질과 글자는 코드에서 생성합니다.
- 실측 비율은 `metric`, 원화 비율은 `reference`로 선택합니다.

```js
import { createNumericPager } from './sets/country-yard/props/numeric-pager/numeric-pager.js';

const asset = createNumericPager({ idle: true });
scene.add(asset.root);
// 렌더 루프에서 초 단위로 호출합니다.
asset.update(dt);
// 상호작용과 장면 종료 시 각각 호출합니다.
asset.playGag();
asset.dispose();
```
