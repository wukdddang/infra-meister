# 인프라 마이스터 수련기

개인 서버와 개인 서비스를 운영하며 만난 장애 · 구축 · 이전 기록을 **견습 → 마이스터** 레벨 타임라인으로 모은 정적 사이트.

- 글은 일어난 순서대로: 판단 → 해 본 것 → 안 된 것 → 다시 본 것 → 된 것 → 다음엔
- 사진 위에 바로 글 · 오른쪽에 떠 있는 목차 · 그때의 터미널 재생

## 구조
```
index.html          껍데기
style.css
app.js              라우팅(#/ · #/r/<id> · #/levels · #/about) · 떠 있는 목차 · 터미널 재생
content/records.js  기록 목록 · 메타 (LEVELS · PROFILE · NOW · RECORDS · QUESTS)
content/stories.js  글 본문 (STORIES — 소제목 · 문단 · 사진 · 터미널 · 다음엔)
img/bg.jpg          배경 — Clay LeConey, Unsplash (https://unsplash.com/photos/qzEeCMZjC7c · Unsplash License)
photos/             글 사진 (records.js 의 photos[].src · 글 안 위치는 stories.js 의 { photo: 번호 })
```
빌드 없음. GitHub Pages(main 브랜치 루트)로 바로 배포된다.

## 기록 추가
`content/records.js` 의 `RECORDS` 에 메타를, `content/stories.js` 의 `STORIES` 에 같은 id 로 본문을 추가.

## 공개 전 확인
- 공인 IP · 내부 주소 · 시리얼 · 계정/프로젝트 ID · 버킷 이름 · 집 주소 · 회사 업무 없음
- 지어낸 출력 없음 — 다시 적은 출력은 `note` 로 표시
