# 🐻 숨겨진 곰을 찾아줘~

초록 숲과 곰 사진 곳곳에 숨어 있는 곰을 찾아보는 브라우저 미니게임입니다.

<p align="center">
  <a href="https://jinn-0901.github.io/hidden-bear/"><img src="https://img.shields.io/badge/PLAY-GitHub%20Pages-2f6b45?style=for-the-badge&logo=github" alt="게임 플레이"/></a>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18"/>
  <img src="https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase"/>
</p>

## 🎮 게임 모드

### 싱글 플레이
| 게임 | 방법 |
|:--|:--|
| 타일 속 곰 찾기 | 숲 타일을 열고 온도 힌트와 근접 콤보를 활용해 곰을 찾습니다. |
| 사진 속 곰 찾기 | 숲 사진에 숨겨진 곰 세 마리를 제한 시간 안에 찾습니다. |
| 움직이는 숲속 곰 | 움직이는 곰을 다섯 라운드 동안 찾아냅니다. |
| 곰의 그림자 찾기 | 숲 사진 속 곰 모양 그림자를 찾아냅니다. |
| 가짜 곰 찾기 | 여러 곰 사진 중 다른 곰 한 마리를 찾아냅니다. |
| 곰 순간 포착 | 곰이 나타나는 순간을 눌러 다섯 라운드를 성공합니다. |

### 멀티 플레이
로그인한 계정의 닉네임으로 방에 참가합니다. 방 코드를 공유해 2~8명이 함께 플레이할 수 있습니다.

- **사진 속 곰 찾기:** 각자 사진 속 곰을 찾아 레벨을 경쟁합니다.
- **사진 속 곰 숨기기:** 한 명이 숲 사진에 곰 세 마리를 배치하고 나머지가 찾습니다.
- **가짜 곰 찾기:** 각자 다른 곰 사진을 찾아 레벨을 경쟁합니다.
- 방장은 대기 중이거나 라운드 종료 후 게임 모드를 변경하고 다음 대결을 시작할 수 있습니다.

## ✨ 주요 기능

- 게임별 최고 점수 TOP 50 글로벌 랭킹
- 누적 발견 수·클리어 횟수·완벽한 판·게임별 기록·레벨·콤보·속도·특수 행동·비밀 조건 기반 39개 도전과제 (누적·클리어·무실수·레벨·콤보·게임별 목표 및 비밀 조건 강화)
- 도전과제 달성 시 칭호 해금 및 대표 칭호 장착
- Firebase 계정별 도전과제 진행도 저장
- Firebase Authentication 기반 닉네임·비밀번호 계정
- Firestore 기반 프로필, 닉네임, 점수 기록
- Express API 서버를 통한 게임 입장 인증과 이미지 제공
- 브라우저 로컬 저장소를 이용한 개인 최고 기록 및 입장 토큰 관리

## 🕹️ 시작하기

1. [게임 페이지](https://jinn-0901.github.io/hidden-bear/)에 접속합니다.
2. 게임 입장 비밀번호를 입력합니다.
3. 싱글 또는 멀티 게임을 선택합니다.
4. 계정을 만들고 로그인하면 글로벌 랭킹과 도전과제 기록이 저장됩니다.
5. 메인 화면의 `칭호 & 도전과제`에서 달성 조건과 진행도를 확인하고 해금한 칭호를 장착합니다.
5. 멀티플레이는 로그인 후 방을 만들거나 5자리 방 코드로 참가합니다.

## 🧰 기술 스택

| 영역 | 기술 |
|:--|:--|
| 프론트엔드 | HTML, CSS, React 18 UMD, Babel Standalone |
| 계정 | Firebase Authentication |
| 프로필·랭킹 | Cloud Firestore |
| API 서버 | Node.js, Express |
| 프론트엔드 배포 | GitHub Pages |
| API 서버 배포 | Render |

별도의 Vite 빌드 과정 없이 GitHub Pages에서 브라우저용 React 스크립트를 로드합니다.

## 📁 저장소 구성

```text
hidden-bear/
├── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   └── firebase.js
└── firestore.rules
```

API 서버와 이미지 리소스는 [hidden-bear-server](https://github.com/jinn-0901/hidden-bear-server) 저장소에서 관리합니다.

## ⚙️ Firebase 설정

1. Firebase 프로젝트에서 Authentication의 이메일/비밀번호 로그인을 활성화합니다.
2. Cloud Firestore 데이터베이스를 생성합니다.
3. Firebase 웹 앱 설정을 `src/firebase.js`에 입력합니다.
4. `firestore.rules`의 규칙을 Firebase Console의 Firestore Database → Rules에 적용하고 게시합니다.

Firestore 규칙은 GitHub 파일을 수정한다고 자동 배포되지 않습니다. Firebase Console에서 실제 적용 상태를 확인해야 합니다. 도전과제 기능을 사용하려면 최신 `firestore.rules`를 Firebase Console의 Rules에 직접 게시해야 합니다.

## 🚀 GitHub Pages 배포

1. 코드를 기본 브랜치에 반영합니다.
2. GitHub 저장소 설정에서 Pages 배포를 활성화합니다.
3. Actions 탭에서 Pages 배포 workflow가 성공했는지 확인합니다.

프론트엔드는 다음 API 서버와 통신합니다.

- API: https://hidden-bear-server.onrender.com
- 서버 저장소: https://github.com/jinn-0901/hidden-bear-server

## 🖼️ 이미지 에셋

서버 저장소의 다음 디렉터리에 이미지가 필요합니다.

- `assets/forest-background/`: 숲 배경 이미지
- `assets/bear-overlay/`: 투명 배경 곰 이미지

지원 형식은 JPG, JPEG, PNG, WEBP입니다. 가짜 곰 찾기는 서로 다른 곰 이미지가 최소 두 장 필요합니다.

## 🔐 보안 및 알려진 제한

- Firebase 웹 설정은 브라우저에 포함되므로 Firestore 접근 제어는 보안 규칙에서 수행해야 합니다.
- 점수는 브라우저에서 계산해 Firestore에 기록합니다. 서버에서 점수를 검증하지 않으므로 점수 조작을 완전히 방지하지는 못합니다.
- 멀티플레이 방 상태는 API 서버 메모리에 저장됩니다. 서버 재시작·재배포 시 진행 중인 방이 초기화될 수 있습니다.
- 멀티플레이는 HTTP 요청과 폴링 방식으로 동작하며 영구 저장소를 사용하지 않습니다.

## 📄 관련 저장소

- [프론트엔드 — hidden-bear](https://github.com/jinn-0901/hidden-bear)
- [백엔드 — hidden-bear-server](https://github.com/jinn-0901/hidden-bear-server)

---
<p align="center"><strong>🐾 숲속 어딘가에 숨어 있는 곰을 찾아보세요!</strong></p>
