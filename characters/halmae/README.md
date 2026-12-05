# 할매 캐릭터 (`halmae`)

게임 "동네 대소동 · 할머니 낮잠 대작전"의 주인공 할매입니다. 세 버전이 같은 몸체와 뼈대, 표정과 동작을 공유해요.

| 버전 | 이름 | 옷차림 | 머리 |
| :--- | :--- | :--- | :--- |
| `A` | 시장 패셔니스타 | 분홍 바람막이, 민트 스카프, 흰 꽃무늬 몸빼, 흰 운동화, 색안경 | 정수리를 살려 넘긴 짙은 갈색 곱슬 파마 |
| `C` | 로큰롤 농사 할매 | 청 셔츠, 빨간 목 스카프, 꽃무늬 앞치마·팔토시, 빨간 장화, 동그란 안경 | 관자놀이와 목덜미를 짧게 다듬은 은빛 곱슬 파마 |
| `D` | 동네 양장점 할머니 | 자주색 카디건, 민트 줄자, 바늘방석, 회색 슬랙스 | 옆으로 빗어 낮게 묶은 회색 쪽머리 |

- 미리보기: [halmae.preview.html](halmae.preview.html) · [3D 열기](https://sankim87.github.io/K-3D-Asset/characters/halmae/halmae.preview.html)
- 모듈: [halmae.js](halmae.js)

![시장·농사 할머니의 현재 머리 형태](renders/sculpted-perms.webp)

A와 C의 파마는 정수리 몰림 없이 3차원 곱슬 다발이 두피 표면을 따라 자연스럽게 이어져요. C가 밀짚모자를 쓸 때 챙 아래 빈틈이 생기지 않도록 정수리 분할선을 모자 안쪽으로 들였고, 벗으면 둥근 정수리가 매끄럽게 드러나요.

D는 옆가르마에서 목덜미까지 결을 이어 낮은 쪽머리로 모았고, 절차적 뜨개·골지 텍스처와 범프맵으로 카디건·소매·주머니·줄자·로퍼의 디테일을 보강했어요. [선택한 시안 D](references/tailor-D.webp) · [D와 I의 전신 렌더](renders/tailor-skater.webp)

### D와 I의 시안 비교

[선택한 시안 · 수정 전 · 수정 후 비교판](renders/reference-fit.webp)의 네 줄은 D 앞·뒤 사선, I 앞·뒤 사선 순서예요. 같은 조명과 카메라에서 수정 전후를 렌더하고, 각 인물을 높이 320px로 등비 조정해 수평 중앙과 발밑을 맞췄어요. 시안 인물의 윤곽은 손으로 따고 바닥 그림자는 제외했어요.

| 캐릭터 | 윤곽 겹침률 앞 / 뒤 | 겹친 영역의 색상 일치도 앞 / 뒤 |
| --- | ---: | ---: |
| D | 85.4% / 83.5% | 83.4% / 90.1% |
| I | 75.6% / 73.8% | 89.2% / 88.1% |

윤곽은 교집합 면적을 합집합 면적으로 나눴어요. 색상은 교집합 픽셀의 RGB 채널 평균 절대 오차를 255로 나눠 1에서 뺀 값이에요. 비교판은 무손실 WebP이고, 각 320×360px 칸의 위쪽 제목 40px를 제외한 알파 채널이 실제 측정 마스크예요.

### 부위별 입체 자료

[양장점 할머니 D의 보조 시안](references/tailor-angles.webp) · [골목의 아이 I의 보조 시안](../skater/skater-angles.webp) · [실제 게임 모델의 부위별 확대](renders/body-details.webp)

보조 시안은 승인된 D·I 이미지를 바탕으로 생성한 네 방향의 해석도예요. 위쪽 D, 아래쪽 I의 실제 확대 렌더는 왼쪽부터 다음 네 부위를 보여줘요.

| 부위 | 양장점 할머니 D | 골목의 아이 I |
| --- | --- | --- |
| 얼굴·머리 | 옆가르마 물결 결·감긴 쪽머리, 굵은 검은 안경테·금속 코받침과 귀 뒤로 휘는 다리 | 앞쪽 아치형 트임이 뚫린 6패널 뒤집어 쓴 캡, 곡면 챙·스냅백 끈과 뾰족한 머리카락 다발 |
| 몸통 | 물결 피터팬 칼라 블라우스, 뜨개질·골지 범프 카디건, 눈금·숫자가 인쇄된 줄자와 금속 마감, 주머니 속 체크 바늘방석·핀 | 드롭숄더 박시 티셔츠와 라운드 넥라인, 자연스럽게 접힌 앞뒤 주름 |
| 팔·손 | 팔 뼈대와 함께 접히는 뜨개 소매와 18골지 자주색 손목 시보리 | 겉소매 속에서 나와 팔꿈치에서 부풀어 오르는 속소매와 사선 주머니에 꽂힌 손목 |
| 다리·신발 | 무릎 굽힘에도 벌어지지 않는 접단 회색 슬랙스와 홀스빗 금장 자주색 로퍼 | 맞주름·덮개가 달린 3D 카고 주머니, 주름진 양말, 두툼한 플랫폼 밑창과 교차 끈 하이톱 |

## 이 폴더만의 예외: `.glb` 기본 모델

저장소의 다른 에셋은 코드만으로 만들지만, 사람 캐릭터는 뼈대와 동작이 필요해서 무료 기본 모델 하나를 씁니다.

1. 기본 모델은 [KayKit Adventurers 1.0](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0)의 `Rogue.glb`입니다.
2. 라이선스는 CC0(퍼블릭 도메인)이고, 만든 사람은 Kay Lousberg(www.kaylousberg.com)입니다. 원문은 [KayKit-LICENSE.txt](KayKit-LICENSE.txt)에 있습니다.
3. `halmae.js`는 이 모델의 머리카락을 떼어 내고, 팔레트 색을 바꾸고, 머리·얼굴·옷·소품을 코드로 덧붙입니다.
4. 뼈 41개와 동작 76개(Lie_Idle, Lie_StandUp, Cheer, Idle 등)는 원본 그대로 씁니다.

## 사용법

```html
<script type="importmap">{"imports":{
  "three":"../../sets/country-yard/vendor/three.module.min.js",
  "three/addons/":"./vendor/addons/"
}}</script>
<script type="module">
import {createHalmae} from './halmae.js';
const halmae = await createHalmae({variant: 'A', onSfx: name => console.log(name)});
scene.add(halmae.root);
halmae.nap();                       // 평상에 누워 낮잠
// 매 프레임
halmae.update(dt);
</script>
```

| 함수 | 하는 일 |
| :--- | :--- |
| `createHalmae({variant, height, onSfx})` | 할매 한 명을 만듭니다. `variant`는 `'A'`, `'C'`, `'D'` 중 하나이고, 기본 키는 1.45 m입니다. |
| `nap()` | 누워서 코를 골고, 밀짚모자와 호미를 평상에 내려놓습니다. |
| `react(1)` / `react(2)` | 뒤척임 / "오잉?" 반응을 한 뒤 1.1초 뒤 다시 잠듭니다. |
| `playGag(대사)` | 벌떡 일어나 모자를 쓰고 호미를 들고 호통칩니다. 끝나면 Promise가 풀립니다. |
| `expr(이름, 초)` | 표정 9종 중 하나로 부드럽게 바꿉니다. |
| `setBlink(weight)` | 현재 표정 위에 눈 감김을 적용해요. 0은 원래 표정, 0.5는 절반 감김, 1은 완전히 감김이에요. 컷신에서 프레임마다 지정하고 끝에서 0으로 되돌려 주세요. |
| `say(대사)` | 머리 위에 말풍선을 띄웁니다. 빈 문자열이면 지웁니다. |
| `stand()` | 서 있는 대기 동작으로 돌아갑니다. |
| `update(dt)` | 동작·표정·소품 위치를 갱신합니다. 매 프레임 불러야 합니다. |

`onSfx`는 효과음이 필요한 순간에 `'stir'`, `'oing'`, `'wake'` 이름으로 불립니다. 실제 소리는 게임 쪽에서 재생합니다.

## 얼굴 근접 보기

위는 A, 아래는 C예요. 왼쪽부터 평소, 절반 감김, 완전히 감김, 사선에서 본 의기양양한 표정이에요. A는 눈꺼풀이 보이도록 색안경을 이마에 올렸어요.

![두 할매의 눈꺼풀과 사선 얼굴](renders/halmae-lids.webp)

평소 홍조와 웃는 입의 전후 비교예요. 위는 A, 아래는 C이고, 각 표정에서 왼쪽이 수정 전이에요.

![평소 홍조와 기쁜 표정 비교](renders/halmae-smile.webp)

## 표정 9종

<img src="renders/halmae-expressions.webp" width="720" alt="할매 표정 9종">

`neutral`(평소) · `sleep`(깊은 잠) · `stir`(뒤척임) · `oing`(오잉?) · `shock`(깨는 순간) · `angry`(호통) · `grumble`(투덜거림) · `pleased`(칭찬) · `smug`(의기양양)

표정은 눈꺼풀, 눈썹, 눈동자, 입 모양, 볼 홍조, 이마 주름, 코 찡그림을 따로 움직여 만듭니다.

## 낮잠과 벌떡 깨기

<img src="renders/halmae-nap-wake-gag.webp" width="720" alt="낮잠, 오잉 반응, 벌떡 깨기 장면">

<img src="renders/halmae-face-hoe.webp" width="720" alt="얼굴과 호미 확대">

## 사양

| 서 있는 자세에서 보이는 삼각형 | A | C (모자 착용) | D |
| --- | ---: | ---: | ---: |
| 캐릭터 전체 | 13,628 | 14,221 | 19,548 |

- `vendor/addons/`에는 three.js r183의 `GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`가 들어 있습니다 (MIT, [three.js 라이선스](../../sets/country-yard/vendor/THREE-LICENSE.txt)).

[머지 버전과 수정본의 접점 확대 비교](renders/joint-review.webp)에서 위부터 A의 목걸이, C의 호미와 가슴 패치, D의 줄자와 발목, I의 신발끈과 모자 조절띠를 볼 수 있어요.

[얼굴·머리 확대 비교](renders/face-hair-review.webp)는 A·C·D·I 순서예요. 마지막 열에서 할머니들의 눈 감은 미소를 볼 수 있어요. A의 색안경은 이 검사 컷에서만 숨겼어요.

[헤어라인 레퍼런스와 수정 전후 비교](renders/hairline-closure.webp)에서 자홍색은 배경이에요. 가운데 두 열은 같은 카메라로 촬영했고, 귀 앞이 보이도록 할머니들의 안경과 C의 밀짚모자를 잠시 숨겼어요. 오른쪽 열은 소품을 착용한 모습이에요.
