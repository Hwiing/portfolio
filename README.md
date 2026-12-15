# HWIING 포트폴리오

AI·ML 프로젝트와 실제 서비스를 소개하는 Vue·TypeScript 포트폴리오. 노란색 테마와 서비스 로고 중심의 프로젝트 목록을 제공합니다. 마루부리 폰트를 직접 제공하며 GitHub Pages에 배포합니다.

| 페이지      | 내용                              | 경로                   |
| ----------- | --------------------------------- | ---------------------- |
| 메인        | 프로젝트 검색·서비스 로고       | `/#/`                  |
| 모두의마블 | 시즌제 밸런스·치장 경제·리스크·KPI 7개 섹션 제안서 | `/#/games/modoo-marble` |
| 자연어 검색 | 학습 과정·실험 지표·운영 화면 1장 | `/#/projects/dongne`   |
| 손글씨 인식 | 모델 개선·실험 지표·운영 화면 2장 | `/#/projects/nonhee`   |
| 정보 구조화 | 구현 과정·실험 지표·화면 캡처     | `/#/projects/evidence` |
| 선박 식별   | 피처 설계·검색과 랭킹 실험 결과   | `/#/projects/vessel`   |

<https://hwiing.github.io/portfolio/>

## 실행

Node.js 24 권장. 테스트는 Node의 TypeScript type stripping을 사용합니다.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

로컬 주소의 `/portfolio/`에 접속합니다. Hash 라우터로 상세 URL 직접 접속·새로고침을 지원합니다. `main` 푸시 후 `.github/workflows/deploy-pages.yml`이 타입 검사·빌드·GitHub Pages 배포를 실행합니다.

상세페이지는 문제 정의 → 구현 과정 → 실험 결과 순서입니다. 동네클라우드와 논희는 사용자가 제공한 실제 서비스 캡처를 사용하며, 이미지를 누르면 원본을 볼 수 있습니다. 기능 체험과 iframe은 상세페이지에서 제거했습니다. 페이지 이동은 스크롤 애니메이션 없이 즉시 전환합니다.

상세페이지의 구간 이동 버튼은 제거했으며, 로고·검색창과 프로젝트 메뉴는 스크롤 중에도 상단에 함께 고정됩니다.

실험 결과에는 핵심 지표와 프로젝트별 모델 구조도 하나를 표시합니다. 기존 실험 선택 탭과 비교표는 화면에서 제거했습니다. 구조도는 입력·모델 내부 단계·출력을 연결하며 모바일에서는 세로로 배치합니다.

## 수정 위치

- `src/data/projects.ts`: 프로젝트 소개와 구현 과정.
- `src/data/research.ts`: 실제 연구 지표·평가 조건·원문 링크.
- `src/data/modelStructures.ts`: 프로젝트별 모델 구조와 학습·피처 설명.
- `src/components/ModelStructure.vue`: 반응형 모델 구조도.
- `src/lib/`: 브라우저에서 실행되는 검색·CER·근거 선택·선박 매칭.
- `showcases/`: 세 서비스의 기존 프론트 컴포넌트와 브라우저 예시 데이터 연결.
- `public/screenshots/`: 서비스 화면 및 선박 매칭 화면 캡처.
- `public/service-assets/`: 메인 카드에 표시하는 서비스별 원본 로고. HarborAI는 텍스트 워드마크로 표시합니다.
- `public/covers/`: 이전에 사용한 프로젝트별 포스터 원본.
- `src/components/ServiceExperience.vue`: 서비스 화면 iframe과 별도 화면 링크.
- `src/components/demos/`: 검색·CER·구조화 비교와 선박 매칭 UI.
- `src/components/ResearchResults.vue`: 핵심 실험 지표·모델 구조도.
- `src/style.css`: 공통 레이아웃.
- `src/screens.css`: 화면 썸네일·상세 문단·연두색 소제목 강조와 글자 대비.
- `src/experience.css`: 체험과 지표 화면.

이전에 구현한 목업 체험 소스는 보관하지만 상세페이지에서는 불러오지 않습니다. [지표 출처와 체험 범위](docs/research-sources.md)에 저장소 커밋·파일·평가셋·한계를 기록했습니다.

## 글꼴

네이버 마루부리 Regular·Bold 원본 WOFF2를 `public/fonts/`에서 제공합니다. [원 배포처](https://hangeul.naver.com/font), [라이선스](public/fonts/OFL.txt). 기존 `maruburi.zip`은 보존하고 Git에서 제외했습니다.
- `src/views/GameProposalView.vue`: 모두의마블 게임 사업 제안서, 턴별 복리 확률 그래프와 목차 이동.
- `src/data/gameProposal.ts`: 현황 사례·스킬 확률·KPI·복리 계수·치장·로드맵. 공개 자료 및 사용자 제공 사례와 설계 가정을 구분한 편집 근거는 `docs/game-proposal-evidence.md`에 기록합니다.
- `src/data/gameObservations.ts`: 사용자가 제공한 연속 20경기 집계·추가 리그 4경기·화면 분석 3경기. 표본을 구분해 표시하며, 잔여 턴과 개인 행동 횟수를 혼용하지 않습니다.
- `src/proposal.css`: 메인 게임 분석서 배너와 반응형 제안서 레이아웃.
