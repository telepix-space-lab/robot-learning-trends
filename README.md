# Robot Learning Trends

기반 모델과 데이터부터 학습 패러다임, 정책 아키텍처, 예측·계획 모델까지 로봇 학습의 핵심 축을 한 페이지로 정리한 정적 웹사이트입니다.

## 특징

- Telepix 웹사이트의 다크 톤과 그라디언트에서 영감을 받은 독립적인 디자인
- 읽기 진행률, 스크롤 reveal, 카드 포인터 효과
- 클릭 또는 키보드로 실행하는 YouTube 지연 로딩 플레이어
- 데스크톱, 태블릿, 모바일 반응형 레이아웃
- `prefers-reduced-motion`과 키보드 포커스 지원
- 빌드 과정과 런타임 패키지 없음

## 로컬 실행

```bash
python3 -m http.server 8000
```

브라우저에서 <http://localhost:8000>을 엽니다. `file://`로 직접 열 수도 있지만 로컬 서버 사용을 권장합니다.

## 파일 구성

```text
.
├── index.html
├── styles.css
├── app.js
└── assets/
    └── robot-ai-trends.pdf
```

## 외부 리소스

- Pretendard Variable 웹폰트: jsDelivr CDN
- 영상 썸네일과 재생: YouTube 및 `youtube-nocookie.com`
- 논문, 프로젝트, 공식 블로그 링크: 각 콘텐츠 제공자의 웹사이트

네트워크가 없으면 본문과 로컬 PDF는 볼 수 있지만 웹폰트, 영상 썸네일, 영상 재생은 제한됩니다.

## 출처

콘텐츠는 GIST AILab에서 진행한 AI & Robotics Summer School을 듣고 핵심 내용을 서로 결합되는 역할별 축으로 재구성한 자료입니다. 포함된 PDF와 외부 콘텐츠의 권리는 각 원저작자에게 있습니다.

디자인은 [Telepix](https://www.telepix.ai/)의 색상과 시각적 리듬에서 영감을 받아 새로 구현했으며, Telepix의 로고·이미지·전용 자산을 포함하거나 공식 제휴를 나타내지 않습니다.
