# Set 01 · 시골 마당 (Country Yard)

시골 마당 배경과 생활 소품 **26종**을 순수 Three.js 절차적 지오메트리 및 PBR 재질로 구현한 세트입니다.

- **라이브 마당 쇼케이스**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/
- **레퍼런스 전후 비교표**: https://sankim87.github.io/K-3D-Asset/sets/country-yard/compare.html

같은 시점에서 비율 조정 전후를 렌더하고, 레퍼런스와 두 렌더의 윤곽 너비를 맞췄습니다. [생활 소품 5종 비교 이미지](renders/retro-five-refinement.jpg)

![시골 마당 비교 시트](renders/comparison-sheet.jpg)

## 세트 요약 지표

- **소품 수**: 26종 (총 `165,328 △`)
- **평균 윤곽 겹침률 (IoU)**: `77.0%` (초기 10종 레퍼런스 이미지 기준)
- **물리 정합성**: 전 소품 정지·개그 프레임 지면 침하 없음 (`minY >= -0.002m`), 콘솔 에러 `0건`
- **질감 및 셰이딩**: `surfaces.js`의 512px 절차적 PBR 맵(Albedo, Relief/Bump, Sobel Normal, Roughness, Metalness) 및 `MeshPhysicalMaterial` Clearcoat 적용

## 파일 구성

- [index.html](index.html) / [gallery.js](gallery.js) / [gallery.css](gallery.css) — 마당 전체 및 개별 소품 인터랙티브 3D 뷰어 (`개그!`, `부품 펼치기`, `대기 동작`, 부품 클릭 라벨)
- [compare.html](compare.html) — 생성 레퍼런스, 수정 전, 고도화 후 3단 비교표 및 개별 JS 다운로드 내장 리포트
- [catalog.js](catalog.js) — 26종 메타데이터, 삼각형 예산, 마당 배치 좌표 (쌀통은 API 어댑터로 감싸서 등록)
- [studio.js](studio.js) — ACES Filmic 조명 환경, 접지 그림자(`makeContactShadow`), 소품별 카메라 각도
- [props/workshop.js](props/workshop.js) — 공통 3D 빌더(`bevelBox`, `lathe`, `shell`, `wire`, `rod`, `bulb`, `clothPattern`, `setup`)
- [props/surfaces.js](props/surfaces.js) — 재질별 512px PBR 생성기(`finishMaterial`, `seasonedLeaf`)
- `references/` — 레퍼런스 원화 24종(쌀통은 JPG, 잠자리·나비는 레퍼런스 없이 모델 렌더로 대신) 및 김치 단면 레퍼런스(`kimchi-inside.png`)
- `renders/` — 각 소품별 `-model.webp`, `-side.webp`, `-back.webp`, `-action.webp`, `-before.webp` 및 `comparison-sheet.jpg`

## 소품 목록 (개별 사용 바로가기)

