# 누렁이와 개집 (`nureongi`)

- **세트**: [시골 마당 (Country Yard)](../../README.md) · 3차 추가 소품
- **규격**: 개집 가로 `0.68 m` · 깊이 `0.54 m` · 마루 높이 `0.68 m` · 누렁이 앉은키 약 `0.48 m`
- **삼각형 / 예산**: `4,676 / 8,000 △` (`checkGround` 최소 y `0.000 m` 검증 완료 · 무그림자 레퍼런스 대비 전체 실루엣 IoU `83.3%` aligned / `79.9%` raw)
- **강조색**: 누렁이 황토색 `#C99A55`
- **의존성**: `three`, `../workshop.js`, `../surfaces.js`
- **3D 미리보기**: [nureongi.preview.html](nureongi.preview.html)

## 레퍼런스 및 3D 렌더

| 레퍼런스 원화 | 3D 모델 (정면) | 개그 액션 | 측면 · 후면 |
| :---: | :---: | :---: | :---: |
| ![누렁이와 개집 레퍼런스](../../references/nureongi.png) | ![누렁이와 개집 3D 모델](../../renders/nureongi-model.webp) | ![누렁이와 개집 개그](../../renders/nureongi-action.webp) | ![측면](../../renders/nureongi-side.webp) ![후면](../../renders/nureongi-back.webp) |

## 제작 디테일

1. 아치형 출입구(`buildGableWall`)와 4단 측면 판자(`timber`, `age 0.45~0.58`, `flatShading: true`), 내부 지푸라기(16가닥), 살짝 기울어진 "누렁이" 나무 명패로 시골 개집(`house`)을 구성했습니다.
2. 녹이 자연스럽게 번진 골판 함석 지붕(`roof`, `zinc`, `age 0.56`)의 오른쪽 판을 분리해 짖을 때마다 덜컹거리도록 구성했습니다.
3. 누렁이(`dog`)는 세트 스타일에 맞춘 각면 로우폴리(Z축 연속 스컬프팅 두상·미간 스톱·테이퍼 주둥이·유광 검은 눈·웃는 입매·반접힘 진갈색 귀 `#5c3c24`·황토색 체모 `#ca842e`·V자 크림 가슴 턱받이와 발목 양말·평면 접지 앞뒷발 `#e8d5aa`·투톤 C자 꼬리)로 조형했습니다.
4. 목 관절(`head`), 숨겨진 분홍 혀를 포함한 턱 관절(`jaw`), 양쪽 귀 뿌리(`earL`, `earR`), 360° 회전 시에도 지면 위에 뜨는 꼬리 뿌리(`tail`)를 각각 피벗으로 나누었습니다.
5. 버건디 목줄(`collar`, `#8f3834`)의 D링에서 개집 우측 앞 기둥 철제 아이볼트(`0.342, 0.150, 0.232`)까지 U자로 늘어지는 13개 철제 고리 사슬(`chain`)을 실시간 곡선으로 연결했습니다.
6. 앞쪽에는 찌그러짐이 들어간 사다리꼴 14각 양은 밥그릇(`bowl`, `zinc`, `age 0.44`)과 흩뿌려진 흰쌀밥 알갱이 14톨을 배치했습니다.

## 동작

- **대기 동작** (`idleWeight` 연동): 몸통 숨쉬기(y ±1.5%, `0.4 Hz`), 꼬리 살랑임(±0.12 rad, `1.2 Hz`), 서로 다른 주기의 한쪽 귀 쫑긋(`3.4초` / `4.7초`), 고개 둘러보기(±0.08 rad, `6초`)가 재생됩니다.
- **개그 타임라인 (`2.8초`)**:
  1. `0.00~0.30초`: 고개를 0.1 rad 숙이고 몸을 낮추며 꼬리를 멈춥니다.
  2. `0.30~0.55초`: 양 귀를 0.35 rad 쫑긋 세우고 꼬리를 감아 올립니다.
  3. `0.55~1.60초`: 꼬리가 프로펠러처럼 초당 4바퀴로 돌며 세 번 짖고(`jaw` 0.45 rad 개방·음파 고리 3개 발사·점프 높이 0.55배 감쇠), 개집과 들뜬 함석 지붕이 함께 들썩이며 첫 번째 짖음에 양은 밥그릇이 `0.08 m` 뛰어 착지 시 `-8%` 스쿼시됩니다.
  4. `1.60~2.20초`: 꼬리가 `spring` 탄성으로 반 바퀴 반동 후 감속하고 사슬이 출렁입니다.
  5. `2.20~2.65초`: 고개를 갸웃했다 정면으로 돌아오고 음파 고리가 사라집니다.
  6. `2.65~2.80초`: 완전한 정지 자세로 복귀합니다.

## 주요 파츠 (`api.parts`)

`house, roof, nameplate, dog, body, legs, collar, head, jaw, earL, earR, tail, chain, bowl, rings`

## 사용법

```js
import * as THREE from 'three';
import { createNureongi } from './sets/country-yard/props/nureongi/nureongi.js';

const prop = createNureongi();
scene.add(prop.root);

function animate(dt) {
  prop.update(dt);
}

await prop.playGag();
prop.dispose();
```
