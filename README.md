# 🐻 숨겨진 곰을 찾아줘~

<p align="center">
  <strong>초록 숲과 사진 속에 꼭꼭 숨어 있는 곰을 찾아보세요!</strong><br/>
  타일을 하나씩 열어보거나, 사진을 자세히 살펴보며 숨은 곰을 발견하는 미니게임입니다.
</p>

<p align="center">
  <a href="https://jinn-0901.github.io/hidden-bear/"><img src="https://img.shields.io/badge/PLAY-GitHub%20Pages-2f6b45?style=for-the-badge&logo=github" alt="Play on GitHub Pages"/></a>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18"/>
  <img src="https://img.shields.io/badge/Firebase-Authentication%20%7C%20Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase"/>
</p>

---

## 🌲 게임 소개

**숨겨진 곰을 찾아줘~**는 두 가지 방식으로 곰을 찾는 브라우저 게임입니다.

| 모드 | 플레이 방법 |
|:--|:--|
| 🌿 **타일 탐색** | 숲 타일을 하나씩 눌러 곰을 찾습니다. 곰과의 거리에 따라 힌트가 달라집니다. |
| 📷 **사진 찾기** | 실제 숲 배경 사진을 살펴보고 사진 속에 숨겨진 곰의 위치를 찾아냅니다. |

## ✨ 주요 기능

- **두 가지 게임 모드** — 타일 탐색과 사진 속 숨은 곰 찾기를 전환할 수 있습니다.
- **단계별 난이도** — 타일 모드는 단계가 올라갈수록 탐색 영역이 커집니다.
- **시간 제한** — 제한 시간 안에 곰을 찾아야 합니다.
- **점수 시스템** — 남은 시간, 시도 횟수, 진행 단계 등을 반영합니다.
- **글로벌 랭킹** — Firebase 계정으로 로그인하고 최고 점수를 기록할 수 있습니다.
- **개인 최고 기록** — 브라우저의 로컬 저장소에 최고 점수를 보관합니다.
- **입장 인증** — 서버에서 입장 비밀번호를 확인한 뒤 게임에 접근합니다.

## 🕹️ 플레이 방법

1. 게임 페이지에 접속하고 입장 비밀번호를 입력합니다.
2. 원하는 게임 모드를 선택합니다.
3. 타일을 누르거나 사진 속 위치를 눌러 곰을 찾습니다.
4. 곰을 발견하면 점수를 확인하고 다음 단계에 도전합니다.
5. 글로벌 랭킹에 기록하려면 계정을 등록하거나 로그인합니다.

## 🧰 기술 스택

| 구분 | 사용 기술 |
|:--|:--|
| 화면 | HTML, CSS, React 18 |
| 인증 및 데이터 | Firebase Authentication, Cloud Firestore |
| 입장 인증 및 이미지 제공 | Express 기반 별도 서버 |
| 배포 | GitHub Pages |
| 사진 리소스 | 서버의 이미지 에셋 |

## 📁 프로젝트 구조

```text
hidden-bear/
├── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   └── firebase.js
└── firestore.rules
```

## ⚙️ 설정 및 배포

### 1. 저장소 준비

이 저장소를 Fork하거나 Clone한 뒤 GitHub Pages를 활성화합니다.

### 2. Firebase 설정

Firebase 프로젝트에서 Authentication과 Cloud Firestore를 활성화하고, `src/firebase.js`에 프로젝트 설정을 입력합니다.

### 3. Firestore 보안 규칙

저장소의 `firestore.rules` 내용을 Firebase Console의 **Firestore Database → Rules**에 적용하고 Publish합니다. GitHub 파일을 수정하는 것만으로 Firebase 규칙이 자동 배포되는 것은 아닙니다.

### 4. 서버 연결

프론트엔드는 다음 API 서버를 사용합니다.

- `https://hidden-bear-server.onrender.com`

서버 배포와 사진 에셋 설정은 [hidden-bear-server 저장소](https://github.com/jinn-0901/hidden-bear-server)를 참고하세요.

## 🖼️ 사진 모드 에셋

사진 모드를 사용하려면 서버 저장소의 `assets/` 폴더에 다음 파일이 필요합니다.

- `forest-background.jpg` — 곰이 없는 숲 배경 이미지
- `bear-overlay.png` — 투명 배경의 곰 이미지

사진 에셋이 서버에 준비되지 않았다면 사진 모드 이미지 요청이 실패할 수 있습니다.

## 🔐 보안 안내

- 게임 입장 인증은 별도 Express 서버에서 처리합니다.
- Firebase 클라이언트 설정은 프론트엔드에 포함되므로 Firestore 보안 규칙을 반드시 적용해야 합니다.
- 현재 점수는 클라이언트에서 계산해 제출합니다. 따라서 서버가 게임 플레이 전체를 검증하는 완전한 부정행위 방지 시스템은 아닙니다.

---

<p align="center">
  <strong>🐾 숲속 어딘가에 곰이 숨어 있어요. 잘 찾아보세요!</strong>
</p>
