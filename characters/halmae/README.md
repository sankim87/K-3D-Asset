# 할매 캐릭터 (`halmae`)

게임 "동네 대소동 · 할머니 낮잠 대작전"의 주인공 할매입니다. 세 버전이 같은 뼈대와 표정·동작 시스템을 공유해요.

| 버전 | 이름 | 옷차림 | 머리 |
| :--- | :--- | :--- | :--- |
| `A` | 시장 패셔니스타 | 청록·분홍 바람막이, 자주색 꽃무늬 몸빼, 배색 운동화, 갈색 색안경 | 둥글고 굵은 짙은 나선형 파마 |
| `C` | 로큰롤 농사 할매 | 데님 재킷, 꽃무늬 앞치마·팔토시, 빨간 장화, 작은 동그란 안경 | 밀짚모자와 빨간 두건 아래로 드러나는 짧은 은빛 컬 |
| `D` | 동네 양장점 할머니 | 자주색 카디건, 민트 줄자, 바늘방석, 회색 슬랙스 | 옆으로 빗어 낮게 묶은 회색 쪽머리 |

- 미리보기: [halmae.preview.html](halmae.preview.html) · [3D 열기](https://sankim87.github.io/K-3D-Asset/characters/halmae/halmae.preview.html)
- 모듈: [halmae.js](halmae.js)

### A와 C의 캐릭터 원화

사용자가 제공한 만화풍 시안에서 정면과 뒤 사선, 낮잠 모습을 확인할 수 있어요. [시장 패셔니스타 A](references/halmae-a-concept.webp) · [로큰롤 농사 할매 C](references/halmae-c-concept.webp)

Blender 4.0 파이프라인([`build_halmae_blender.py`](build_halmae_blender.py))으로 `Rogue.glb`의 41개 뼈대에 맞춰 의상·머리·신발·소품을 직접 모델링하고 스키닝한 전용 `.glb`(`halmae-a.glb`, `halmae-c.glb`, `halmae-d.glb`)를 생성해 결합했어요.
- **A**: 은빛 하이라이트 결이 섞인 나선형 파마, 스탠딩 칼라·앞뒤 배색·소매 청록 패치·금목걸이를 갖춘 부푼 바람막이, 셔링 꽃무늬 몸빼, 배색 어글리 슈즈, 낮잠용 주름 종이부채를 모델링했어요.
- **C**: 붉은 리본 매듭이 달린 짠 밀짚모자, 페이즐리 빨간 두건과 매듭 꼬리, 은빛 컬(모자 탈착 시 정수리 컬 노출), 고추·분홍 꽃·돼지·밥그릇 패치가 들어간 오픈 데님 재킷, 꽃무늬 팔토시, 앞·뒤 리본이 묶인 빈티지 꽃무늬 앞치마, 빨간 고무장화와 호미를 제작했어요.
- **D**: 원화(`tailor-D.webp`)의 차분한 회갈색 빗결 로우폴리 쪽머리로 재제작했고, 허리 하단까지 완전히 밀폐 스키닝된 자주색 뜨개 카디건(기상 동작 속비침 제거)·스캘럽 피터팬 칼라 블라우스·민트 줄자·체크 바늘방석·슬랙스·홀스빗 로퍼를 구성했어요.

[원화와 보강 전후 비교](renders/halmae-cartoon-review.webp) · [선택한 시안 D](references/tailor-D.webp) · [D와 I의 전신 렌더](renders/tailor-skater.webp)

### A와 C의 원본 컨셉 시안

A와 C는 처음에 AI로 뽑은 "힙한 할머니" 컨셉 시트에서 시작했어요. 그중 1번과 3번 시트를 원본 그대로 보관해요.

| 버전 | 원본 시안 | 크기 |
| :--- | :--- | :--- |
| `A` 시장 패셔니스타 | [concept-A-market-fashionista.jpg](references/concept-A-market-fashionista.jpg) | 2752×1536 JPEG |
| `C` 로큰롤 농사 할매 | [concept-C-rocknroll-farmer.jpg](references/concept-C-rocknroll-farmer.jpg) | 2752×1536 JPEG |

옷차림·머리·소품 색을 다시 맞출 때 이 두 장을 기준으로 봐요.

### D와 I의 시안 비교

[이슈 #23 보강 전후](renders/character-style-comparison.webp)에서 D의 블렌더 쪽머리와 카디건, I의 Blender 4.0 전신 A-포즈 리깅(`../skater/build_skater_blender.py` → `skater.glb`, 6,606 △)·우측 후방 챙 스냅백 캡·큰 면 박시 티셔츠·밀착 카고 반바지·5손가락 로우폴리 손을 확인할 수 있어요. [D의 눈 감기·기상(하단 밀폐)과 I의 일상 자세·5부위 분리](renders/character-style-motion.webp) · [I 4방향 턴어라운드 비교](../skater/renders/skater-turnaround-review.webp) · [I 얼굴 확대·등 뒤 컷신 시점](../skater/renders/skater-face-overshoulder-review.webp) · [I 자세 7종 비교](../skater/renders/skater-poses-review.webp)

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
| 몸통 | 물결 피터팬 칼라 블라우스, 뜨개질·골지 범프 카디건, 눈금·숫자가 인쇄된 줄자와 금속 마감, 주머니 속 체크 바늘방석·핀 | 드롭숄더 박시 티셔츠와 밀폐된 목·어깨 소켓, 자연스럽게 접힌 앞뒤 주름 |
| 팔·손 | 팔 뼈대와 함께 접히는 뜨개 소매와 18골지 자주색 손목 시보리 | 겉소매 속에서 나와 팔꿈치에서 부풀어 오르는 속소매와 손가락·엄지가 조각된 로우폴리 손 |
| 다리·신발 | 무릎 굽힘에도 벌어지지 않는 접단 회색 슬랙스와 홀스빗 금장 자주색 로퍼 | 허벅지 사선에 밀착된 3D 카고 주머니, 주름진 양말, 두툼한 플랫폼 밑창과 교차 끈 하이톱 |

## 이 폴더만의 예외: `.glb` 모델과 Blender 파이프라인

저장소의 다른 에셋은 코드만으로 만들지만, 사람 캐릭터는 뼈대·동작과 유기적인 의상 스키닝이 필요해 `.glb`를 활용합니다.

1. 기본 골격·동작은 [KayKit Adventurers 1.0](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0)의 `Rogue.glb`입니다 (CC0, Kay Lousberg, [KayKit-LICENSE.txt](KayKit-LICENSE.txt)).
2. `build_halmae_blender.py`는 Blender 4.0에서 `Rogue.glb`의 41개 뼈대에 맞춰 A·C·D의 의상·머리·신발·소품을 모델링·UV 페인팅·스키닝하고 애니메이션을 제외한 경량 `halmae-a.glb`, `halmae-c.glb`, `halmae-d.glb`로 내보냅니다.
3. `halmae.js`는 `Rogue.glb`의 41개 뼈대와 76개 동작(`Lie_Idle`, `Lie_StandUp`, `Cheer`, `Idle` 등)에 버전별 Blender `.glb`의 `SkinnedMesh`를 직접 리바인딩하고, 9종 표정·눈 감김(`setBlink`)·안경·말풍선 리깅을 결합합니다.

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
| 캐릭터 전체 | 25,401 | 21,209 | 16,890 |

같은 Chromium WebGL 장면에서 PR #24 기존 버전과 비교했어요. 인물별 머리는 방위각 15° 간격과 고도 −30°·0°·30°로 72방향씩 돌려 검증했고, 320×360 자홍색 배경 검사에서 A·C·D 모두 머리 실루엣 내부 빈틈 **0px**를 확인했어요. 정면·뒤 사선·측면, 눈 감기, 낮잠 반응과 기상 완료(D 카디건 하단 속비침 제거 포함), A의 주름 종이부채와 C의 모자·두건·정수리 컬·호미 복귀를 함께 확인했어요.

- `vendor/addons/`에는 three.js r183의 `GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`가 들어 있습니다 (MIT, [three.js 라이선스](../../sets/country-yard/vendor/THREE-LICENSE.txt)).

[머지 버전과 수정본의 접점 확대 비교](renders/joint-review.webp)에서 위부터 A의 목걸이, C의 호미와 가슴 패치, D의 줄자와 발목, I의 신발끈과 모자 조절띠를 볼 수 있어요.

[얼굴·머리 확대 비교](renders/face-hair-review.webp)는 A·C·D·I 순서예요. 마지막 열에서 할머니들의 눈 감은 미소를 볼 수 있어요. A의 색안경은 이 검사 컷에서만 숨겼어요.

[헤어라인 레퍼런스와 수정 전후 비교](renders/hairline-closure.webp)에서 자홍색은 배경이에요. 가운데 두 열은 같은 카메라로 촬영했고, 귀 앞이 보이도록 할머니들의 안경과 C의 밀짚모자를 잠시 숨겼어요. 오른쪽 열은 소품을 착용한 모습이에요.

### PR #22 당시의 얼굴·전신 비교 기록

당시 A·C는 파마 사진의 정면 얼굴과 비교했고 D·I는 원화의 두 전신 포즈를 비교했어요. 이 기록 이후 A·C 제작 기준을 위의 만화풍 캐릭터 원화로 교체했어요. 수정 전은 커밋 `4c27784`이고, 수정 후에도 같은 카메라와 조명을 사용했어요. [당시 비교판](renders/character-reference-review.webp)

| 대상 | 윤곽 겹침률 전 → 후 | 색상 일치도 전 → 후 | 국소 명암 대비 일치도 전 → 후 |
| --- | ---: | ---: | ---: |
| A 얼굴 | 71.4 → 90.0% | 82.4 → 87.8% | 91.2 → 96.9% |
| C 얼굴 | 67.4 → 90.9% | 84.8 → 90.0% | 89.9 → 97.2% |
| D 앞 사선 | 91.0 → 90.7% | 83.5 → 85.3% | 79.5 → 85.4% |
| D 뒤 사선 | 87.0 → 89.8% | 89.0 → 90.3% | 49.1 → 55.4% |
| I 앞 사선 | 76.3 → 85.0% | 88.9 → 90.2% | 56.5 → 60.5% |
| I 뒤 사선 | 65.3 → 85.4% | 90.7 → 88.6% | 73.3 → 60.5% |

레퍼런스 인물의 외곽은 손으로 땄고 비교 대상은 높이 320px로 등비 조정해 중앙에 맞췄어요. 비교판은 알파 채널이 있는 무손실 WebP예요. 한 칸은 400×320px이며, 각 행은 위에서 50px 떨어진 곳에서 시작해 354px 간격으로 이어져요. D는 정면 기준 24°와 148°, I는 −39°와 −112°에서 렌더링했어요.

윤곽은 알파 값이 127보다 큰 영역의 교집합을 합집합으로 나눴어요. 색상은 교집합 내 RGB 평균 절대 오차를 255로 나눠 1에서 뺀 값이에요. 국소 명암 대비는 밝기 영상에서 2px·6px 가우시안 블러를 각각 뺀 뒤 평균 절댓값을 비교했어요. 각 크기의 두 값 중 작은 값을 큰 값으로 나눠 평균했고, 배경이 섞이지 않게 교집합 가장자리를 각각 4px·12px 제외했어요. 수치는 소수점 한 자리로 반올림했어요.

C는 정면에서 은회색 머리와 좁아지는 턱선이 사진에 가까워졌어요. D는 원화의 뒷머리와 카디건에 있는 밝고 어두운 면의 차이가 렌더보다 강해요. I는 앞뒤 발의 간격과 바짓단이 가까워졌지만 원화의 등 쪽 역광, 소매 아래 그늘, 옆에서 본 발끝 방향에 차이가 남아요. 분위기와 인물의 인상은 비교판을 보고 별도로 판단할 부분이에요.
