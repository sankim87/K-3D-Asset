# K-3D-Asset

한국적 정서와 생활 소품을 **순수 Three.js ES Module + 절차적 PBR(512·1024px)** 로 구현한 3D 에셋 저장소입니다.  
외부 `.glb` 모델이나 이미지 텍스처 파일 없이 코드만으로 형태·질감·대기 동작·상호작용(`playGag()`)·내부 구조(`부품 펼치기`)를 생성하며, 세트 전체 쇼케이스와 개별 소품 단위 재사용을 모두 지원합니다.  
예외로, 할매 캐릭터는 뼈대와 동작이 필요해서 CC0 기본 모델(`.glb`) 하나를 코드로 다듬어 씁니다 ([할매 캐릭터](characters/halmae/README.md)).

## 라이브 웹 쇼케이스 (GitHub Pages)

- **전체 컬렉션 포털**: https://sankim87.github.io/K-3D-Asset/
- **Set 01 · 시골 마당 소품 3D 쇼케이스**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/
- **Set 01 · 레퍼런스 전후 비교표**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/compare.html
- **Set 02 · 시골 동네·읍내 시장 3D 쇼케이스**: https://sankim87.github.io/K-3D-Asset/sets/village-market/
- **캐릭터 · 할매 (동네 대소동)**: https://sankim87.github.io/K-3D-Asset/characters/halmae/halmae.preview.html

---

## 저장소 구조

```text
K-3D-Asset/
├── index.html                        # GitHub Pages 루트 포털 (세트·에셋 탐색 및 Import 복사)
├── .github/workflows/pages.yml       # main 푸시 시 GitHub Pages 자동 배포 워크플로
├── characters/
│   └── halmae/                       # [캐릭터] 동네 대소동 할매 (A 시장 패셔니스타 · C 로큰롤 농사 할매 · D 양장점 할머니)
│       ├── halmae.js                 # createHalmae() — 기본 모델을 할매로 바꾸는 모듈 (표정 9종·낮잠·벌떡 개그)
│       ├── halmae.preview.html       # 할매 고르기·동작·표정 미리보기
│       ├── Rogue.glb                 # KayKit Adventurers 1.0 기본 모델 (CC0, 이 저장소의 유일한 .glb)
│       ├── KayKit-LICENSE.txt        # 기본 모델 라이선스 원문
│       ├── renders/                  # 앞·옆·뒤, 표정, 낮잠·깸 WebP 렌더
│       ├── vendor/addons/            # three.js r183 GLTFLoader·BufferGeometryUtils·SkeletonUtils
│       └── README.md                 # 캐릭터 사양·API·라이선스
└── sets/
    ├── country-yard/                 # [Set 01] 시골 마당 세트 (26종)
    │   ├── index.html                # 마당 전체 & 소품별 인터랙티브 3D 쇼케이스
    │   ├── compare.html              # 레퍼런스·수정 전후 비교 리포트
    │   ├── catalog.js                # 26종 카탈로그·배치 좌표·예산 정의
    │   ├── studio.js                 # 스튜디오 조명·접지 그림자·카메라 프리셋
    │   ├── references/               # 생성 레퍼런스 원화 (PNG 23종 + 쌀통 JPG + kimchi-inside.png)
    │   ├── renders/                  # 360°(-model/-side/-back)·개그(-action) 렌더 및 비교 시트
    │   ├── vendor/                   # 오프라인(file://) 및 독립 실행용 Three.js / 번들
    │   └── props/
    │       ├── workshop.js           # 공통 지오메트리 빌더 (bevelBox, lathe, wire 등)
    │       ├── surfaces.js           # 512px 절차적 PBR 맵 생성기 (노멀·거칠기·금속성)
    │       └── <asset-id>/
    │           ├── <asset-id>.js           # 개별 3D 에셋 모듈 (create*)
    │           ├── <asset-id>.preview.html # 해당 소품 단독 3D 미리보기 HTML
    │           └── README.md               # 개별 소품 설명·레퍼런스 연계·사용 예제
    └── village-market/               # [Set 02] 시골 동네·읍내 시장 세트 (10종)
        ├── index.html                # 동네·시장 전체 & 개별 건물 3D 쇼케이스 (Set 01 합동 배치 지원)
        ├── README.md                 # Set 02 세트 사양·구획·개그 연출·합동 배치 문서
        ├── catalog.js                # 10종 카탈로그·배치 좌표·예산·연출 정의
        ├── studio.js                 # 스튜디오 3점 조명·RoomEnvironment·노을 모드·접지 그림자
        ├── gallery.js / gallery.css  # 인터랙티브 뷰어·HUD·Set 01 동적 합동 로더
        ├── renders/                  # 마을 전경, 건물별 모델·동작 및 대여대 근접 렌더
        ├── vendor/                   # 오프라인(file://) 실행용 Three.js & local-preview.js 번들
        └── buildings/
            ├── workshop.js           # 공통 건축 빌더·Sobel 노멀 연동·autoGround·checkGround
            ├── surfaces.js           # 512px 절차적 PBR 맵 및 Sobel 노멀맵 생성기
            └── <building-id>/
                ├── <building-id>.js           # 개별 건축 3D 에셋 모듈 (create*)
                ├── <building-id>.preview.html # 해당 건물 단독 3D 미리보기 HTML
                └── README.md                  # 개별 건물 사양·렌더·연출 설명
```

