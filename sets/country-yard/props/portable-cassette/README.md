# 휴대용 카세트와 헤드폰

은색 앞문과 남색 몸체 옆에 주황 스펀지 헤드폰과 플러그를 선으로 연결했습니다. 재생 키가 눌리면 두 릴이 감기고 정지 키가 내려옵니다.

[개별 3D 보기](portable-cassette.preview.html) · [모델 모듈](portable-cassette.js) · [시대 자료와 원화 기획](../../../../concepts/saturday-street/README.md)

| 제작 원화 | 실제 모델 | 동작 |
|---|---|---|
| ![제작 원화](../../references/portable-cassette.png) | ![모델](../../renders/portable-cassette-model.webp) | ![동작](../../renders/portable-cassette-action.webp) |

[측면](../../renders/portable-cassette-side.webp) · [후면](../../renders/portable-cassette-back.webp) · [은하비디오 대여대의 세 에셋](../../../../sets/village-market/renders/saturday-counter.webp)

- 본체 너비 0.12 m · 높이 0.10 m
- 삼각형 3,880 / 4,500개
- 모델의 앞쪽은 +Z이고 한 단위는 1 m입니다. 원화는 비교용이며 모델의 재질과 글자는 코드에서 생성합니다.
- 실측 비율은 `metric`, 원화 비율은 `reference`로 선택합니다.

```js
import { createPortableCassette } from './sets/country-yard/props/portable-cassette/portable-cassette.js';

const asset = createPortableCassette({ idle: true });
scene.add(asset.root);
// 렌더 루프에서 초 단위로 호출합니다.
asset.update(dt);
// 상호작용과 장면 종료 시 각각 호출합니다.
asset.playGag();
asset.dispose();
```
