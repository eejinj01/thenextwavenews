# The Next Wave News — 프로젝트 안내 (Claude Code용)

KHORD LLC의 미디어 브랜드. 한국과 미국 사이의 Brands · Creators · Commerce 소식을 영어로 다루는 뉴스 사이트.
운영자: 장이진 대표 (KHORD LLC). 대화는 한국어, 사이트와 기사는 영어.

## 스택
- Astro 7 정적 사이트 (`astro.config.mjs`, site = https://thenextwavenews.com)
- 기사: `src/content/articles/*.md` (스키마: `src/content.config.ts`)
- 배포: Netlify (GitHub 저장소 연결 → push하면 자동 빌드, 설정은 `netlify.toml`)
  - GitHub: `eejinj01/thenextwavenews` (Private). 이 맥북은 저장소 전용 배포 키 `~/.ssh/thenextwavenews_deploy`로 push (저장소 git config `core.sshCommand`에 설정됨)
  - Netlify 프로젝트: `thenextwavenews` (https://thenextwavenews.netlify.app), `main` push 시 자동 공개
  - 도메인: Hostinger 등록·DNS 관리. A `@` → 75.2.60.5, CNAME `www` → thenextwavenews.netlify.app. HTTPS는 Netlify(Let's Encrypt) 자동
- 예산 0원 원칙: 유료 서비스·외주 없이 무료 플랜 안에서 해결한다.

## 명령
- `npm install` — 처음 한 번
- `npm run dev` — http://localhost:4321 에서 미리보기
- `npm run build` — 배포 전 반드시 통과 확인

## 페이지 구조
- `/` 첫 화면 (마스트헤드 + 메인 기사 + 분야별 최신 3건 + 뉴스레터)
- `/brands/`, `/creators/`, `/commerce/` 분야별 목록
- `/news/<slug>/` 기사 페이지 (slug = 파일명에서 날짜를 뺀 부분). 바이라인 "By The Next Wave desk"는 `/about/desk/`로 링크, 발행 날짜·시각(미국 동부 시간, EST/EDT) 표시
- `/about/` 소개와 편집 원칙(주소 포함), `/about/desk/` 저자(데스크) 페이지
- `/subscribed/` 뉴스레터 구독 직후 안내 페이지 (noindex, 사이트맵 제외. beehiiv 구독 완료 후 이동 주소로 쓴다)
- 연락처(`SITE.contact`)와 주소(`SITE.offices`)는 `src/lib.ts` 한 곳에서 관리 → 푸터·About·데스크 페이지에 반영
- `/rss.xml`, `/sitemap-index.xml`(전체), `/news-sitemap.xml`(Google 뉴스용, 최근 48시간 기사만. 빌드 시점 기준이라 push할 때마다 갱신), `/robots.txt`(두 사이트맵 주소)
- 자동 생성 이미지: `/og/<slug>.png`, `/og/default.png`(공유 이미지), `/favicon-48|96|144|192.png`(`public/favicon.svg`에서 생성)

## 검색엔진용 구조화 데이터
- 기사: NewsArticle JSON-LD (headline, datePublished, dateModified, image, author=데스크, publisher). `src/pages/news/[slug].astro`
- 첫 화면: WebSite JSON-LD. 공통 값(시간대, 데스크 이름, publisher)은 `src/lib.ts`의 `SITE`, `PUBLISHER`
- 시간대는 **미국 동부 시간(America/New_York)으로 통일**한다. 기사 `date`/`updated`도 동부 시간으로 쓰고, 사이트도 `SITE.tz`로 동부 시간(EST/EDT)을 표시한다. 날짜는 모두 시간대 포함 ISO 8601로 출력된다

## 기사 파일 규칙
파일명: `YYYY-MM-DD-짧은-영문-slug.md` (예: `2026-12-06-tariff-check.md`). slug는 사이트 전체에서 겹치면 안 된다. 파일명 날짜는 `date`의 동부 시간 날짜와 맞춘다. `date`에는 실제로 사이트에 공개되는 시각을 쓴다(지어내지 않는다).

```md
---
title: "헤드라인 (영어, 문장형 대소문자)"
dek: "한 문장 요약"
beat: brands        # brands | creators | commerce
date: "2026-12-06T09:00:00-05:00"   # 발행 시각, 미국 동부 시간. 겨울(EST) -05:00, 여름(EDT, 3월 둘째 일요일~11월 첫 일요일) -04:00. 따옴표 + 시각 + 시간대 필수 (없으면 빌드 실패)
# updated: "2026-12-07T10:30:00-05:00"  # 정정·수정 시각 (있을 때만)
lead: false         # 첫 화면 메인 기사는 하루에 하나만 true
draft: false        # true면 사이트에 안 나옴 (검토 대기)
sponsored: false    # 유료 협찬이면 true → 'Paid partnership' 표시
disclosure: ""      # KHORD 고객사·파트너 관련 기사면 관계를 적는다
sources:
  - title: "매체명: 기사 제목 (날짜)"
    url: "https://..."
---

본문 3~6문단. 소제목은 `## Why it matters` 처럼 쓴다.
```

## 편집 원칙 (반드시 지킬 것)
1. 모든 사실·수치는 `sources`에 링크한 출처에 실제로 있어야 한다. 확인 못 한 내용은 쓰지 않는다.
2. 출처 문장을 그대로 옮기지 않는다. 직접 인용은 15단어 미만, 출처당 한 번까지.
3. 출처가 하나뿐인 주장은 "according to ..." 식으로 출처를 본문에 밝힌다.
4. 날짜는 기사 날짜 기준으로 정확히 쓴다. 미래 예측·과장 금지.
5. 협찬·KHORD 관련 기사는 `sponsored` / `disclosure`로 반드시 표시한다.
6. 정정은 본문을 고치고 `updated` 시각(따옴표, 시간대 포함)과 끝에 정정 메모를 단다.

## 디자인
- 코발트 `#1438d6` 띠, 흰 바탕, 검정 글자. 분야 색: Brands 코랄 `#ff5a3c`, Creators 하늘 `#8fd3ff`, Commerce 라임 `#d4f25c`.
- 글꼴: Archivo(제목·UI) + Newsreader(본문). 공통 스타일은 `src/styles/global.css`.
- 라이트/다크 모드 모두 읽혀야 하고, 폭 360px 휴대폰에서도 가로 스크롤이 생기면 안 된다.

## 남은 할 일 (순서대로)
- [x] GitHub 저장소 만들고 push → Netlify에서 저장소 연결 → thenextwavenews.com 도메인 연결 (2026-12-07)
- [x] beehiiv 가입 후 `src/components/Newsletter.astro`의 임시 폼을 beehiiv 구독 폼으로 교체 (2026-12-07, 폼 ID는 컴포넌트의 `BEEHIIV_FORM`, 유입 경로 추적 스크립트는 `Base.astro` 끝)
- [ ] beehiiv에서 newsletter@thenextwavenews.com 발신 주소가 무료 플랜에서 되는지 확인
- [x] 기사 공유 이미지(OG 이미지) 만들기 (2026-12-07, 빌드 때 `src/og.ts`가 `/og/<slug>.png` 자동 생성)
- [ ] 매일 기사 3건 자동화: drafts 브랜치에 기사 추가 → Netlify 미리보기로 검토 → main에 합치면 공개
- [ ] 매주 월요일 뉴스레터 초안 자동화