---

## Set 01 · 시골 마당 (Country Yard · 26종)

| 레퍼런스 | 3D 모델 | 소품명 (`id`) | 특징 및 상호작용 (`playGag`) | 삼각형 | 문서 · 미리보기 |
| :---: | :---: | :--- | :--- | :---: | :--- |
| <img src="sets/country-yard/references/mompe.png" width="84"> | <img src="sets/country-yard/renders/mompe-model.webp" width="84"> | **꽃무늬 몸빼**<br>`mompe` | 512px 날염·직조 노멀, 밑위·밑이 있는 28각 곡면 다리통, 열린 허리 고무줄 접단, 입체 빨래집게. 바람이 불면 다리가 치솟고 집게가 튐. | 12,428 △ | [개별 문서](sets/country-yard/props/mompe/README.md) · [모듈](sets/country-yard/props/mompe/mompe.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/mompe/mompe.preview.html) |
| <img src="sets/country-yard/references/walker-cart.png" width="84"> | <img src="sets/country-yard/renders/walker-cart-model.webp" width="84"> | **할머니 유모차**<br>`walker-cart` | 꽃무늬 캔버스, 연속 강관 프레임, 줄무늬 보자기 속 통대파·바구니 장바구니. 1 m 주행 및 뚜껑 개방. | 12,272 △ | [개별 문서](sets/country-yard/props/walker-cart/README.md) · [모듈](sets/country-yard/props/walker-cart/walker-cart.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/walker-cart/walker-cart.preview.html) |
| <img src="sets/country-yard/references/kimchi.png" width="84"> | <img src="sets/country-yard/renders/kimchi-model.webp" width="84"> | **포기김치**<br>`kimchi` | [속 레퍼런스](sets/country-yard/references/kimchi-inside.png) 기반 4단 동심원 배추 + 무채·쪽파·양념. 원심력 펼침·탄도 방울. | 22,984 △ | [개별 문서](sets/country-yard/props/kimchi/README.md) · [모듈](sets/country-yard/props/kimchi/kimchi.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/kimchi/kimchi.preview.html) |
| <img src="sets/country-yard/references/tiller.png" width="84"> | <img src="sets/country-yard/renders/tiller-model.webp" width="84"> | **경운기**<br>`tiller` | 진흙 쉐브론 타이어, 6스포크 플라이휠, 이중 V벨트, 속빈 배기관. 시동 시 5회 링 매연 후 폭발 연기. | 16,540 △ | [개별 문서](sets/country-yard/props/tiller/README.md) · [모듈](sets/country-yard/props/tiller/tiller.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/tiller/tiller.preview.html) |
| <img src="sets/country-yard/references/village-speaker.png" width="84"> | <img src="sets/country-yard/renders/village-speaker-model.webp" width="84"> | **마을 방송 확성기**<br>`village-speaker` | 콘크리트 전봇대, 도자기 애자, 마을방송 명판, 아연 나팔, 무간섭 전선 배선. 음파 고리 3중 발사. | 7,032 △ | [개별 문서](sets/country-yard/props/village-speaker/README.md) · [모듈](sets/country-yard/props/village-speaker/village-speaker.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/village-speaker/village-speaker.preview.html) |
| <img src="sets/country-yard/references/jangdok.png" width="84"> | <img src="sets/country-yard/renders/jangdok-model.webp" width="84"> | **장독대**<br>`jangdok` | 2단 자연석 위 3종 유약 옹기, 광목천·삼베 리본 매듭, 내부 간장·고추장·된장. 뚜껑 릴레이 상승·회전. | 7,644 △ | [개별 문서](sets/country-yard/props/jangdok/README.md) · [모듈](sets/country-yard/props/jangdok/jangdok.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/jangdok/jangdok.preview.html) |
| <img src="sets/country-yard/references/darai.png" width="84"> | <img src="sets/country-yard/renders/darai-model.webp" width="84"> | **빨간 고무 다라이**<br>`darai` | 48각 고무 몸체, 내벽 수위선 물때·스크래치, 밑바닥 8갈래 보강 리브. 모서리로 서서 3회전 후 착지. | 4,624 △ | [개별 문서](sets/country-yard/props/darai/README.md) · [모듈](sets/country-yard/props/darai/darai.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/darai/darai.preview.html) |
| <img src="sets/country-yard/references/crt-tv.png" width="84"> | <img src="sets/country-yard/renders/crt-tv-model.webp" width="84"> | **브라운관 TV**<br>`crt-tv` | 새틴 월넛 캐비닛, 고광택 청록 CRT, 3단 안테나, 내부 CRT·편향코일·PCB. 덜컹거리며 컬러바 전환. | 4,056 △ | [개별 문서](sets/country-yard/props/crt-tv/README.md) · [모듈](sets/country-yard/props/crt-tv/crt-tv.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/crt-tv/crt-tv.preview.html) |
| <img src="sets/country-yard/references/rice-cooker.png" width="84"> | <img src="sets/country-yard/renders/rice-cooker-model.webp" width="84"> | **꽃무늬 보온밥솥**<br>`rice-cooker` | 주황 꽃무늬 띠, 볼록 돔 뚜껑, 나무 그립 손잡이, 눈금 내솥과 흰쌀밥. 압력 김 분출 및 뚜껑 개방. | 5,496 △ | [개별 문서](sets/country-yard/props/rice-cooker/README.md) · [모듈](sets/country-yard/props/rice-cooker/rice-cooker.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/rice-cooker/rice-cooker.preview.html) |
| <img src="sets/country-yard/references/stand-fan.png" width="84"> | <img src="sets/country-yard/renders/stand-fan-model.webp" width="84"> | **스탠드 선풍기**<br>`stand-fan` | 민트 돔 받침과 4건반 버튼, 넥 소켓–U자 요크 동축 기둥, 반투명 3엽 날개. 터보 버튼·받침 2단 점프. | 11,136 △ | [개별 문서](sets/country-yard/props/stand-fan/README.md) · [모듈](sets/country-yard/props/stand-fan/stand-fan.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/stand-fan/stand-fan.preview.html) |
| <img src="sets/country-yard/references/rice-dispenser.jpg" width="84"> | <img src="sets/country-yard/renders/rice-dispenser-model.webp" width="84"> | **계량 쌀통**<br>`rice-dispenser` | 모서리를 깎은 크림색 2단 몸통, 금속 띠·리벳, 하늘색 레버·꽃무늬 띠, 쌀 창 수위, 계량 다이얼, 200알 쌀알 물리. 레버를 누르면 쌀이 쏟아지고 뚜껑이 퐁 열림. | 2,946 △ | [개별 문서](sets/country-yard/props/rice-dispenser/README.md) · [모듈](sets/country-yard/props/rice-dispenser/rice-dispenser.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/rice-dispenser/rice-dispenser.preview.html) |
| <img src="sets/country-yard/references/yeontan-stove.png" width="84"> | <img src="sets/country-yard/renders/yeontan-stove-model.webp" width="84"> | **연탄 화덕**<br>`yeontan-stove` | 함석 원통 화덕·22구멍 연탄 더미·양은 주전자·불씨 발광·연탄집게. 끓으면 뚜껑이 튀고 연탄재가 구름. | 4,496 △ | [개별 문서](sets/country-yard/props/yeontan-stove/README.md) · [모듈](sets/country-yard/props/yeontan-stove/yeontan-stove.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/yeontan-stove/yeontan-stove.preview.html) |
| <img src="sets/country-yard/references/handcart.png" width="84"> | <img src="sets/country-yard/renders/handcart-model.webp" width="84"> | **리어카**<br>`handcart` | 나무 판재 짐칸·회청색 철제 프레임·12스포크 고무바퀴·백미 자루. 추가 자루가 떨어지면 손잡이가 솟음. | 5,916 △ | [개별 문서](sets/country-yard/props/handcart/README.md) · [모듈](sets/country-yard/props/handcart/handcart.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/handcart/handcart.preview.html) |
| <img src="sets/country-yard/references/popper.png" width="84"> | <img src="sets/country-yard/renders/popper-model.webp" width="84"> | **뻥튀기 기계**<br>`popper` | 그을린 무쇠 압력통·크랭크·노란 압력계·주황 LPG 가스통·철망 통. "뻥!" 하며 뚜껑이 열리고 튀밥 90알 폭발. | 7,832 △ | [개별 문서](sets/country-yard/props/popper/README.md) · [모듈](sets/country-yard/props/popper/popper.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/popper/popper.preview.html) |
| <img src="sets/country-yard/references/hojokban.png" width="84"> | <img src="sets/country-yard/renders/hojokban-model.webp" width="84"> | **열두 모 호족반**<br>`hojokban` | 한쪽 발이 들썩이고 반대쪽으로 한 번 더 흔들린 뒤 자리를 잡습니다. | 1,592 △ | [개별 문서](sets/country-yard/props/hojokban/README.md) · [모듈](sets/country-yard/props/hojokban/hojokban.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/hojokban/hojokban.preview.html) |
| <img src="sets/country-yard/references/najeon-box.png" width="84"> | <img src="sets/country-yard/renders/najeon-box-model.webp" width="84"> | **매화 자개함**<br>`najeon-box` | 앞 장석이 달린 뚜껑이 열리면서 자줏빛 안감이 나타납니다. | 1,210 △ | [개별 문서](sets/country-yard/props/najeon-box/README.md) · [모듈](sets/country-yard/props/najeon-box/najeon-box.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/najeon-box/najeon-box.preview.html) |
| <img src="sets/country-yard/references/yugi-setting.png" width="84"> | <img src="sets/country-yard/renders/yugi-setting-model.webp" width="84"> | **놋주발과 수저**<br>`yugi-setting` | 손잡이 달린 뚜껑이 들려 주발 안쪽을 보여 주고 살짝 달그락거립니다. | 2,496 △ | [개별 문서](sets/country-yard/props/yugi-setting/README.md) · [모듈](sets/country-yard/props/yugi-setting/yugi-setting.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/yugi-setting/yugi-setting.preview.html) |
| <img src="sets/country-yard/references/gomusin.png" width="84"> | <img src="sets/country-yard/renders/gomusin-model.webp" width="84"> | **댓돌 검정 고무신**<br>`gomusin` | 빈 고무신 두 짝이 한 발씩 엇갈려 폴짝 뜁니다. | 4,288 △ | [개별 문서](sets/country-yard/props/gomusin/README.md) · [모듈](sets/country-yard/props/gomusin/gomusin.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/gomusin/gomusin.preview.html) |
| <img src="sets/country-yard/references/dosirak.png" width="84"> | <img src="sets/country-yard/renders/dosirak-model.webp" width="84"> | **난롯가 양은 도시락**<br>`dosirak` | 덮개가 옆으로 들리고 흰밥 위 달걀프라이가 한 번 들썩입니다. | 5,088 △ | [개별 문서](sets/country-yard/props/dosirak/README.md) · [모듈](sets/country-yard/props/dosirak/dosirak.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/dosirak/dosirak.preview.html) |
| <img src="sets/country-yard/references/phone-booth.png" width="84"> | <img src="sets/country-yard/renders/phone-booth-model.webp" width="84"> | **공중전화 부스**<br>`phone-booth` | 차가운 은회색 알루미늄 틀·진청 오버행 지붕판·3면 통유리(빗살 반사)와 여닫이문·후면 중앙 장착기둥 위 다이얼 공중전화·반원형 선반·노을 점등. 벨과 음파 고리 후 수화기가 튀고 동전 8개가 쏟아짐. | 3,520 △ | [개별 문서](sets/country-yard/props/phone-booth/README.md) · [모듈](sets/country-yard/props/phone-booth/phone-booth.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/phone-booth/phone-booth.preview.html) |
| <img src="sets/country-yard/references/cargo-bike.png" width="84"> | <img src="sets/country-yard/renders/cargo-bike-model.webp" width="84"> | **짐자전거**<br>`cargo-bike` | 검정 다이아몬드 프레임·28인치 두툼한 타이어와 크롬 18스포크·양발 받침대·5단 철제 짐받이·보강 리브와 큰 "막걸리" 말통 2개·진갈색 버건디 안장. 벨이 울리며 받침대가 접혀 휘청거림. | 5,684 △ | [개별 문서](sets/country-yard/props/cargo-bike/README.md) · [모듈](sets/country-yard/props/cargo-bike/cargo-bike.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/cargo-bike/cargo-bike.preview.html) |
| <img src="sets/country-yard/references/numeric-pager.png" width="84"> | <img src="sets/country-yard/renders/numeric-pager-model.webp" width="84"> | **숫자 삐삐**<br>`numeric-pager` | 두 번 짧게 떨린 뒤 액정에 8282가 나타납니다. | 1,406 △ | [개별 문서](sets/country-yard/props/numeric-pager/README.md) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/numeric-pager/numeric-pager.preview.html) |
| <img src="sets/country-yard/references/portable-cassette.png" width="84"> | <img src="sets/country-yard/renders/portable-cassette-model.webp" width="84"> | **휴대용 카세트와 헤드폰**<br>`portable-cassette` | 재생 키가 눌리면 두 릴이 감기고 정지 키가 내려옵니다. | 3,880 △ | [개별 문서](sets/country-yard/props/portable-cassette/README.md) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/portable-cassette/portable-cassette.preview.html) |
| <img src="sets/country-yard/references/nureongi.png" width="84"> | <img src="sets/country-yard/renders/nureongi-model.webp" width="84"> | **누렁이와 나무 개집**<br>`nureongi` | 아치형 출입구 나무 판자 개집과 녹슨 골판 함석 지붕·"누렁이" 명패·스컬프팅 각면 로우폴리 황토색 누렁이(반접힘 갈색 귀·크림 가슴/양말·C자 꼬리)·모서리 아이볼트 13단 U자 쇠사슬·사다리꼴 양은 밥그릇과 흰밥. 프로펠러 꼬리를 돌리며 3연타 짖고 개집·밥그릇이 들썩임. | 4,676 △ | [개별 문서](sets/country-yard/props/nureongi/README.md) · [모듈](sets/country-yard/props/nureongi/nureongi.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/nureongi/nureongi.preview.html) |
| <img src="sets/country-yard/renders/dragonfly-model.webp" width="84"> | <img src="sets/country-yard/renders/dragonfly-action.webp" width="84"> | **갈대 끝 고추잠자리**<br>`dragonfly` | 맞닿은 붉은 겹눈·마디 아홉 개 붉은 배·호박색 밑동과 연지가 있는 투명 날개 네 장. 붕 날아올라 8자를 그리고 갈대 끝에 다시 앉습니다. | 3,402 △ | [개별 문서](sets/country-yard/props/dragonfly/README.md) · [모듈](sets/country-yard/props/dragonfly/dragonfly.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/dragonfly/dragonfly.preview.html) |
| <img src="sets/country-yard/renders/butterfly-model.webp" width="84"> | <img src="sets/country-yard/renders/butterfly-action.webp" width="84"> | **코스모스 위 나비**<br>`butterfly` | 호랑나비·배추흰나비·노랑나비 세 종 날개 무늬, 꼬리 달린 뒷날개, 곤봉 더듬이. 팔랑팔랑 떠올라 꽃 둘레를 돌고 다시 앉습니다. | 2,684 △ | [개별 문서](sets/country-yard/props/butterfly/README.md) · [모듈](sets/country-yard/props/butterfly/butterfly.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/butterfly/butterfly.preview.html) |

