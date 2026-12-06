# The Next Wave News

맥북에서 처음 시작하는 방법

## 1. 준비물 설치 (처음 한 번)
터미널(응용 프로그램 → 유틸리티 → 터미널)을 열고 차례로 진행합니다.

1. **Node.js**: https://nodejs.org 에서 LTS 버전을 받아 설치합니다. (22.23.4 이상이면 됩니다)
   설치 후 확인: `node -v`
2. **Git**: 터미널에 `git --version`을 입력합니다. 설치 창이 뜨면 "설치"를 누릅니다.
3. **Claude Code**:
   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```
   터미널을 새로 열고 `claude --version`으로 확인합니다.

## 2. 프로젝트 열기
1. 받은 `thenextwavenews.zip`을 원하는 위치(예: `문서`)에 풀어 둡니다.
2. 터미널에서 그 폴더로 이동합니다.
   ```bash
   cd ~/Documents/thenextwavenews
   ```
3. 패키지를 설치하고 사이트를 미리 봅니다.
   ```bash
   npm install
   npm run dev
   ```
   브라우저에서 http://localhost:4321 을 엽니다. 끄려면 터미널에서 `Ctrl + C`.
4. Claude Code를 실행합니다.
   ```bash
   claude
   ```
   처음 실행하면 브라우저에서 Claude 계정으로 로그인합니다. Claude Code는 `CLAUDE.md`를 자동으로 읽고 프로젝트 규칙을 압니다.

## 3. 첫 번째 요청 예시
Claude Code에 이렇게 말하면 됩니다.

> CLAUDE.md의 "남은 할 일" 첫 항목부터 진행하자. GitHub 저장소를 만들고 push한 다음, Netlify 연결 방법을 단계별로 알려줘.
