# 놋주발과 수저

뚜껑 있는 주발과 열린 국대접을 나란히 놓고 긴 숟가락과 젓가락을 한 벌로 맞췄어요. 손잡이 달린 뚜껑이 들려 주발 안쪽을 보여 주고 살짝 달그락거려요.

[마당 전체](https://sankim87.github.io/K-3D-Asset/sets/country-yard/) · [개별 3D 미리보기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/yugi-setting/yugi-setting.preview.html) · [Three.js 모듈](yugi-setting.js)

| 제작 레퍼런스 | 모델 정면 | 동작 |
|---|---|---|
| ![놋주발과 수저 제작 레퍼런스](../../references/yugi-setting.png) | ![정면](../../renders/yugi-setting-model.webp) | ![동작](../../renders/yugi-setting-action.webp) |

[측면 렌더](../../renders/yugi-setting-side.webp) · [후면 렌더](../../renders/yugi-setting-back.webp)

## 형태와 출처

밥과 반찬으로 이루어진 한 상에서 발과 합이 맡은 역할을 참고했어요. 놋빛 두 그릇과 수저만 추린 구성이에요. [한국민족문화대백과사전 반상기](https://encykorea.aks.ac.kr/Article/E0021492)

제작 레퍼런스는 자료를 참고해 생성한 이미지예요. 치수와 동작은 게임 마당에 쓰기 위해 설정했어요.

## 사용

- 주발 지름 약 0.13 m
- 삼각형 2,496 / 5,000개
- +Y가 위쪽이고 1단위는 1m예요. `reference`와 `metric` 비율을 지원해요.

```js
import { createYugiSetting } from './sets/country-yard/props/yugi-setting/yugi-setting.js';

const prop = createYugiSetting({ proportions: 'reference' });
scene.add(prop.root);
// 렌더 루프에서 매 프레임 초 단위로 호출해요.
prop.update(dt);
// 상호작용 이벤트에서 호출해요.
prop.playGag();
// 소품을 장면에서 제거할 때 호출해요.
prop.dispose();
```
