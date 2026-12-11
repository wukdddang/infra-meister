// 인프라 마이스터 수련기 — 기록 데이터
// 원본은 비공개 위키(LLM-WIKI). 여기는 공개용 사본이다.
// 공개 전 지울 것: 공인 IP · 내부 주소 · 시리얼 · 계정/프로젝트 ID · 버킷 이름 · 집 주소 · 회사 업무.
//
// 기록 하나 = 일지 틀 5칸(무슨 일 · 영향 · 원인 · 조치 · 재발 방지) + 선택: 풀어보기 · 터미널 · 사진
// level: 1 견습 · 2 수습 · 3 숙련 · 4 장인 · 5 마이스터 (아래 LEVELS 기준표)
// status: solved(해결) · watching(관찰 중) · open(원인 미확정)
// kind: incident(장애) · build(구축) · migration(이전)

window.LEVELS = [
  { lv: 1, name: '견습', en: 'Apprentice', yr: '0~1년차 감각', bar: '기계 한 대 · 서비스 하나를 살린다', desc: '설치 · BIOS · 부팅 · 로그 읽기 · 토큰 · 한도. 문제가 한 대, 한 서비스 안에서 끝난다.', up: 'Lv2 이슈 5개 해결' },
  { lv: 2, name: '초급', en: 'Junior', yr: '1~3년차 감각', bar: '자동으로 돌고, 조용히 실패하지 않게 한다', desc: '백업 · 감시 · 이전 · 권한 최소화. 「성공」으로 보이는 실패를 잡는다.', up: 'Lv3 이슈 3개 해결 + 처음부터 되살리기 리허설' },
  { lv: 3, name: '중급', en: 'Mid', yr: '3~5년차 감각', bar: '처음부터 되살릴 수 있다', desc: '코드로 된 인프라 · 복구 시간 측정 · 여러 대 · 오케스트레이션.', up: '실무 규모 장애 대응' },
  { lv: 4, name: '고급', en: 'Senior', yr: '5~10년차 감각', bar: '많은 사람이 쓰는 서비스를 지킨다', desc: '서비스 규모 장애 · 용량과 비용 설계 · 당직(온콜) 체계.', up: '설계 판단을 남이 따라 할 수 있게' },
  { lv: 5, name: '마이스터', en: 'Meister', yr: '10년+ 감각', bar: '설계하고, 가르친다', desc: '아키텍처 트레이드오프 · 장애 대응 문화 · 문서와 교육.', up: '' },
];
window.RANK = { lv: 1, note: '연차는 비유입니다. 이슈 난이도를 가늠하는 자기 평가 기준이에요.' };

window.PROFILE = {
  name: '우창욱',
  handle: 'wukdddang',
  role: '웹 개발에서 인프라로 넘어가는 엔지니어',
  lines: [
    '개인 서비스 6개(Vercel · Neon Postgres)를 직접 운영하고, 집 미니PC를 서버로 되살리는 중입니다.',
    '여기는 그 과정에서 만난 문제를 어떻게 판단했고, 무엇을 해 봤고, 어디서 틀렸고, 어떻게 풀었는지 순서대로 남기는 곳입니다.',
    '지금은 견습 레벨의 이슈가 대부분입니다. 레벨이 오르는 과정 자체를 기록합니다.',
  ],
  // 이력 — 2026-12-11 본인 이전 사이트 내용에서 간추림
  history: [
    { when: '2023.11 ~', title: '루미르 — 웹 개발자', items: [
      '위성영상 검색 Web-GIS 프론트엔드 (2023.12 ~ 2024.10)',
      '사내 채용 · 일정 관리 시스템 프론트엔드 (2024.12 ~ 2025.10)',
      '사내 평가 관리 시스템 백엔드 — NestJS · PostgreSQL (2025.10 ~ 2025.12)',
      'SAR 데이터 플랫폼 · 처리 파이프라인 · 사내 백오피스 풀스택, InSAR 처리 서버 운영 — Ansible · Prometheus · NFS (2026 ~)',
    ] },
    { when: '2023', title: '프로그래머스 데브코스 프론트엔드 과정' },
    { when: '2021.03 ~ 2023.02', title: '성균관대 대학원 — 지형공간정보공학 석사', items: ['학위논문 「한반도 동남권 지각변동 모델 개발」 (GNSS · 시계열 딥러닝)'] },
    { when: '2020 ~ 2022', title: '국가 연구과제 참여', items: ['국토지리정보원 — 측량기준점 재정비 · 통합기준점 · 독도 측량', '행정안전부 — 재해영향 평가 · 급경사지 재해평가'] },
    { when: '2016.03 ~ 2021.02', title: '성균관대 건설환경공학과 학사 (토목)' },
  ],
  stack: ['Rocky Linux 10', 'Ubuntu', 'GitHub Actions', 'AWS S3 · IAM(OIDC)', 'PostgreSQL · pg_dump', 'Vercel', 'Neon', 'Tailscale', 'Hyper-V', 'Docker', 'Ansible', 'Prometheus · Grafana', 'NestJS · Next.js'],
  next: ['Zabbix', 'Terraform', 'restic', 'k3s', 'Argo CD'],
  links: [
    { label: 'GitHub', url: 'https://github.com/wukdddang' },
  ],
  certs: ['토목기사', 'SQLD', '정보처리기사 (준비 중)', 'RHCSA (예정)'],
};

// 지금 하고 있는 것 — 사이트 맨 위 「지금」 칸
window.NOW = {
  updated: '2026-12-11',
  title: '미니PC 24시간 방치 시험 중',
  text: 'BIOS 0032 · Rocky Linux 10.3 재설치 후 12/10 20:45부터 아무것도 안 하고 켜 둔 상태. 12/11 20:45 이후 uptime · 부팅 기록으로 판정한다. 다음 단계로 가는 조건은 「1개월 동안 watchdog 재부팅 없음」.',
  record: 'minipc-revival-2026-12',
};

