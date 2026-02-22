import { Guide } from "@/types/guide";

export const guides: Guide[] = [
  {
    id: "cancel-auto-payment",
    slug: "cancel-auto-payment",
    title: "자동결제 막는 법: 완벽 가이드",
    subtitle: "무료 체험 후 과금 방지하는 확실한 방법들",
    category: "cancellation",
    icon: "ShieldCheck",
    readTimeMinutes: 5,
    lastUpdated: "2026-02-15",
    steps: [
      {
        title: "가상카드 활용",
        content:
          "토스, 카카오뱅크 등에서 가상카드 발급 후 결제에 사용하세요. 한도를 0원으로 설정하면 자동결제가 차단됩니다. 무료 체험 등록 시 가상카드를 사용하면 체험 종료 후에도 과금될 걱정이 없습니다.",
      },
      {
        title: "캘린더 알림 설정",
        content:
          "무료 체험 시작 즉시 종료 3일 전에 캘린더 알림을 등록하세요. 구글 캘린더나 아이폰 기본 캘린더 모두 가능합니다. 알림이 오면 바로 해지 절차를 진행하세요.",
      },
      {
        title: "즉시 해지 후 사용",
        content:
          "대부분의 서비스는 해지해도 무료 기간이 끝날 때까지 계속 이용할 수 있습니다. 가입 직후 바로 해지하는 것이 가장 안전한 방법입니다. Netflix, YouTube Premium, Coursera 등 대부분 이 방식이 적용됩니다.",
      },
      {
        title: "결제 전 이메일 확인",
        content:
          "많은 서비스가 자동결제 전에 알림 이메일을 보냅니다. 스팸함도 반드시 확인하세요. Gmail의 경우 '프로모션' 탭에 분류될 수 있습니다.",
      },
    ],
  },
  {
    id: "korean-card-tips",
    slug: "korean-card-tips",
    title: "한국 카드 해외결제 통과 팁",
    subtitle: "거절당하지 않고 해외 서비스 결제하는 방법",
    category: "payment",
    icon: "CreditCard",
    readTimeMinutes: 4,
    lastUpdated: "2026-02-18",
    steps: [
      {
        title: "해외결제 활성화",
        content:
          "카드사 앱에서 해외결제 허용 설정을 확인하세요. '온라인 해외결제'가 별도 항목인 경우가 많습니다. 신한, 삼성, KB 등 주요 카드사 앱에서 설정 가능합니다.",
      },
      {
        title: "추천 카드",
        content:
          "Visa/Mastercard 체크카드가 해외 온라인 결제에 가장 적합합니다. 토스뱅크, 카카오뱅크 체크카드가 통과율이 높고 수수료도 낮습니다. 해외결제 수수료는 보통 1-2% 수준입니다.",
      },
      {
        title: "주소 입력 팁",
        content:
          "영문 주소 변환은 juso.go.kr에서 확인하세요. ZIP 코드는 우편번호 5자리를 입력합니다. State는 비워두거나 'Seoul', 'Gyeonggi' 등 영문 지역명을 입력하세요.",
      },
      {
        title: "가상카드 활용",
        content:
          "일부 서비스가 한국 실물 카드를 거절하는 경우 토스 Visa 가상카드로 통과할 수 있습니다. 가상카드는 토스 앱 > 카드 > 인터넷 전용 카드에서 발급 가능합니다.",
      },
    ],
  },
  {
    id: "student-verification",
    slug: "student-verification",
    title: "해외 서비스 학생 인증 완벽 가이드",
    subtitle: "한국 학생이 해외 학생 할인을 받는 방법",
    category: "verification",
    icon: "UserCheck",
    readTimeMinutes: 6,
    lastUpdated: "2026-02-12",
    steps: [
      {
        title: "필요 서류 준비",
        content:
          "영문 재학증명서 (학교 행정실 또는 정부24에서 발급), 학생증 사진, .ac.kr 이메일을 준비하세요. 대부분의 해외 서비스는 이 중 하나만 있으면 인증이 가능합니다.",
      },
      {
        title: "SheerID 인증",
        content:
          "많은 해외 서비스(Apple, Spotify, YouTube 등)가 SheerID를 사용합니다. 한국 대학도 대부분 SheerID 데이터베이스에 등록되어 있어 학교명 검색 후 .ac.kr 이메일만 인증하면 됩니다.",
      },
      {
        title: "GitHub/UNiDAYS 활용",
        content:
          "GitHub Student Pack이나 UNiDAYS 인증을 먼저 받아두면 다른 서비스의 학생 인증이 훨씬 쉬워집니다. 이 플랫폼들의 인증서를 다른 서비스 신청 시 증빙으로 사용할 수 있습니다.",
      },
      {
        title: "인증 실패 시 대처법",
        content:
          "자동 인증이 실패하면 수동 인증을 요청하세요. 영문 재학증명서 PDF를 첨부하면 대부분 1-3일 내에 승인됩니다. 고객센터에 영어로 간단히 메일을 보내면 됩니다.",
      },
    ],
  },
];
