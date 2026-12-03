# Set 02 · 시골 동네·읍내 시장 (Village & Market)

1980–90년대 *검정 고무신* 감성의 시골 마을 마당과 읍내 시장 건물·장소 **10종**을 순수 Three.js 절차적 지오메트리 및 다중 채널 PBR(Sobel 노멀 맵 + 거칠기 + 요철) 재질로 구현한 세트입니다.

- **라이브 동네·시장 쇼케이스**: https://sankim87.github.io/K-3D-Asset/sets/village-market/
- **전체 컬렉션 포털**: https://sankim87.github.io/K-3D-Asset/

| 낮 햇살 전체 배치 | 노을 분위기 · 점등 | 시골 마당(Set 01) 소품 합동 배치 |
| :---: | :---: | :---: |
| ![시골 동네 낮 전경](renders/village-overview.webp) | ![시골 동네 노을 전경](renders/village-sunset.webp) | ![시골 마당 소품 합동 배치](renders/village-with-props.webp) |

## 세트 요약 지표

- **장소 수**: 10종 (총 `30,590 △`, 전 에셋 예산 이하)
- **지표면 접지**: 전 에셋 `y = 0` 기준 접지 (`checkGround()` 검증 완료)
- **질감 및 셰이딩**: `surfaces.js`의 Sobel 탄젠트 공간 노멀 맵과 `workshop.js`의 `plasterPbr`, `woodPbr`, `slateRoofPbr`, `brickPbr`, `tilePbr`, `stoneWallPbr`, `tarpPbr`, `galvMetalPbr` 적용, `studio.js`의 `RoomEnvironment` PMREM + 3점 조명 + 높이장 기반 접지 그림자(`makeContactShadow`) 적용
- **야간·노을 대응**: 모든 창문·간판등·가로등·회전등·알전구 재질이 `root.userData.nightLights`에 등록되어 노을 모드 전환 시 자동 점등
- **Set 01 연동**: 상단 `[시골마당 소품 불러오기]` 버튼으로 [Set 01 · 시골 마당](../country-yard/README.md) 소품 24종을 할머니 마당·툇마루·시장 길가에 실시간 합동 배치 가능

## 파일 구성

- [index.html](index.html) / [gallery.js](gallery.js) / [gallery.css](gallery.css) — 마을 전체 및 개별 건물 인터랙티브 3D 뷰어 (`연출!`, `노을 분위기`, `부품 펼치기`, `대기 동작`, `시골마당 소품 불러오기`, 부품 클릭 라벨)
- [catalog.js](catalog.js) — 10종 메타데이터, 구역(`시골 마당` / `읍내 시장`), 삼각형 예산, 마을 배치 좌표
- [studio.js](studio.js) — ACES Filmic 3점 스튜디오·노을 조명, 높이장 기반 접지 그림자(`makeContactShadow`), 건물별 카메라 각도
- [buildings/workshop.js](buildings/workshop.js) — 건축 지오메트리 빌더(`corrugatedRoof`, `saggingRoof`, `gablePrism`, `signBoard`, `windowUnit`, `checkGround`, `setup`)
- [buildings/surfaces.js](buildings/surfaces.js) — Sobel 노멀 맵(`buildNormalFromRelief`) 및 512px 절차적 PBR 생성기
- `renders/` — `village-overview.webp`, `village-sunset.webp`, `village-with-props.webp` 및 10종별 `-model.webp`, `-action.webp`
- `vendor/` — 오프라인(`file://`) 및 독립 실행용 Three.js + `local-preview.js` 번들

## 건물 및 장소 목록 (개별 사용 바로가기)

| ID | 이름 | 구역 | 규격 | 삼각형 / 예산 | 개별 문서 | JS 모듈 |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `grandma-house` | 할머니 슬레이트집 | 시골 마당 | 6.4 × 3.45 × 4.6 m | 3,196 / 8,000 | [README](buildings/grandma-house/README.md) | [grandma-house.js](buildings/grandma-house/grandma-house.js) |
| `stone-gate` | 돌담과 철대문 | 시골 마당 | 5.6 × 2.35 × 0.85 m | 4,398 / 5,000 | [README](buildings/stone-gate/README.md) | [stone-gate.js](buildings/stone-gate/stone-gate.js) |
| `village-pump` | 마을 평상과 작두펌프 | 시골 마당 | 4.4 × 3.25 × 3.4 m | 2,994 / 6,000 | [README](buildings/village-pump/README.md) | [village-pump.js](buildings/village-pump/village-pump.js) |
| `general-store` | 만물상회 (구멍가게) | 읍내 시장 | 5.2 × 3.65 × 4.2 m | 2,974 / 8,000 | [README](buildings/general-store/README.md) | [general-store.js](buildings/general-store/general-store.js) |
| `barbershop` | 삼거리 이발관 | 읍내 시장 | 4.4 × 3.85 × 3.8 m | 3,684 / 7,000 | [README](buildings/barbershop/README.md) | [barbershop.js](buildings/barbershop/barbershop.js) |
| `rice-mill` | 떡방앗간 | 읍내 시장 | 5.4 × 4.15 × 4.4 m | 3,160 / 7,500 | [README](buildings/rice-mill/README.md) | [rice-mill.js](buildings/rice-mill/rice-mill.js) |
| `market-stall` | 오일장 좌판 천막 | 읍내 시장 | 3.6 × 2.85 × 2.4 m | 3,622 / 5,500 | [README](buildings/market-stall/README.md) | [market-stall.js](buildings/market-stall/market-stall.js) |
| `market-arch` | 읍내시장 입구 아치 | 읍내 시장 | 6.8 × 4.65 × 1.15 m | 3,306 / 5,000 | [README](buildings/market-arch/README.md) | [market-arch.js](buildings/market-arch/market-arch.js) |
| `video-rental` | [은하비디오](https://sankim87.github.io/K-3D-Asset/sets/village-market/buildings/video-rental/video-rental.preview.html) | 읍내 시장 | 정면 폭 4.2 m · 지붕 높이 3.2 m | 1,654 / 8,000 | [README](buildings/video-rental/README.md) | [video-rental.js](buildings/video-rental/video-rental.js) |
| `bus-stop` | 시골 버스 정류장 | 읍내 시장 | 2.85 × 2.40 × 1.35 m | 1,602 / 5,000 | [README](buildings/bus-stop/README.md) | [bus-stop.js](buildings/bus-stop/bus-stop.js) |

## 공통 런타임 API

모든 `create*` 함수는 Set 01과 호환되는 동일한 인터페이스를 반환합니다.

```js
import * as THREE from 'three';
import { createGrandmaHouse } from './sets/village-market/buildings/grandma-house/grandma-house.js';

const building = createGrandmaHouse({ idle: true });
scene.add(building.root);

// 매 프레임 호출 (대기 동작 및 연출 애니메이션 갱신)
function animate(dt) {
  building.update(dt);
}

// 연출(개그/상호작용) 1회 실행 — 완료 시 Promise 반환
await building.playGag();

// 야간·노을 점등 전환 예시
for (const l of building.root.userData.nightLights) {
  l.material.emissive.copy(l.duskColor);
  l.material.emissiveIntensity = l.duskIntensity;
}

// GPU 자원 해제
building.dispose();
```