window.RECORDS = [
    {
    id: 'minipc-hang-2026-04',
    date: '2026-04-08',
    title: '미니PC가 아무 말 없이 멈췄다 — 절대 영도보다 낮은 온도 경고',
    level: 1, kind: 'incident', status: 'open',
    tags: ['NUC14', 'Ubuntu 24.04', 'BIOS', 'watchdog', 'dmesg'],
    summary: '집에서 서비스를 돌리던 미니PC가 SSH도 ping도 안 되는 상태로 멈춰 있었다. dmesg 의 펌웨어 버그 경고를 찾아 BIOS 를 올리고, 하드웨어 watchdog 으로 「멈추면 스스로 재부팅」하는 길을 만들었다.',
    what: [
      '4월 8일 21:29, 미니PC(Intel NUC14MNK-B2 · Ubuntu 24.04)의 로그가 갑자기 끊겼다.',
      '다음 날 아침에야 알았다. SSH 도 ping 도 응답이 없어서 전원을 눌러 강제로 껐다 켰다.',
      '당시 이 기계는 개인 앱 데모 · GitHub Actions self-hosted runner 3개를 돌리고 있었다.',
    ],
    impact: [
      '로그가 끊긴 21:29 부터 다음 날 오전 발견까지(약 12시간 · 어림) 기계 위의 서비스가 전부 멈춤. 알림이 없어서 사람이 볼 때까지 몰랐다.',
      '매주 월요일 04:30 cron 재부팅이 있었지만, 이건 OS 가 살아 있을 때만 동작한다 — 커널이 멈추면 아무 소용이 없었다.',
    ],
    cause: [
      { guess: true, t: '처음 의심: 메모리 부족(OOM) → 1.3 / 15 GB. 아님.' },
      { guess: true, t: '디스크 부족 → 41 / 1800 GB(3%). 아님.' },
      { guess: true, t: '과열 → CPU 49~51°C, NVMe 39.9°C. 정상 범위.' },
      { t: 'dmesg 에서 `Invalid critical threshold (-274000)` 를 발견. -274.000°C 는 절대 영도(-273.15°C)보다 낮다 → BIOS 가 열 임계값을 잘못 넘기고 있었고, 열 관리 드라이버가 실패했다.' },
      { t: '결론(당시): BIOS 펌웨어 버그로 인한 커널 행(무응답 멈춤)으로 추정. ⚠️ 5월에 재발해서, 「확정」은 아니게 됐다 → 다음 기록.' },
    ],
    fix: [
      'BIOS 0020 → 0028 업데이트 (FAT32 USB + F7). 58GB USB 는 Windows 기본 포맷 화면에 FAT32 가 없어서 diskpart 로 1GB 파티션을 만들었다.',
      '하드웨어 watchdog(wdat_wdt) 켜기 — systemd 가 30초 동안 신호를 못 보내면 하드웨어가 강제로 재부팅한다.',
      'Ubuntu HWE 커널은 wdat_wdt 를 기본 블랙리스트에 넣는다. /etc/modules 로는 못 이기고 /lib/modprobe.d 의 줄을 주석 처리해야 했다.',
    ],
    prevent: [
      '커널 업데이트 때 블랙리스트가 되살아나지 않게 /etc/kernel/postinst.d 훅을 추가.',
      'cron 재부팅은 「예방」, watchdog 은 「복구」 — 둘 다 둔다.',
      '배운 것: 하드웨어를 의심하기 전에 BIOS 릴리스 노트부터 읽는다.',
    ],
    play: {
      intro: '아침에 보니 집 서버가 SSH 도 ping 도 안 된다. 강제로 재부팅하고 나서 무엇부터 보겠습니까? 단서를 하나씩 열어 보세요.',
      clues: [
        { label: '메모리 · 디스크', code: 'Mem: 1.3G / 15G used\n/dev/nvme0n1p2  1.8T   41G  3%' },
        { label: '온도', code: 'CPU   49~51°C  (high 105°C)\nNVMe  39.9°C   (crit 94.8°C)' },
        { label: '직전 부팅 마지막 로그', code: '04/08 21:29  ... (평범한 로그)\n— 여기서 끊김. panic · oops 없음 —' },
        { label: 'dmesg 경고', code: 'ACPI: thermal: [Firmware Bug]: Invalid critical threshold (-274000)\nproc_thermal_pci 0000:00:04.0: error: proc_thermal_add, will continue' },
      ],
      question: '가장 먼저 손댈 곳은?',
      options: [
        { t: '메모리를 늘린다', ok: false, why: '1.3/15GB 사용. 메모리는 원인이 아니다.' },
        { t: '쿨러를 교체한다', ok: false, why: '온도는 정상 범위였다. 다만 「-274°C」 는 실제 온도가 아니라 BIOS 가 넘긴 잘못된 설정값이다.' },
        { t: 'BIOS 를 업데이트하고, 멈추면 스스로 재부팅하는 장치를 단다', ok: true, why: '펌웨어 버그(절대 영도보다 낮은 임계값)가 보이고, 커널이 아무 말 없이 멈췄다. 원인 제거(BIOS)와 복구 경로(watchdog)를 함께 둔다.' },
        { t: 'OS 를 다시 설치한다', ok: false, why: '설정·데이터를 잃는 비싼 선택이다. 증거가 BIOS 를 가리킬 때는 펌웨어부터.' },
      ],
    },
    terminal: [
      { cmd: 'sudo dmesg | grep -i -E "iTCO|wdat|wdog"', out: 'ACPI: WDAT 0x000000006ECA5000 ...' },
      { cmd: 'grep -r "wdat_wdt" /etc/modprobe.d/ /lib/modprobe.d/', out: '/lib/modprobe.d/blacklist_linux-hwe-6.17_6.17.0-20-generic.conf:blacklist wdat_wdt' },
      { cmd: "sudo sed -i 's/^blacklist wdat_wdt/# blacklist wdat_wdt/' /lib/modprobe.d/blacklist_linux-hwe-6.17_*.conf", out: '' },
      { cmd: 'sudo dmesg | grep -i watchdog', out: "systemd[1]: Using hardware watchdog 'wdat_wdt', version 0, device /dev/watchdog0\nsystemd[1]: Watchdog running with a timeout of 30s." },
    ],
    photos: [{ at: 'state', src: '', caption: '그날의 미니PC — NUC14MNK-B2', pending: true }, { at: 'fix', src: '', caption: 'F7 BIOS 업데이트 화면 (0020 → 0028)', pending: true }],
    lessons: ['조용한 멈춤에는 cron 이 아니라 하드웨어 watchdog', '블랙리스트는 /etc 보다 /lib 이 이길 때가 있다 — 경로 전부 grep'],
  },
  {
    id: 'lab-vm-web-terminal-2026-10',
    date: '2026-10-31',
    title: '공부 앱에서 진짜 리눅스를 치게 하기 — 집 VM 웹 터미널',
    level: 1, kind: 'build', status: 'solved',
    tags: ['Hyper-V', 'Ubuntu', 'ttyd', 'Tailscale', 'ufw'],
    summary: '리눅스 공부 앱(linux-daily)의 실습 탭에서, 집 윈도우 PC 위의 Ubuntu VM 터미널을 브라우저로 열 수 있게 했다. 인터넷에는 열지 않고 내 기기끼리만 닿게 했다.',
    what: [
      '카드로 명령을 외우는 것만으로는 부족해서, 실제 셸을 칠 곳이 필요했다.',
      '집 윈도우 PC(Hyper-V)에 Ubuntu VM 을 만들고 웹 터미널(ttyd)을 띄웠다.',
    ],
    impact: ['맥북 브라우저에서 앱의 실습 탭 → 집 VM 셸까지 한 번에 열림.'],
    cause: [
      { guess: true, t: '처음 생각: 웹 페이지 안에서 SSH 를 직접 연다 → 브라우저는 SSH(TCP)를 직접 못 연다.' },
      { guess: true, t: 'Cloudflare Tunnel 로 공개 주소를 만든다 → 도메인 DNS 가 Vercel 에 있어서 DNS 이전 문제가 따라온다. 보류.' },
      { t: '선택: Tailscale(내 기기끼리 사설망) + tailscale serve 로 ttyd 를 tailnet 안에서만 HTTPS 로 연다. Vercel 서버는 집 VM 에 닿지 않는다 — 브라우저가 직접 연다.' },
    ],
    fix: [
      'VM 방화벽(ufw)은 tailscale0 인터페이스만 허용.',
      'VM 의 Tailscale 키 만료를 끄고 태그를 붙임(실습기가 몇 달 뒤 갑자기 끊기지 않게).',
    ],
    prevent: [
      '남은 것: 정전 뒤 자동으로 켜지게 BIOS 「AC 전원 복구」 설정, 원격 전원 장치 검토.',
      '한계: 집 PC 가 꺼져 있으면 실습도 끊긴다 → 항상 켜진 미니PC 로 옮기는 게 다음 단계.',
    ],
    terminal: [
      { note: '출력은 설정을 바탕으로 다시 적은 것', cmd: 'sudo ufw status', out: 'Status: active\nTo                         Action      From\n--                         ------      ----\nAnywhere on tailscale0     ALLOW       Anywhere' },
      { note: '출력은 설정을 바탕으로 다시 적은 것 · 주소 가림', cmd: 'tailscale serve status', out: 'https://lab-vm.<tailnet>.ts.net (tailnet only)\n|-- / proxy http://127.0.0.1:7681' },
    ],
    photos: [{ at: 'end', src: '', caption: '브라우저 안에서 열린 집 VM 터미널', pending: true }],
    lessons: ['「공개하지 않는다」도 설계 선택지다', '브라우저가 할 수 없는 일(TCP 직접 연결)을 먼저 확인'],
  },
  {
    id: 'vercel-token-403-2026-11',
    date: '2026-11-03',
    title: '토큰을 새로 만들었는데 감시가 403 으로 죽었다',
    level: 1, kind: 'incident', status: 'solved',
    tags: ['GitHub Actions', 'Secrets', 'Vercel API'],
    summary: '배포 한도 감시 워크플로가 새벽에 403 으로 실패했다. 비밀값에 들어 있던 건 새 토큰이 아니라, 이미 지운 옛 토큰이었다.',
    what: ['배포 한도 감시(GitHub Actions)의 예약 실행 #4 가 `HTTP 403 Forbidden` 으로 실패했다. 수동 실행 #1~3 은 성공했었다.'],
    impact: ['감시가 멈춤 — 한도를 넘어도 알림이 오지 않는 상태.'],
    cause: [
      { guess: true, t: '처음 의심: 토큰 권한(범위)이 부족하다 → 수동 실행은 성공했으니 범위 문제는 아니다.' },
      { t: '시각 비교: GitHub 비밀값 마지막 수정 16:54, 무기한 토큰 생성 17:01. 비밀값을 바꾼 게 토큰을 만들기 7분 전이었다.' },
      { t: '즉 비밀값에는 1년짜리 옛 토큰이 들어 있었고, 그 토큰은 무기한 토큰으로 바꾸면서 지웠다. 새 토큰은 한 번도 쓰이지 않았다(Vercel 의 마지막 사용 시각 = 생성 시각).' },
    ],
    fix: ['비밀값을 새 토큰으로 다시 저장(재인증 필요) → 비밀값 수정 시각이 토큰 생성 시각보다 늦은 것을 확인 → Vercel API 200 확인(값은 출력하지 않음).'],
    prevent: ['토큰을 바꿀 때 순서: ① 새 토큰 만들기 ② 비밀값 저장 ③ 「비밀값 수정 시각 > 토큰 생성 시각」 확인 ④ 옛 토큰 삭제.', '스크립트는 API 실패를 따로 종료 코드로 구분 → 워크플로 실패 메일로 바로 안다.'],
    play: {
      intro: '어제 토큰을 무기한짜리로 바꿨다. 오늘 새벽 감시가 403 으로 실패했다. 수동 실행 3번은 다 성공했었다.',
      clues: [
        { label: '워크플로 로그', code: 'HTTP 403 Forbidden\n::error::Vercel API 실패 (토큰 만료·폐기?)' },
        { label: 'GitHub 비밀값', code: 'VERCEL_TOKEN   Last updated  11-02 16:54' },
        { label: 'Vercel 토큰 목록', code: '무기한 토큰     created 11-02 17:01   last used: 17:01\n(1년 토큰)      — 삭제됨 —' },
      ],
      question: '무엇이 문제일까요?',
      options: [
        { t: '새 토큰의 권한 범위가 좁다', ok: false, why: '새 토큰은 한 번도 쓰이지 않았다(마지막 사용 = 생성 시각). 범위를 따질 단계가 아니다.' },
        { t: '비밀값이 새 토큰보다 먼저 저장됐다 — 안에는 지운 옛 토큰이 있다', ok: true, why: '16:54 < 17:01. 비밀값 수정 시각이 토큰 생성보다 앞서면, 그 비밀값은 새 토큰일 수 없다.' },
        { t: 'Vercel 장애', ok: false, why: '403 은 「누구인지는 알지만 허락 안 함」 또는 무효 토큰. 서버 장애면 5xx 가 먼저다.' },
      ],
    },
    terminal: [],
    photos: [{ at: 'state', src: '', caption: '403 으로 실패한 감시 워크플로 실행 화면', pending: true }],
    lessons: ['시각 두 개를 나란히 놓으면 풀리는 문제가 많다'],
  },

    {
    id: 'minipc-reboot-loop-2026-05',
    date: '2026-05-12',
    title: '고쳤다고 생각한 미니PC가 하루 1~5번 재부팅했다 — watchdog 이 가린 것',
    level: 1, kind: 'incident', status: 'open',
    tags: ['NUC14', 'watchdog', 'C-state', 'pstore', 'Grafana'],
    summary: '4월 조치 뒤에도 멈춤은 사라지지 않았고, watchdog 이 그것을 「재부팅」으로 바꿔 보여 주고 있었다. 쉬는 중에만 일어난다는 점에서 CPU 깊은 절전 복귀 실패를 1순위로 잡았다. 효과는 기록하지 못한 채 중단됐다.',
    what: [
      '5월 9~12일, 하루 1~5회 비정상 재부팅. 재부팅 간격은 약 2분.',
      '9월에는 재부팅이 반복돼 쓸 수 없는 상태로 운용을 멈췄다.',
    ],
    impact: ['집 서버(데모 · runner) 운용 중단 → 「항상 켜져 있는 노드」 자리가 비었다.'],
    cause: [
      { t: '2분 간격 = watchdog 120초 + 부팅 시간. 즉 「재부팅」이 원인이 아니라 「멈춤 → watchdog 강제 리셋」의 결과다.' },
      { t: '마지막 로그는 panic · oops · hung_task 없이 평범한 줄에서 끊김. /sys/fs/pstore 도 비어 있음 → 커널이 아무것도 남기지 못한 깊은 멈춤.' },
      { t: '발생 시각 Grafana: 거의 쉬는 중. MCE/EDAC 0건, CPU 52°C → 부하 · 과열 원인 아님.' },
      { t: '가설 순위: ① CPU 깊은 절전(C6~C10)에서 복귀 실패 ② 랜카드 PCIe 클럭 절전 ③ 랜카드 ASPM.' },
      { guess: true, t: '9월에 세운 다른 가설: 「전력을 줄이자」 → 5월 증거는 쉬는 중에 멈춤. 의심 원인이 「절전이 너무 깊다」라면 방향이 반대였다. (5월 기록이 다른 저장소에만 있어서 9월에 못 봤다.)' },
    ],
    fix: [
      'watchdog 30초 → 120초 (원인 로그 확보 시도 — pstore 가 비어서 실패).',
      'GRUB 에 `intel_idle.max_cstate=2` 적용 후 재부팅 대기 → 여기서 기록이 끝났다. 효과는 모른다.',
    ],
    prevent: [
      '배운 것 1: watchdog 은 증상을 바꾼다 — 「재부팅 반복」을 보면 먼저 「멈춘 뒤 리셋인가」를 묻는다.',
      '배운 것 2: 진단 기록이 저장소 하나에만 있으면, 그 저장소를 닫을 때 잃는다. 기록은 한 곳(위키)으로.',
      '→ 12월에 새 OS 로 다시 판별 (다음 기록).',
    ],
    play: {
      intro: 'BIOS 도 올렸고 watchdog 도 달았다. 그런데 하루에 몇 번씩 재부팅된다. 부하 때문일까요?',
      clues: [
        { label: '재부팅 간격', code: '직전 부팅 끝 → 다음 부팅 시작: 약 2분\n하루 1~5회 (5/9~5/12)' },
        { label: '발생 시각의 부하', code: 'Grafana: 발생 시각 전후 거의 idle\nMCE/EDAC 0건 · CPU 52°C · NVMe 41°C' },
        { label: '마지막 로그 · pstore', code: '... UFW BLOCK IN=enp1s0 ...\n— 끊김 —\n$ ls /sys/fs/pstore/\n(비어 있음)' },
        { label: 'watchdog 설정', code: 'RuntimeWatchdogSec=120' },
      ],
      question: '가장 유력한 원인은? (미확정 — 당시 판단 기준)',
      options: [
        { t: '부하가 몰려서 과열', ok: false, why: '발생 시각은 거의 쉬는 중이었고 온도도 정상이었다.' },
        { t: '쉬는 중 깊은 절전에서 못 깨어나 멈춤 → watchdog 이 2분 뒤 리셋', ok: true, why: '2분 = 120초 watchdog + 부팅. 쉬는 중에만, 아무 로그 없이. 그래서 절전 깊이를 얕게 막는 처방(max_cstate)을 골랐다. 단 효과는 확인하지 못했다.' },
        { t: '전력이 부족하니 전력 제한을 건다', ok: false, why: '실제로 9월에 이 방향을 생각했지만, 쉬는 중 멈춤이라면 정반대 처방이다.' },
      ],
    },
    terminal: [
      { cmd: 'journalctl --list-boots | tail -5', out: '(5월 당시 출력은 회수하지 못함 — 12월에 디스크를 포맷하며 사라졌다)' },
      { cmd: 'cat /proc/cmdline', out: '... intel_idle.max_cstate=2' },
    ],
    photos: [],
    lessons: ['증상(재부팅)과 원인(멈춤)을 구분', '기록은 한 곳에'],
  },
  {
    id: 'vercel-deploy-quota-2026-11',
    date: '2026-11-02',
    title: '24시간에 배포 116번 — 무료 한도를 넘어 앱 갱신이 멈췄다',
    level: 1, kind: 'incident', status: 'solved',
    tags: ['Vercel', 'Hobby 한도', 'GitHub Actions', '규칙'],
    summary: '작은 수정마다 커밋하고 푸시한 결과, 팀 전체의 「최근 24시간 100회」 배포 한도를 넘었다. 한 앱의 새 문제 세트가 하루 가까이 반영되지 않았다.',
    what: ['최근 24시간 배포 116건: linux-daily 97 · jp-vocab-app 14 · cert-daily 3 · 기타 2.'],
    impact: ['cert-daily 의 새 문제 20개가 GitHub 에는 올라갔지만 라이브에 반영되지 않음.', '한도는 자정 초기화가 아니라 「굴러가는 24시간」이라, 언제 풀리는지 계산해야 했다.'],
    cause: [
      { guess: true, t: '처음 생각: 한도는 앱(프로젝트)마다 따로다 → 아니다. 공식 Limits 표의 범위가 owner(팀 전체).' },
      { t: '실제 원인: 파일 하나 · 폴더 하나 고칠 때마다 커밋 → 커밋마다 프로덕션 배포. 웹 업로드는 폴더마다 커밋이 하나씩 생겼다.' },
    ],
    fix: [
      '규칙: 「푸시하라고 할 때만 · 커밋 하나 · push 한 번」. 로컬에서 확인하고 묶어서 올린다.',
      '감시: GitHub Actions 가 2시간마다 최근 24시간 배포 수를 세서, 80건 이상이면 봇 이슈 + @멘션 → 메일.',
    ],
    prevent: [
      '알려진 차이: 목록 수와 Vercel 실제 집계가 다를 수 있다(121건인데 배포된 적 있음) → 감시는 「일찍 울리는 경고」로만 쓴다.',
    ],
    play: {
      intro: '방금 올린 커밋이 라이브에 안 뜬다. 빌드 에러는 없다. Vercel 대시보드엔 배포가 쌓여 있다.',
      clues: [
        { label: '최근 24시간 배포', code: 'linux-daily      97\njp-vocab-app     14\ncert-daily        3\njp-vocab-assets   2\n합계            116' },
        { label: '공식 한도 표', code: 'api-deployments-free-per-day   100 / 86400s   scope: owner' },
      ],
      question: '어떻게 해야 다시 같은 일이 안 생길까요?',
      options: [
        { t: '앱마다 별도 프로젝트로 나누면 한도도 나뉜다', ok: false, why: '범위가 owner(팀)라서 프로젝트를 나눠도 같은 통에서 센다.' },
        { t: '자정에 초기화되니 내일 몰아서 올린다', ok: false, why: '굴러가는 24시간이다. 첫 칸이 비는 시각을 계산해야 한다.' },
        { t: '배포를 묶는 규칙 + 한도에 다가가면 알려 주는 감시', ok: true, why: '원인은 사람의 커밋 습관이다. 규칙으로 줄이고, 감시로 일찍 안다.' },
      ],
    },
    terminal: [],
    photos: [{ at: 'state', src: '', caption: '배포 목록 — 같은 앱 배포가 줄줄이 쌓인 화면', pending: true }],
    lessons: ['한도의 「범위」와 「창」을 먼저 확인', '사람 습관이 원인이면 규칙 + 감시'],
  },
  {
    id: 'minipc-revival-2026-12',
    date: '2026-12-10',
    title: '포기했던 미니PC를 되살리기 — KVM · BIOS 0032 · Rocky Linux 10.3',
    level: 1, kind: 'build', status: 'watching',
    tags: ['NanoKVM-USB', 'BIOS', 'Rocky Linux 10.3', 'LVM', '구조 모드'],
    summary: '석 달 동안 꺼 둔 미니PC를 USB KVM 으로 맥북에 연결해 BIOS 를 올리고 Rocky Linux 를 새로 깔았다. 예전 로그를 먼저 건지려던 계획은 실패했다. 지금은 24시간 방치 시험 중.',
    what: [
      'USB KVM(NanoKVM-USB)으로 미니PC 화면 · 키보드를 맥북 Chrome 에 연결.',
      '기존 Ubuntu 는 재부팅 반복 없이 로그인 화면까지 올라왔다.',
      'BIOS 0028 → 0032 업데이트(업데이트 중 꺼짐 0회) → Rocky Linux 10.3 Minimal 새로 설치 → 20:45 첫 로그인.',
      '새 OS 에는 watchdog 설정을 일부러 넣지 않았다(판별을 흐리지 않게).',
    ],
    impact: ['약 1시간 반 작업(펌웨어 · 구조 모드 · 설치) 동안 예상 밖 꺼짐 · 재부팅 0회. 단 관찰 1회일 뿐 증명은 아니다.'],
    cause: [
      { t: '목표: 「새 OS 로 쉬게 두면 멈추는가」로 하드웨어 · 펌웨어 vs 예전 OS 설정을 가른다.' },
      { guess: true, t: '0단계 실패: 포맷 전에 예전 재부팅 기록과 메모를 건지려 했다. 예전 Ubuntu 비밀번호가 비밀번호 관리자에 없었다.' },
      { guess: true, t: '설치 USB 의 구조 모드로 디스크를 읽기 전용으로 열었지만(LVM 이 아니라 ext4 파티션이었다), 찾던 메모 폴더가 디스크 어디에도 없었다 → 회수 없이 포맷. 5월 이후 재부팅 이력은 영영 확인 불가.' },
    ],
    fix: [
      '맥북에서 F 키는 fn + F2 / F7 / F10 으로 눌러야 KVM 으로 넘어간다(그냥 F2 = 맥 밝기).',
      'KVM 웹 화면에 붙여넣으면 글자가 전부 대문자로 들어갔다 → 짧은 명령은 직접 입력.',
      'USB 하나에 FAT32 파티션(Rocky 설치 파일 + BIOS .CAP) + exFAT 데이터 파티션.',
      'Minimal 설치에는 dmidecode 가 없어서 BIOS 버전은 /sys/class/dmi/id/bios_version 으로 확인.',
    ],
    prevent: [
      '판정표: 설치 · 업데이트 중 꺼짐 → 전원 · 하드웨어 쪽 / 쉬는 중 화면이 얼어 멈춤 → 절전 쪽 / 24시간 멀쩡 → 예전 OS 설정 가능성(미확정).',
      '다음 단계 조건: 1개월 동안 watchdog 재부팅 없음. 재발하면 x86 미니PC 교체.',
      '배운 것: 비밀번호를 비밀번호 관리자에 넣지 않은 서버는, 고장 난 날 열 수 없다. 새 OS 계정은 설치 당일 저장.',
    ],
    play: {
      intro: '석 달 꺼 둔 서버를 켠다. 포맷하기 전에 할 일이 있다. 무엇을 먼저 할까요?',
      clues: [
        { label: '켜 본 결과', code: 'Ubuntu 24.04 LTS nuc tty1\n\nnuc login: _' },
        { label: '비밀번호 관리자 검색', code: '"nuc" · "ubuntu" · "ssh" · "미니"  → 0건' },
        { label: '구조 모드', code: '# mount -o ro /dev/nvme0n1p2 /mnt/old\n# find /mnt/old -maxdepth 4 -name .claude\n(결과 없음)' },
      ],
      question: '여기서 어떻게 하시겠습니까?',
      options: [
        { t: '찾을 때까지 디스크를 더 뒤진다', ok: false, why: '끝이 열린 작업이다. 판별의 핵심은 「새 OS 로 쉬게 두면 멈추는가」 쪽에 있다.' },
        { t: '기록을 포기한 사실을 적고, 포맷 → 새 OS 로 방치 시험', ok: true, why: '실제 선택. 잃은 것(5월 이후 이력)을 기록에 남기고 다음 판별로 간다.' },
        { t: '읽기 전용이 아니라 읽기·쓰기로 마운트해서 비밀번호를 바꾼다', ok: false, why: '가능한 방법이지만, 찾던 메모가 디스크에 없다는 게 이미 확인됐다. 바꿔서 얻을 게 journal 정도였다 — 이것까지 했으면 더 건졌을 수도 있다(남은 아쉬움).' },
      ],
    },
    terminal: [
      { cmd: 'cat /sys/class/dmi/id/bios_version', out: 'MNTWLCPX.0032.2026.1013.2056' },
      { cmd: 'uname -r', out: '6.12.0-264.16.1.el10_3.x86_64' },
      { note: '크기는 기록 그대로 · 모양은 다시 적음', cmd: 'lsblk', out: 'nvme0n1         1.8T\n├─nvme0n1p1      ...  /boot/efi\n├─nvme0n1p2      ...  /boot\n└─nvme0n1p3\n  ├─rlm-root     70G  /\n  ├─rlm-swap    7.7G  [SWAP]\n  └─rlm-home    1.7T  /home' },
      { cmd: 'uptime', out: '(12/11 20:45 이후 판정 예정)' },
    ],
    photos: [
      { at: 'state', src: '', caption: 'NanoKVM-USB 연결 — 미니PC HDMI → KVM → 맥북 USB-C', pending: true },
      { at: 'fix', src: '', caption: 'BIOS 0032 업데이트 화면 (F7)', pending: true },
      { at: 'end', src: '', caption: 'Rocky Linux 10.3 첫 로그인', pending: true },
    ],
    lessons: ['포맷 전 회수는 「비밀번호가 있을 때」만 계획이다', '판별용 OS 에는 판별을 흐리는 설정을 넣지 않는다'],
  },

    {
    id: 'app-db-s3-backup-2026-11',
    date: '2026-11-06',
    title: '되돌리기가 6시간뿐인 DB — 매일 밤 S3 백업과 매월 복구 리허설',
    level: 2, kind: 'build', status: 'solved',
    tags: ['AWS S3', 'IAM OIDC', 'GitHub Actions', 'pg_dump', 'AWS Budgets'],
    summary: '무료 Postgres(Neon Free)의 자체 되돌리기는 최근 6시간뿐이었다. 하루 뒤에 안 실수에는 사본이 없었다. 매일 밤 덤프를 S3 로, 매월 실제로 복원해 행 수까지 맞춰 보는 체계를 만들었다.',
    what: [
      '공부 앱 5개의 기록(카드 진도 · 오답 · 질문)은 다시 만들 수 없는 데이터다.',
      'Neon Free 의 instant restore 는 최근 6시간 · 변경 기록 1GB 까지.',
    ],
    impact: ['그전까지: 플랫폼 밖 사본 0개.'],
    cause: [
      { t: '설계 1 — 매일 03:40(KST) GitHub Actions 가 앱마다 pg_dump(-Fc) + 테이블별 행 수를 S3 에 올린다.' },
      { t: '설계 2 — AWS 는 오래 쓰는 키 대신 GitHub OIDC 역할. 이 저장소의 main 브랜치에서만, 이 버킷 하나에 List · Get · Put 만. 삭제 권한 없음(지우는 건 수명 주기 규칙만).' },
      { t: '설계 3 — 보관은 S3 수명 주기: daily 35일 · monthly 400일. 비공개 · 서버 측 암호화.' },
      { t: '설계 4 — 매월 3일, 가장 최근 덤프를 임시 Postgres 컨테이너에 복원 → 덤프 때 행 수와 같은지 비교. 「RAID 는 백업이 아니다 · 복구 시험까지」.' },
      { t: '설계 5 — 실패하면 봇 이슈 + @멘션 → 메일. 다음 성공 때 이슈를 스스로 닫는다. 요금 알림은 월 $1.' },
    ],
    fix: [
      '첫 백업: 5개 앱 모두 성공(예: 664K · 테이블 8 · 행 2,207).',
      '첫 복구 리허설: 5개 모두 행 수 일치.',
      '비용(자가 추정): 덤프가 MB 단위라 월 몇 센트.',
    ],
    prevent: [
      '빈칸으로 남은 것: 전부 콘솔에서 손으로 만들었다 → Terraform 으로 가져오기(다음 단계).',
      '루트 계정으로 설정했다 → IAM 사용자로 전환 · 루트 MFA 확인이 남은 일.',
    ],
    terminal: [
      { cmd: 'pg_dump -Fc --no-owner --no-acl -d "$url" -f app.dump', out: '' },
      { cmd: 'aws s3 cp app.dump "s3://<bucket>/daily/2026-11-06/app.dump" --only-show-errors', out: '' },
      { cmd: 'pg_restore --no-owner --no-acl -d rehearsal_app app.dump && diff want.tsv got.tsv', out: '(차이 없음 → ✅ 행 수 일치)' },
    ],
    photos: [{ at: 'end', src: '', caption: '첫 복구 리허설 결과 — 5개 앱 행 수 일치 (버킷 이름 가림)', pending: true }],
    lessons: ['백업은 복원해 봐야 백업', '권한은 「삭제 없음」까지 좁힌다'],
  },
  {
    id: 'neon-region-migration-2026-11',
    date: '2026-11-09',
    title: 'DB 를 미국에서 싱가포르로 — 무중단은 아니어도, 틀리지 않게 옮기기',
    level: 2, kind: 'migration', status: 'solved',
    tags: ['PostgreSQL 18', 'pg_dump · pg_restore', 'WSL', 'Vercel regions', 'md5 검증'],
    summary: '한국에서 쓰는 앱인데 DB 가 미국에 있어 첫 화면이 2~3초씩 걸렸다. 앱 3개의 DB 를 싱가포르로 옮기고, 행 수 · 시퀀스 · 테이블별 해시로 하나도 틀리지 않았는지 확인했다.',
    what: ['cert-daily · linux-daily · jp-vocab-app 의 Neon DB(미국) → 싱가포르 새 DB, 앱 서버 함수도 싱가포르(sin1)로.'],
    impact: ['cert-daily 첫 화면: 따뜻할 때 약 450~480ms, 식었을 때 2.4~2.9초 → 약 290ms.', 'linux-daily 는 여전히 4.5~6.6초. 처음엔 「API 17번 차례 호출」 탓으로 봤지만 틀렸다 — 실측하니 4단계 호출 + 첫 화면 뒤 3초 늦게 도는 백그라운드 재다운로드가 섞인 숫자였다(별도 수정).'],
    cause: [
      { t: '복사: WSL Ubuntu 에서 PostgreSQL 18 클라이언트(pgdg 저장소)로 pg_dump → pg_restore. 예전 DB 하나가 PG 17 이라 클라이언트 버전을 맞춰야 했다.' },
      { t: '검증: 테이블별 행 수 + 시퀀스 값 + 테이블별 「행 해시의 md5」. 3개 앱 모든 테이블 일치.' },
      { t: '전환: Vercel Storage 에서 옛 연결 해제 → 새 DB 연결. 환경변수 이름이 같아서 앱 코드 변경 0.' },
      { t: '같이 바꾼 것: 사흘 전에 만든 S3 백업이 옛 DB 주소를 보고 있었다 → 옛 DB 를 지우기 전에 백업 주소 비밀값도 새 DB 로 바꿨다.' },
    ],
    fix: ['한 번 복사(동기화 아님)라 전환 뒤 옛 DB 에 쓰기가 없는지 해시로 확인.', '옛 DB 는 연결만 끊고 백업으로 남겼다가 나중에 삭제.'],
    prevent: ['교훈: DB 를 옮기면 「그 DB 를 바라보는 모든 것」(백업 · 감시 · 수집기)을 같은 단계에서 바꾼다.', '⚠️ 이 교훈은 머릿속에만 있었다. 2주 뒤 다른 이전에서 빠진다 → 다음 기록.'],
    terminal: [
      { cmd: "# 옛 DB 와 새 DB 에서 테이블마다 같은 쿼리 → 결과 비교", out: '(값은 생략 — 3개 앱 모든 테이블의 행 수 · 시퀀스 · 해시 일치)', note: '쿼리 모양은 설명용' },
      { note: '헤더 값은 기록 그대로 · 명령 모양은 다시 적음', cmd: 'curl -sI https://<app>/ | grep -i x-vercel-id', out: 'x-vercel-id: icn1::sin1::…' },
    ],
    photos: [],
    lessons: ['옮긴 뒤 「같은가」를 숫자로 증명', '바라보는 쪽(백업 · 감시)도 같이 옮긴다'],
  },
  {
    id: 'backup-old-db-2026-12',
    date: '2026-12-10',
    title: '백업은 2주 동안 「성공」했다 — 지운 DB 를 보고 있었을 뿐',
    level: 2, kind: 'incident', status: 'solved',
    tags: ['GitHub Actions', 'pg_dump', 'Vercel API', 'Neon', '조용한 실패'],
    summary: '새벽 백업에서 한 앱만 비밀번호 인증 실패가 났다. 따라가 보니 그 앱은 2주 전에 새 DB 로 옮겼고, 백업은 그동안 옛 DB 를 「성공」으로 복사하고 있었다. 전날 옛 DB 를 지우자 그제야 실패로 드러났다.',
    what: [
      '12/10 03:40 백업에서 linux-daily 만 실패, 나머지 4개 앱은 성공.',
      '`password authentication failed for user \'neondb_owner\'`',
    ],
    impact: [
      '11/24 ~ 12/9 사이 이 앱의 S3 백업은 실제로 쓰는 DB 가 아니라 옛 DB 의 사본이었을 것(추정 · 열어 보지 않음).',
      '그 기간에 사고가 났다면 2주치 학습 기록을 되살릴 수 없었다.',
    ],
    cause: [
      { guess: true, t: '처음 생각: 비밀번호가 바뀌었나? → 어제(12/9)까지 성공했다. 무엇이 어제와 오늘 사이에 바뀌었나.' },
      { t: '백업 주소 목록(비밀값)의 마지막 수정: 11/9. 앱의 DB 이전: 11/24. 옛 DB 삭제: 12/9 14시.' },
      { t: '즉 백업은 11/24 부터 옛 DB 를 보고 있었고, 옛 DB 가 살아 있는 동안은 접속이 되니 「성공」이었다. 지우는 순간 실패로 바뀌었다.' },
      { t: '11/9 리전 이전 때는 백업 주소도 같은 날 바꿨다. 11/24 이 앱 하나를 다시 옮길 때 그 단계가 빠졌다 — 교훈이 장치가 아니라 기억에만 있었다.' },
    ],
    fix: [
      'DB 서비스 API 에서 현재 직접 연결 주소를 받아 비밀값을 다시 채움(값은 출력하지 않음) → 수동 백업 5개 모두 성공, 실패 이슈 자동으로 닫힘.',
    ],
    prevent: [
      '「연결 대조」 추가: 백업 직전에 배포 플랫폼(Vercel) API 로 「각 앱이 지금 연결된 DB 의 ID」를 읽고, 백업 주소 줄에 붙인 ID 와 맞춘다.',
      '다르면 실패 · 배포 플랫폼에 DB 가 붙은 앱이 백업 목록에 없어도 실패 · API 를 못 읽어도 실패.',
      '일부러 틀린 값을 넣어 시험: 옛 ID 를 넣은 앱 → ❌ 「DB 가 바뀌었다」, 뺀 앱 → ❌ 「줄이 없다」. 둘 다 잡음.',
      '그 시험에서 진짜 빈틈을 하나 더 찾았다: 열흘 전에 만든 현황판 앱의 DB 가 백업 목록에 한 번도 없었다 → 6번째로 추가.',
      '한계(적어 둠): 줄의 ID 만 고치고 주소를 안 고치면 못 잡는다 → ID 와 주소는 같은 API 응답에서 함께 받는다.',
    ],
    play: {
      intro: '새벽 백업 실패 메일이 왔다. 앱 5개 중 하나만 실패. 어제까지는 다 성공했다.',
      clues: [
        { label: '실패 메시지', code: 'pg_dump: error: connection to server at "<옛 DB 호스트>" failed:\nERROR: password authentication failed for user \'neondb_owner\'' },
        { label: '그 앱의 지금 DB 주소', code: '앱이 연결된 DB:   <새 DB 호스트> (11/24 이전한 새 DB)\n백업이 부른 DB:   <옛 DB 호스트>' },
        { label: '바뀐 것 연대표', code: '11/09  백업 주소 비밀값 마지막 수정\n11/24  앱 DB 를 새 DB 로 이전\n12/09  옛 DB 삭제 (14시)\n12/10  백업 실패 (03:40)' },
      ],
      question: '진짜 문제는 무엇이고, 어떻게 막을까요?',
      options: [
        { t: '비밀번호가 만료됐다 → 비밀번호를 다시 넣는다', ok: false, why: '오늘 실패는 고쳐지지만, 2주 동안 옛 DB 를 백업한 문제는 그대로 남는다.' },
        { t: 'DB 서비스 장애다 → 내일 다시 본다', ok: false, why: '다른 4개 앱은 같은 서비스에서 성공했다.' },
        { t: '백업이 옛 DB 를 보고 있었다 → 주소를 고치고, 「앱이 실제로 쓰는 DB」와 매일 대조한다', ok: true, why: '덤프는 「접속되면 성공」이다. 옛 DB 여도 ✅ 가 뜬다. 성공의 의미를 「올바른 대상」까지 넓혀야 조용한 실패가 드러난다.' },
      ],
    },
    terminal: [
      { cmd: '# 백업 결과 (연결 대조 시험 — 일부러 틀린 값)', out: '| linux-daily | ❌ | DB 가 바뀌었다 — 앱은 `<새 DB ID>`, 백업 주소는 `<옛 DB ID>` → 비밀값 갱신 필요 |\n| hub         | ❌ | Vercel 에 Neon DB 가 연결돼 있는데 목록에 줄이 없다 — 백업 안 됨 |\n연결 대조: Vercel Storage 기준 앱 6개 확인' },
      { cmd: '# 고친 뒤', out: '| cert-daily   | ✅ | 1.5M · 테이블 9 · 행 6685 |\n| linux-daily  | ✅ | 2.9M · 테이블 19 · 행 4941 |\n| jp-vocab-app | ✅ | 1.5M · 테이블 26 · 행 15741 |\n| iching-app   | ✅ | 8.0K · 테이블 2 · 행 7 |\n| elec-prep    | ✅ | 32K · 테이블 15 · 행 53 |\n| hub          | ✅ | 296K · 테이블 2 · 행 11 |' },
    ],
    photos: [{ at: 'state', src: '', caption: '새벽에 온 백업 실패 알림', pending: true }, { at: 'end', src: '', caption: '고친 뒤 6개 앱 백업 결과 표', pending: true }],
    lessons: ['「성공」이 무엇을 보고 성공인지 확인', '교훈을 기억이 아니라 장치로', '시험은 일부러 틀려서'],
  },
];

