# CLAUDE.md — SOL & LUNA 영문 사이트 (lsfp.co.kr)

이 저장소에서 작업하는 Claude 세션용 안내서. 로컬 세션이 쌓아 온 작업 규칙을
옮겨 적은 것이다. 세부 내용은 [docs/guides-handoff.md](docs/guides-handoff.md).

**이 저장소는 공개(public)다.** 내부 지침서 원문, 스킬 원문, 개인정보, 사건
당사자 정보, 계정·크레딧 정보는 커밋하지 않는다.

## 프로젝트
- 법무법인 명(SOL & LUNA)의 영문 사이트. Next.js 16 App Router 정적 사이트,
  React 19, TypeScript. 배포는 Vercel.
- 주 작업은 영문 「Legal Guides」 제작과, 사용자가 주는 범위 한정 지침서 수행.
- 사용자와의 보고·대화는 한국어. 사이트 콘텐츠는 영어.

## 고정 규칙 (사용자가 정한 것)
1. **가이드 1편 = 브랜치 1개 = PR 1개.** 머지는 사용자가 한다. 다음 편은
   사용자가 요청할 때만 시작한다 ("머지했어. N번 진행해줘").
2. **지침서 범위 밖 변경 금지.** 지침서가 "이외 변경 금지"면 눈에 띄는 다른
   문제는 고치지 말고 보고만 한다.
3. **Google Ads 설정은 건드리지 않는다.**
4. **Production 배포는 Preview 보고와 승인 후.**
5. **이미지 생성 비용은 호출 전에 먼저 보고하고 승인받는다.** 비용 확인
   게이트가 뜨지 않고 바로 생성되는 경우가 있었다. 게이트 유무와 무관하게
   "몇 장, 몇 크레딧"을 말하고 "승인"을 받은 뒤 호출한다.
6. 주의(⚠) 표시가 붙은 주제는 **착수 전에 수위를 협의**한다 (아래 대기열).
7. 커밋·PR은 사용자가 요청한 작업 단위로만. main에 직접 커밋하지 않는다.

## 가이드 제작 — 필수 요약
- `english-guide-writer` 스킬이 세션에 있으면 **반드시 먼저 로드**한다. 없으면
  이 문서와 docs/guides-handoff.md의 규칙, 그리고 최근 가이드 본문을 본보기로
  삼는다 (예: `content/guides/bodies/consensual-vs-mediated-divorce.tsx`).
- 본문은 MDX가 아니라 TSX: `content/guides/bodies/{slug}.tsx`. 컴포넌트는
  `components/guide/GuideComponents.tsx` (GuideSummary, GuideToc, Term, Caption,
  Callout, GuideFlow, GuideDeadlines, GuideFaq).
- 등록은 `content/guides/registry.ts` 한 곳. `thumbnail`은 반드시
  `/assets/guides/...`. 해외 거주자용 가이드는 `tags: ['from-abroad']`.
- 편마다 `REVIEW-GUIDES.md`에 `## N. 제목` 섹션을 추가한다: 검증한 조문 표,
  서술 수위, 변호사 확인 요청 항목, 이미지 기록. 삽입 위치는
  `## 갱신 이력 — 2026-10-02` 바로 앞.

### 하드 규칙 (위반 시 발행 금지)
- **판례 인용 금지.** "courts have held", 사건번호 금지. 근거는 법령 조문만.
- **본문 수임 유도·자기 홍보 금지.** 광고는 페이지 말미 CTA 블록 하나뿐.
- **시의성 표현 금지** ("recently", "this year"). 시점이 필요하면
  "as of November 2026" 형식.
- **금액은 원화만.** 달러 환산 금지.
- **외국인 특화 정확성**: SOFA·군 인원 관련 통보·관할은 확정 서술 금지 /
  비자·체류 영향은 관점 수준만 / "외국인도 동일 적용"은 조문 확인 후에만.
- **절차를 해결책처럼 쓰지 않는다.** 내용증명·지급명령·조정 등은 효과와 한계를
  한 문장 안에 함께 쓴다.
- 소액 분쟁 주제는 "변호사가 필요한가" 분기를 둔다.
- from-abroad 가이드는 "What can be done from abroad / what needs you in Korea"
  표가 필수이고, 원격으로 되는 범위를 과장하지 않는다.