| ID | 이름 | 규격 | 삼각형 / 예산 | 개별 문서 | JS 모듈 | 레퍼런스 |
| :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| `mompe` | 꽃무늬 몸빼 | 기둥 1.6 m · 바지 약 1.3 m | 12,428 / 14,000 | [README](props/mompe/README.md) | [mompe.js](props/mompe/mompe.js) | [mompe.png](references/mompe.png) |
| `walker-cart` | 할머니 유모차 | 너비 0.55 m · 높이 0.85 m | 12,272 / 18,000 | [README](props/walker-cart/README.md) | [walker-cart.js](props/walker-cart/walker-cart.js) | [walker-cart.png](references/walker-cart.png) |
| `kimchi` | 포기김치 | 길이 약 0.35 m | 22,984 / 28,000 | [README](props/kimchi/README.md) | [kimchi.js](props/kimchi/kimchi.js) | [kimchi.png](references/kimchi.png) · [kimchi-inside.png](references/kimchi-inside.png) |
| `tiller` | 경운기 | 참조형 길이 약 2.3 m | 16,540 / 24,000 | [README](props/tiller/README.md) | [tiller.js](props/tiller/tiller.js) | [tiller.png](references/tiller.png) |
| `village-speaker` | 마을 방송 확성기 | 전봇대 2.2 m · 가로대 1.55 m | 7,032 / 16,000 | [README](props/village-speaker/README.md) | [village-speaker.js](props/village-speaker/village-speaker.js) | [village-speaker.png](references/village-speaker.png) |
| `jangdok` | 장독대 | 참조형 큰 독 약 0.84 m | 7,644 / 20,000 | [README](props/jangdok/README.md) | [jangdok.js](props/jangdok/jangdok.js) | [jangdok.png](references/jangdok.png) |
| `darai` | 빨간 고무 다라이 | 지름 0.80 m · 깊이 0.30 m | 4,624 / 12,000 | [README](props/darai/README.md) | [darai.js](props/darai/darai.js) | [darai.png](references/darai.png) |
| `crt-tv` | 브라운관 TV | 너비 0.70 m · 안테나 포함 약 1.04 m | 4,056 / 18,000 | [README](props/crt-tv/README.md) | [crt-tv.js](props/crt-tv/crt-tv.js) | [crt-tv.png](references/crt-tv.png) |
| `rice-cooker` | 꽃무늬 보온밥솥 | 지름 약 0.32 m · 손잡이 포함 0.37 m | 5,496 / 16,000 | [README](props/rice-cooker/README.md) | [rice-cooker.js](props/rice-cooker/rice-cooker.js) | [rice-cooker.png](references/rice-cooker.png) |
| `stand-fan` | 스탠드 선풍기 | 높이 약 1.2 m · 망 지름 0.62 m | 11,136 / 20,000 | [README](props/stand-fan/README.md) | [stand-fan.js](props/stand-fan/stand-fan.js) | [stand-fan.png](references/stand-fan.png) |
| `rice-dispenser` | 계량 쌀통 | 가로 0.40 m · 높이 0.62 m | 2,946 / 3,000 | [README](props/rice-dispenser/README.md) | [rice-dispenser.js](props/rice-dispenser/rice-dispenser.js) | [rice-dispenser.jpg](references/rice-dispenser.jpg) |
| `yeontan-stove` | 연탄 화덕 | 화덕 높이 0.38 m · 주전자 포함 0.62 m | 4,496 / 8,000 | [README](props/yeontan-stove/README.md) | [yeontan-stove.js](props/yeontan-stove/yeontan-stove.js) | [yeontan-stove.png](references/yeontan-stove.png) |
| `handcart` | 리어카 | 길이 2.1 m · 너비 1.0 m | 5,916 / 9,000 | [README](props/handcart/README.md) | [handcart.js](props/handcart/handcart.js) | [handcart.png](references/handcart.png) |
| `popper` | 뻥튀기 기계 | 가로 1.6 m · 높이 0.95 m | 7,832 / 10,000 | [README](props/popper/README.md) | [popper.js](props/popper/popper.js) | [popper.png](references/popper.png) |
| `hojokban` | [열두 모 호족반](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/hojokban/hojokban.preview.html) | 상판 너비 약 0.46 m | 1,592 / 4,000 | [README](props/hojokban/README.md) | [hojokban.js](props/hojokban/hojokban.js) | [hojokban.png](references/hojokban.png) |
| `najeon-box` | [매화 자개함](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/najeon-box/najeon-box.preview.html) | 너비 약 0.25 m | 1,210 / 4,000 | [README](props/najeon-box/README.md) | [najeon-box.js](props/najeon-box/najeon-box.js) | [najeon-box.png](references/najeon-box.png) |
| `yugi-setting` | [놋주발과 수저](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/yugi-setting/yugi-setting.preview.html) | 주발 지름 약 0.13 m | 2,496 / 5,000 | [README](props/yugi-setting/README.md) | [yugi-setting.js](props/yugi-setting/yugi-setting.js) | [yugi-setting.png](references/yugi-setting.png) |
| `gomusin` | [댓돌 검정 고무신](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/gomusin/gomusin.preview.html) | 한 짝 길이 약 0.25 m | 4,288 / 6,500 | [README](props/gomusin/README.md) | [gomusin.js](props/gomusin/gomusin.js) | [gomusin.png](references/gomusin.png) |
| `dosirak` | [난롯가 양은 도시락](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/dosirak/dosirak.preview.html) | 몸통 너비 약 0.19 m | 5,088 / 8,000 | [README](props/dosirak/README.md) | [dosirak.js](props/dosirak/dosirak.js) | [dosirak.png](references/dosirak.png) |
| `phone-booth` | [공중전화 부스](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/phone-booth/phone-booth.preview.html) | 높이 2.25 m · 가로 0.95 m | 3,520 / 6,000 | [README](props/phone-booth/README.md) | [phone-booth.js](props/phone-booth/phone-booth.js) | [phone-booth.png](references/phone-booth.png) |
| `cargo-bike` | [짐자전거](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/cargo-bike/cargo-bike.preview.html) | 길이 1.85 m · 핸들 높이 1.10 m | 5,684 / 9,000 | [README](props/cargo-bike/README.md) | [cargo-bike.js](props/cargo-bike/cargo-bike.js) | [cargo-bike.png](references/cargo-bike.png) |
| `numeric-pager` | [숫자 삐삐](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/numeric-pager/numeric-pager.preview.html) | 너비 0.065 m · 높이 0.044 m | 1,406 / 1,800 | [README](props/numeric-pager/README.md) | [numeric-pager.js](props/numeric-pager/numeric-pager.js) | [원화](references/numeric-pager.png) |
| `portable-cassette` | [휴대용 카세트와 헤드폰](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/portable-cassette/portable-cassette.preview.html) | 본체 너비 0.12 m · 높이 0.10 m | 3,880 / 4,500 | [README](props/portable-cassette/README.md) | [portable-cassette.js](props/portable-cassette/portable-cassette.js) | [원화](references/portable-cassette.png) |
| `nureongi` | [누렁이와 나무 개집](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/nureongi/nureongi.preview.html) | 개집 가로 0.68 m · 깊이 0.54 m | 4,676 / 8,000 | [README](props/nureongi/README.md) | [nureongi.js](props/nureongi/nureongi.js) | [nureongi.png](references/nureongi.png) |
| `dragonfly` | [갈대 끝 고추잠자리](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/dragonfly/dragonfly.preview.html) | 몸길이 약 0.044 m · 줄기 0.17 m | 3,402 / 4,000 | [README](props/dragonfly/README.md) | [dragonfly.js](props/dragonfly/dragonfly.js) | 모델 렌더로 대신 |
| `butterfly` | [코스모스 위 나비](https://sankim87.github.io/K-3D-Asset/sets/country-yard/props/butterfly/butterfly.preview.html) | 호랑나비 날개 편 너비 약 0.08 m · 꽃 0.18 m | 2,684 / 4,000 | [README](props/butterfly/README.md) | [butterfly.js](props/butterfly/butterfly.js) | 모델 렌더로 대신 |

## 공통 런타임 API

모든 `create*` 함수는 아래 공통 인터페이스를 반환합니다.

```js
const prop = createJangdok({
  proportions: 'reference', // 'reference'(기본값) | 'metric'(게임용 실측 비율)
  idle: true                // 대기 애니메이션 활성화 여부
});

prop.root;          // THREE.Group — 씬에 추가할 최상위 노드
prop.parts;         // 부품별 하위 그룹 맵 (레이캐스트/분해/커스터마이징용)
prop.triangles;     // 생성된 총 삼각형 수
prop.idleEnabled;   // boolean — 대기 동작 on/off 전환
prop.update(dt);    // 매 프레임(초 단위 dt) 호출
prop.playGag();     // 개그/상호작용 1회 재생 (Promise 반환)
prop.dispose();     // geometry, material, texture GPU 자원 해제
```