더 자세한 세트 기술 사양과 비교 시트는 [시골 마당 세트 문서](sets/country-yard/README.md)를 참고하세요.

---

## 캐릭터 · 동네 대소동

| 3D 모델 | 이름 (`variant`) | 특징 및 동작 | 삼각형 | 문서 · 미리보기 |
| :---: | :--- | :--- | :---: | :--- |
| [A·C 원화와 블렌더 보강 렌더](characters/halmae/renders/halmae-cartoon-review.webp) | **할매 A 시장 패셔니스타**<br>`A`<br>**할매 C 로큰롤 농사 할매**<br>`C`<br>**D 동네 양장점 할머니** | KayKit Rogue(CC0) 41개 뼈대에 Blender 4.0으로 모델링·스키닝한 의상·머리·신발·소품(`.glb`)과 표정 9종·눈 감김·낮잠·기상 개그를 결합했어요. | A 25,401 △<br>C 모자 착용 21,209 △<br>D 16,890 △ | [개별 문서](characters/halmae/README.md) · [모듈](characters/halmae/halmae.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/characters/halmae/halmae.preview.html) |
| [턴어라운드 비교](characters/skater/renders/skater-turnaround-review.webp) · [얼굴·등 뒤 시점](characters/skater/renders/skater-face-overshoulder-review.webp) · [자세 7종 비교](characters/skater/renders/skater-poses-review.webp) | **I 골목의 아이** | Blender 4.0 전신 A-포즈 리깅(`build_skater_blender.py` → `skater.glb`), 상·하체 31채널 관절 제어 + 자동 발바닥 접지(`y = 0`), 원화 주머니 자세(`pocket`) + 일상 자세 6종(`relaxed`, `walk`, `wave`, `crouch`, `behindHead`, `balance`) 및 5부위 분리·결합 | 6,606 △ | [모듈](characters/skater/skater.js) · [3D 열기](https://sankim87.github.io/K-3D-Asset/characters/skater/) · [시안 I](characters/skater/skater-I.webp) · [일상 자세 원화](characters/skater/references/skater-poses-concept.webp) |

골목의 아이는 `const actor = await createSkater()`로 불러온 뒤 `actor.rig.applyPreset('relaxed')` / `'walk'` / `'wave'` / `'crouch'` / `'behindHead'` / `'balance'` / `'pocket'` 프리셋을 적용하거나, `actor.rig.setPose({ torsoYaw: 18, neckPitch: 12, headPitch: 24, leftShoulderRaise: 134, leftHipPitch: 28, rightKneeBend: 24 })`로 상·하체 31채널 관절 각도를 도 단위로 제어할 수 있어요 (발바닥 자동 접지 포함). `actor.rig.setPartDetached('head', true)`로 분리하고 두 번째 인수를 `false`로 바꾸면 다시 결합해요. 분리 가능한 부위 이름은 `face`, `head`, `neck`, `leftArm`, `rightArm`이에요.

---

## Set 02 · 시골 동네·읍내 시장 (Village & Market · 10종)

1980~90년대 한국 시골 마을 어귀와 읍내 오일장 골목을 연출하기 위한 **Three.js 절차적 건축·장소 에셋 10종**입니다.
Set 01(시골 마당 소품 26종)을 건물 마당과 장터 앞에 바로 올려 합동 씬으로 연출할 수 있으며, `y = 0` 자동 접지(`checkGround`), Sobel 탄젠트 스페이스 노멀맵·러프니스 PBR 텍스처(`surfaces.js`), 노을/야간 점등(`setSunset`), 개그/연출 애니메이션(`playGag()`)을 모두 지원합니다.

| ID | 이름 | 구역 | 삼각형 수 | 기본 모델 | 연출 동작 (`playGag`) |
| --- | --- | --- | :---: | :---: | :---: |
| [`grandma-house`](sets/village-market/buildings/grandma-house/README.md) | 할머니 슬레이트집 | 시골 마당 | `3,196 △` | ![model](sets/village-market/renders/grandma-house-model.webp) | ![action](sets/village-market/renders/grandma-house-action.webp) |
| [`stone-gate`](sets/village-market/buildings/stone-gate/README.md) | 돌담과 철대문 | 시골 마당 | `4,398 △` | ![model](sets/village-market/renders/stone-gate-model.webp) | ![action](sets/village-market/renders/stone-gate-action.webp) |
| [`village-pump`](sets/village-market/buildings/village-pump/README.md) | 마을 평상과 작두펌프 | 시골 마당 | `2,994 △` | ![model](sets/village-market/renders/village-pump-model.webp) | ![action](sets/village-market/renders/village-pump-action.webp) |
| [`general-store`](sets/village-market/buildings/general-store/README.md) | 만물상회 (구멍가게) | 읍내 시장 | `2,974 △` | ![model](sets/village-market/renders/general-store-model.webp) | ![action](sets/village-market/renders/general-store-action.webp) |
| [`barbershop`](sets/village-market/buildings/barbershop/README.md) | 삼거리 이발관 | 읍내 시장 | `3,684 △` | ![model](sets/village-market/renders/barbershop-model.webp) | ![action](sets/village-market/renders/barbershop-action.webp) |
| [`rice-mill`](sets/village-market/buildings/rice-mill/README.md) | 떡방앗간 | 읍내 시장 | `3,160 △` | ![model](sets/village-market/renders/rice-mill-model.webp) | ![action](sets/village-market/renders/rice-mill-action.webp) |
| [`market-stall`](sets/village-market/buildings/market-stall/README.md) | 오일장 좌판 천막 | 읍내 시장 | `3,622 △` | ![model](sets/village-market/renders/market-stall-model.webp) | ![action](sets/village-market/renders/market-stall-action.webp) |
| [`market-arch`](sets/village-market/buildings/market-arch/README.md) | 읍내시장 입구 아치 | 읍내 시장 | `3,306 △` | ![model](sets/village-market/renders/market-arch-model.webp) | ![action](sets/village-market/renders/market-arch-action.webp) |
| [`video-rental`](sets/village-market/buildings/video-rental/README.md) | [은하비디오](https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/video-rental/video-rental.preview.html) | 읍내 시장 | `1,654 △` | ![모델](sets/village-market/renders/video-rental-model.webp) | ![동작](sets/village-market/renders/video-rental-action.webp) |
| [`bus-stop`](sets/village-market/buildings/bus-stop/README.md) | 시골 버스 정류장 | 읍내 시장 | `1,602 △` | ![model](sets/village-market/renders/bus-stop-model.webp) | ![action](sets/village-market/renders/bus-stop-action.webp) |

[은하비디오 대여대에 놓인 삐삐와 휴대용 카세트](sets/village-market/renders/saturday-counter.webp) · [원화와 제작 기획](concepts/saturday-street/README.md)

### Set 02 통합 쇼케이스 프리뷰

| 낮 정경 (`Daylight`) | 노을 점등 (`Sunset`) | Set 01 소품 합동 배치 |
| :---: | :---: | :---: |
| ![overview](sets/village-market/renders/village-overview.webp) | ![sunset](sets/village-market/renders/village-sunset.webp) | ![with-props](sets/village-market/renders/village-with-props.webp) |

```js
import { createGrandmaHouse } from './sets/village-market/buildings/grandma-house/grandma-house.js';
import { catalog } from './sets/village-market/catalog.js';

const house = createGrandmaHouse({ position: [-6.8, 0, -4.6], rotationY: 0.14 });
scene.add(house.root);
house.setSunset(true);
house.playGag();
```

자세한 세트 사양과 개별 건물 안내, Set 01 합동 배치 방법은 [시골 동네·읍내 시장 세트 문서](sets/village-market/README.md)를 참고하세요.

---

## 빠른 시작 (원하는 소품 하나만 사용하기)

각 소품은 `sets/country-yard/props/<id>/<id>.js`를 import하여 바로 장면에 올릴 수 있습니다. (내부에서 같은 폴더 계층의 `../workshop.js`, `../surfaces.js`, `three`만 참조합니다.)

```js
import * as THREE from 'three';
import { createKimchi } from './sets/country-yard/props/kimchi/kimchi.js';

// 기본값: 레퍼런스 비율 / 게임 실측 미터 비율은 { proportions: 'metric' }
const kimchi = createKimchi();
scene.add(kimchi.root);

// 매 프레임 호출 (대기 동작 및 개그 애니메이션 갱신)
function animate(dt) {
  kimchi.update(dt);
}

// 상호작용(개그) 트리거 — 완료 시 Promise 반환
await kimchi.playGag();

// 메모리 정리
kimchi.dispose();
```

### 로컬에서 웹사이트 열기

```bash
# 저장소 루트에서 아무 정적 서버나 실행
npx serve .
# 또는
python -m http.server 8000
```

브라우저에서 `http://localhost:8000/`을 열면 전체 포털, 마당 3D 쇼케이스, 레퍼런스 전후 비교표, 개별 소품 3D 미리보기를 모두 확인할 수 있습니다.  
(`sets/country-yard/index.html`과 `*.preview.html`, `compare.html`은 `vendor/local-preview.js` 번들을 포함하고 있어 로컬 폴더에서 `file://`로 직접 열어도 동작합니다.)

---

### 포털 카드 검증

에셋이나 카드 구성을 바꾼 뒤에는 루트에서 다음을 실행합니다. Python용 Playwright와 Chromium이 필요하며, 이미 설치된 Chromium을 쓰려면 환경 변수 `CHROMIUM_PATH`에 실행 파일 경로를 지정하세요.

```bash
python -m pip install playwright
python -m playwright install chromium
python tools/check_catalog.py
```

임시 로컬 서버에서 두 세트의 모델을 하나씩 생성해 카드의 이름, 삼각형 수와 예산, 세트 합계를 대조합니다. Import 함수의 내보내기, 미리보기·설명서 경로, 기본·비교 이미지 디코딩도 확인합니다. 카드 내용과 모델이 다르면 해당 ID와 함께 실패하며 배포하지 않습니다.

## GitHub Pages 설정 안내

이 저장소에는 [.github/workflows/pages.yml](.github/workflows/pages.yml)과 `.nojekyll`이 포함되어 있어 `main` 브랜치에 push하면 GitHub Pages로 자동 배포됩니다.  
최초 1회만 GitHub 저장소 **Settings → Pages → Build and deployment → Source**가 **GitHub Actions**로 설정되어 있는지 확인해 주세요.
