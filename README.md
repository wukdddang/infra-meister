# 인프라 마이스터 수련기

개인 서버와 개인 서비스를 운영하며 만난 장애 · 구축 · 이전 기록을 **견습 → 마이스터** 레벨 타임라인으로 모은 정적 사이트.

- 기록마다 같은 다섯 칸: 무슨 일 · 영향 · 원인(틀린 추측 포함) · 조치 · 재발 방지
- 🧩 직접 풀어보기: 단서를 열고 원인을 골라 본 뒤 실제 기록을 확인
- ⌨ 터미널 다시 보기 · 📷 현장 사진

## 구조
```
index.html          껍데기
style.css
app.js              라우팅(#/ · #/r/<id> · #/levels · #/about) · 풀어보기 · 터미널 재생
content/records.js  모든 기록 데이터 (LEVELS · PROFILE · NOW · RECORDS · QUESTS)
photos/             사진 (records.js 의 photos[].src 로 연결)
```
빌드 없음. GitHub Pages(main 브랜치 루트)로 바로 배포된다.

## 기록 추가
`content/records.js` 의 `RECORDS` 배열에 하나 추가. `play` · `terminal` · `photos` 는 선택.

## 공개 전 확인
- 공인 IP · 내부 주소 · 시리얼 · 계정/프로젝트 ID · 버킷 이름 · 집 주소 · 회사 업무 없음
- 지어낸 출력 없음 — 다시 적은 출력은 `note` 로 표시
