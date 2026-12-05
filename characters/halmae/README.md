# 할매 캐릭터 (`halmae`)

게임 "동네 대소동 · 할머니 낮잠 대작전"의 주인공 할매입니다. 같은 뼈대와 동작을 쓰는 두 버전이 있고, 첫 데모에서는 플레이어가 둘 중 하나를 고릅니다.

| 버전 | 이름 | 옷차림 | 머리 |
| :--- | :--- | :--- | :--- |
| `A` | 시장 패셔니스타 | 분홍 바람막이, 민트 스카프, 흰 꽃무늬 몸빼, 흰 운동화, 색안경 | 정수리를 살려 넘긴 짙은 갈색 곱슬 파마 |
| `C` | 로큰롤 농사 할매 | 청 셔츠, 빨간 목 스카프, 꽃무늬 앞치마·팔토시, 빨간 장화, 동그란 안경 | 관자놀이와 목덜미를 짧게 다듬은 은빛 곱슬 파마 |

- 미리보기: [halmae.preview.html](halmae.preview.html) · [3D 열기](https://sankim87.github.io/K-3D-Asset/characters/halmae/halmae.preview.html)
- 모듈: [halmae.js](halmae.js)

<img src="renders/halmae-turnaround.webp" width="720" alt="할매 A·C 앞·옆·뒤 모습">

## 파마 머리

시장 할매는 정수리에 굵은 S자 컬과 가는 컬이 겹쳐요. 관자놀이에서 일부 밝은 머리카락이 짙은 컬 사이로 보여요. 농사 할매는 은빛의 잔컬을 이마 옆과 목덜미에 모았어요. 모자를 쓸 때는 챙과 겹치는 컬을 감추고, 낮잠을 잘 때 다시 드러내요.

[파마 제작 레퍼런스](references/halmae-perm-study.webp)는 컬의 방향과 옆·뒤 볼륨을 비교하기 위한 생성 이미지예요. 은빛 잔컬과 짧은 목덜미는 동아시아 미용실의 시술 사례도 참고했어요. [은빛 레이어 파마](https://beauty.hotpepper.jp/slnH000294480/style/L136901862.html) · [파마의 방향과 길이 비교](https://www.hairmake-magnolia.co.jp/care-blog/entry/magnoliachinatsu-kunelprecious/)

정면·사선·뒤를 같은 카메라와 조명으로 비교했어요. 모자를 벗은 상태의 머리카락은 A 41,432 △, C 35,792 △예요.

![시장 할매와 농사 할매 파마의 정면·사선·뒤 전후 비교](renders/halmae-perm-comparison.webp)

귀 뒤에서 목덜미로 이어지는 머리 다발을 조금씩 다른 길이로 내렸어요. 아랫부분은 목 쪽으로 좁아지고, 끝 컬은 아래로 말려 들어가요. [옆·뒤 사선·뒤에서 본 목덜미 전후 비교](renders/halmae-nape-comparison.webp)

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
| `createHalmae({variant, height, onSfx})` | 할매 한 명을 만듭니다. `variant`는 `'A'` 또는 `'C'`, 기본 키는 1.45 m입니다. |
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

| 항목 | A | C |
| :--- | :---: | :---: |
| 삼각형 | 약 53,000 △ | 약 37,000 △ |
| 기본 모델 파일 | `Rogue.glb` 3.5 MB (텍스처 포함) | 같은 파일 |

- 작은 메시가 할매 한 명에 약 115개 있습니다. 게임에 넣을 때 뼈마디별로 합쳐 그리기 호출을 줄일 예정입니다.
- `vendor/addons/`에는 three.js r183의 `GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`가 들어 있습니다 (MIT, [three.js 라이선스](../../sets/country-yard/vendor/THREE-LICENSE.txt)).
