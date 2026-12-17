---
name: signal-deck
description: >
  Signal 프레젠테이션 디자인 시스템으로 발표 덱(PDF, HTML, PPTX)을 만든다.
  발표자료, 덱, 슬라이드, 장표, 사내 공유 자료, 세미나 자료를 만들거나 고칠 때 쓴다.
  한국어 문체(합니다체)와 Pretendard 폰트, 1920×1080 다크/라이트 토큰을 적용한다.
---

# Signal 덱

이 스킬은 이 레포(signal-deck)를 그대로 쓴다. 레포 위치는 이 SKILL.md가 있는 폴더다. 스킬 폴더가 심볼릭 링크라면 링크가 가리키는 실제 폴더에서 명령을 실행한다.

## 시작 전에 읽을 것

1. `AGENTS.md`: 출력 형식 고르기와 작업 순서
2. `docs/DESIGN_SYSTEM.md`: 토큰, 그리드, 템플릿 5종, 폰트
3. `docs/UX_WRITING_SYSTEM.md`: 한국어 문체와 용어
4. 직접 만드는 HTML 덱이면 `docs/HTML_DECK_PATTERNS.md`

## 출력 형식 고르기

| 요청 | 방법 |
| --- | --- |
| 반복 가능한 브리핑 PDF | `decks/<이름>/brief.md` 작성 후 `npm run build -- --input decks/<이름>` |
| 영상, 흐름도, 단계 등장이 필요한 발표 | `docs/HTML_DECK_PATTERNS.md`를 따라 HTML을 직접 작성 |
| 편집 가능한 PowerPoint | `vendor/ppt-master/AGENTS.md`를 읽고 그 워크플로를 따름 |

## brief.md 규칙

- `#` 제목 하나, 선택적인 도입 문단, 그 뒤 `##` 섹션
- 글머리 목록은 cards, 번호 목록은 process, `![캡션](assets/파일.png)`는 image 슬라이드가 된다
- 제목은 완결된 문장으로 쓰고 합니다체를 쓴다
- 테마는 기본 dark, 라이트가 필요하면 콘텐츠 계약의 `meta.theme`을 `light`로 둔다

## 폰트

Pretendard Variable을 웹폰트로 불러온다(`tokens.json`의 `type.family`, `type.webfont`). 렌더러와 PDF 내보내기는 이미 적용돼 있다. 직접 만드는 HTML 덱은 `docs/HTML_DECK_PATTERNS.md`의 폰트 절에 있는 `<link>`를 넣는다. 새 글꼴이나 임의 색을 추가하지 않는다.

## 다른 AI 도구에서 쓸 때

Claude Code가 아닌 도구(예: ChatGPT)에서는 이 파일이 자동으로 불러와지지 않는다. 대화를 시작할 때 "SKILL.md와 AGENTS.md를 읽고 그 순서대로 덱을 만들어줘"라고 지시한다.

## 끝내기 전에

- `npm run check:system`
- PDF를 만들었으면 결과 PDF의 첫 장과 한글이 많은 장을 열어 글꼴과 줄바꿈을 확인한다
- 시스템 자체를 바꿨으면 `npm run gallery`로 갤러리를 다시 만들고 `docs/DESIGN_SYSTEM.md`를 갱신한다
