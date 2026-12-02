# 은하비디오

청록 간판 아래 유리문과 세 줄의 VHS 진열창, 금속 반납구와 노을 형광등을 구성했습니다. 반납구가 VHS를 삼켰다가 도로 밀어내고 덮개가 닫힙니다.

[개별 3D 보기](video-rental.preview.html) · [모델 모듈](video-rental.js) · [시대 자료와 원화 기획](../../../../concepts/saturday-street/README.md)

| 제작 원화 | 실제 모델 | 동작 |
|---|---|---|
| ![제작 원화](../../../../concepts/saturday-street/references/video-rental.webp) | ![모델](../../renders/video-rental-model.webp) | ![동작](../../renders/video-rental-action.webp) |

[측면](../../renders/video-rental-side.webp) · [후면](../../renders/video-rental-back.webp) · [은하비디오 대여대의 세 에셋](../../../../sets/village-market/renders/saturday-counter.webp)

- 정면 폭 4.2 m · 지붕 높이 3.2 m
- 삼각형 1,654 / 8,000개
- 모델의 앞쪽은 +Z이고 한 단위는 1 m입니다. 원화는 비교용이며 모델의 재질과 글자는 코드에서 생성합니다.

```js
import { createVideoRental } from './sets/village-market/buildings/video-rental/video-rental.js';

const asset = createVideoRental({ idle: true });
scene.add(asset.root);
// 렌더 루프에서 초 단위로 호출합니다.
asset.update(dt);
// 상호작용과 장면 종료 시 각각 호출합니다.
asset.playGag();
asset.dispose();
```
