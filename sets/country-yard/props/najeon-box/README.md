# 매화 자개함

검은 칠 위의 가지와 다섯 잎 꽃을 코드로 그리고 꽃잎마다 자개의 빛깔을 달리했어요. 앞 장석이 달린 뚜껑이 열리면서 자줏빛 안감이 나타나요.

[마당 전체](https://sankim87.github.io/K-3D-Asset/sets/country-yard/) · [개별 3D 미리보기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/najeon-box/najeon-box.preview.html) · [Three.js 모듈](najeon-box.js)

| 제작 레퍼런스 | 모델 정면 | 동작 |
|---|---|---|
| ![매화 자개함 제작 레퍼런스](../../references/najeon-box.png) | ![정면](../../renders/najeon-box-model.webp) | ![동작](../../renders/najeon-box-action.webp) |

[측면 렌더](../../renders/najeon-box-side.webp) · [후면 렌더](../../renders/najeon-box-back.webp)

## 형태와 출처

나전칠기에서 매화와 새 등 회화적 문양을 배치한 예를 참조했어요. 이 함의 매화 가지 구도는 새로 그렸어요. [한국민족문화대백과사전 나전칠기](https://encykorea.aks.ac.kr/Article/E0011448)

제작 레퍼런스는 자료를 참고해 생성한 이미지예요. 치수와 동작은 게임 마당에 쓰기 위해 설정했어요.

## 사용

- 너비 약 0.25 m
- 삼각형 1,210 / 4,000개
- +Y가 위쪽이고 1단위는 1m예요. `reference`와 `metric` 비율을 지원해요.

```js
import { createNajeonBox } from './sets/country-yard/props/najeon-box/najeon-box.js';

const prop = createNajeonBox({ proportions: 'reference' });
scene.add(prop.root);
// 렌더 루프에서 매 프레임 초 단위로 호출해요.
prop.update(dt);
// 상호작용 이벤트에서 호출해요.
prop.playGag();
// 소품을 장면에서 제거할 때 호출해요.
prop.dispose();
```