- 법령·수치·기한은 **웹 검색으로 검증한 뒤** 쓴다. 검증 못 한 수치는 본문에
  넣지 않고 REVIEW에 사유를 적는다.
- 한 주제 = 한 문서. 같은 검색어를 노리는 신규 편을 만들지 않는다.
- **비유·은유 표현을 쓰지 않는다.** "shield", "falls away" 같은 표현 대신 어느
  규정이 적용되고 어느 규정이 적용되지 않는지를 직접 서술한다. 앞에서 한 설명과
  겹치는 문장은 생략한다. (사용자 지시 2026-12-01)
- **공소청 영문 표기**: 기관은 "Public Prosecution Service (공소청)", 건물·지청은
  "Public Prosecution Service office", 법령은 "Prosecution Service Act (공소청법)"
  (법제처 영문 법령 제명 — "Public"이 없다). "prosecutors' office"와
  "prosecution office"는 쓰지 않는다. 검사 개인은 "prosecutor". 검사는 직접 수사하지
  않으므로 피의자를 조사하거나 직접 묻는 주체로 쓰지 않는다.
  상세는 docs/guides-handoff.md §6.

### 검증 순서
```bash
node scripts/guide-wc.js content/guides/bodies/{slug}.tsx   # 단어 수·문자열 엔티티·이미지 경로
npx next build                                              # 정적 페이지 수가 1 늘어야 함
```
그다음 개발 서버로 페이지를 열어 이미지가 실제로 디코드되는지 확인한다
(`naturalWidth === 1600`). curl로 이미지 경로만 확인하면 본문 `src` 오타를
못 잡는다.

## 대기열 (2026-12-01 기준, 발행 40편)
| # | 주제 | 상태 |
|---|---|---|
| 28 | When Your Visa Is Tied to Your Employer (labor-employment) | ⚠ 착수 전 수위 협의 필수 |
| 36 | Criminal Records: What Stays (criminal-defense) | 보류 — 협의 후 착수 |
| 37 | Divorce and Marriage-Based Residency (divorce-family-law) | 보류 — 협의 후 착수 |
| — | 상속 분야 전체 | **작성 금지** — 상속 허브 페이지 미게시. 우산 페이지 상속 행도 /contact 링크만 유지 |
| — | USFK·SOFA 허브의 수행 경험 문장 | 대기 — 미군 법무실 확인 후 사용자의 별도 지시로만 반영. 지금은 화면에 나오지 않는 주석 자리만 있다 |

USFK·SOFA 축(허브 `/usfk-sofa-legal-matters-korea` + 가이드 #40~#43, 태그
`usfk-sofa`)은 2026-12-01에 발행을 마쳤다. 다음 신규 편은 #44부터.

번호 체계와 원본 표는 `REVIEW-GUIDES.md` 맨 끝 "발행 예정 가이드". 사용자의
"N번 진행해줘"는 그 번호를 가리킨다.

## 사이트 전역 주의
- 상담료·요금 표기의 단일 소스는 `constants.ts`의 `CONSULTATION`과
  `components/ConsultationFees.tsx`. 요금 문구는 항상 여기부터 고친다.
- 전화 클릭 추적은 전역 `PhoneClickTracker`가 맡는다. 링크별 핸들러를 달지 않는다.
- 상담 폼은 EmailJS에 `message_body` 하나로 본문을 조립해 보낸다. 레거시 변수
  (from_name, from_email, from_phone, matter_type)는 제목·회신 주소에 쓰이므로
  삭제하지 않는다.
- 저자 표기는 "Chulho Choi". `/blog`는 `/guides`로 301.
- 형사 콘텐츠는 2026-10-02 시행 수사·기소 분리 체제를 전제로 쓴다
  (docs/guides-handoff.md §6).

## 환경
- `.env`는 저장소에 없다. 필요한 변수 이름은 `.env.example`. 값이 없어도
  빌드와 가이드 검증은 된다 (상담 폼 전송과 GA만 동작하지 않음).
- 개발 서버: `npm run dev` (포트 3000). `.claude/launch.json`에 등록돼 있다.