// 아직 만나지 못한 퀘스트 — 계획(위키 「집 서버 × AWS 시나리오」 단계)
window.QUESTS = [
  { lv: 1, title: '미니PC 1개월 안정 판정', note: 'watchdog 재부팅 0회 · 재발하면 교체' },
  { lv: 2, title: '실습 터미널 · Zabbix 를 미니PC 로', note: '항상 켜져 있어야 하는 것부터 · 공개 방식 결정(Tailscale / Tunnel)' },
  { lv: 2, title: '앱 하나 자가 호스팅 이전', note: '기존 배포는 되돌릴 곳으로 남기고 2~4주 병행' },
  { lv: 2, title: '미니PC 백업을 S3 로 · 「조용한 백업 실패」 감시', note: 'restic · Zabbix' },
  { lv: 3, title: '콘솔로 만든 AWS 백업을 Terraform 으로', note: 'terraform import — 버킷 · 수명 주기 · OIDC 역할 · 예산' },
  { lv: 3, title: '처음부터 되살리기 리허설', note: '지웠다고 치고 복구 · 걸린 시간(RTO) 실측' },
  { lv: 3, title: 'k3s + Argo CD (GitOps)', note: '선언한 상태로 돌아오는 배포' },
  { lv: 3, title: '작은 VPC + EC2 로 장애 때 임시 대체', note: '필요할 때만 켜기 · 비용표' },
  { lv: 4, title: '많은 사람이 쓰는 서비스의 장애', note: '아직 모름 — 만나면 여기에' },
  { lv: 5, title: '설계를 남기고 가르치기', note: '언젠가' },
];
