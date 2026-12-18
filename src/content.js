const content = {
  brand: 'PayPick',
  navigationLabel: '주요 메뉴',
  navigation: [
    { label: '서비스 소개', href: '#problem' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '핵심 기능', href: '#features' },
    { label: '오픈 소식', href: '#launch' },
  ],
  theme: {
    darkMode: '다크 모드',
    lightMode: '라이트 모드',
    darkModeAction: '다크 모드 켜기',
    lightModeAction: '라이트 모드 켜기',
    darkIcon: '☾',
    lightIcon: '☀',
  },
  hero: {
    eyebrow: '결제의 새로운 기준, PayPick',
    title: '이번 결제,\n가장 유리한 카드로',
    description:
      '카드별 실적과 남은 혜택을 살펴보고, 결제처와 금액에 맞는 카드를 추천해 드려요.',
    primaryAction: '오픈 알림 신청하기',
    secondaryAction: '이용 방법 보기',
    mockup: {
      label: '이번 달 카드 혜택',
      title: '오늘은 이 카드로 결제해 보세요',
      merchant: '오늘의 결제',
      merchantName: '스타벅스',
      amount: '₩ 6,500',
      recommendation: '가장 유리한 카드',
      cardName: 'PayPick 카드',
      benefit: '1,950원 혜택',
      available: '남은 할인 한도',
      remaining: '18,050원',
      networkLabel: 'CARD',
    },
  },
  problem: {
    eyebrow: '공감',
    title: '카드 혜택, 매번 챙기기 번거로우셨나요?',
    description:
      '카드마다 다른 조건과 혜택을 기억하고, 결제할 때마다 비교하기 어려울 수 있어요.',
    cards: [
      {
        number: '01',
        icon: '◇',
        title: '할인 조건이 제각각',
        description: '카드마다 다른 혜택 조건을 확인해야 해요.',
      },
      {
        number: '02',
        icon: '↗',
        title: '이용 실적을 챙겨야 해요',
        description: '카드별 실적을 따로 기억하기 번거로워요.',
      },
      {
        number: '03',
        icon: '◷',
        title: '남은 혜택이 헷갈려요',
        description: '할인 한도가 얼마나 남았는지 확인하기 어려워요.',
      },
    ],
  },
  howItWorks: {
    eyebrow: '이용 방법',
    title: '결제할 카드를 더 쉽게 고르도록',
    description:
      '카드 혜택과 결제 정보를 바탕으로 추천 카드를 확인해 보세요.',
    steps: [
      {
        number: '01',
        title: '카드 혜택 확인',
        description: '카드별 이용 실적과 남은 할인 한도를 확인해요.',
      },
      {
        number: '02',
        title: '결제 정보 살펴보기',
        description: '결제처와 결제 금액을 확인해요.',
      },
      {
        number: '03',
        title: '추천 카드 확인',
        description: '결제 조건에 맞는 카드를 추천해요.',
      },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: 'PayPick이 궁금하신가요?',
    description: '서비스에 대해 자주 묻는 질문을 확인해 보세요.',
    items: [
      {
        question: 'PayPick은 어떤 서비스인가요?',
        answer:
          '카드별 이용 실적과 남은 혜택을 확인하고, 결제처와 금액에 맞는 카드를 추천해 드리는 서비스예요.',
      },
      {
        question: '추천 카드는 어떤 기준으로 보여주나요?',
        answer:
          '결제처와 결제 금액, 카드별 혜택 조건을 바탕으로 결제에 더 유리한 카드를 추천해요.',
      },
      {
        question: '카드별로 어떤 정보를 확인할 수 있나요?',
        answer:
          '카드별 이용 실적과 남은 할인 한도를 확인할 수 있어요.',
      },
    ],
  },
  features: {
    eyebrow: '핵심 기능',
    title: '카드 혜택을 한곳에서 확인하세요',
    description:
      '흩어져 있던 카드 정보를 모아, 결제 순간 필요한 혜택을 한눈에 보여드려요.',
    cards: [
      {
        icon: '▤',
        title: '이용 실적 확인',
        description: '카드별 이용 실적을 확인할 수 있어요.',
      },
      {
        icon: '◉',
        title: '남은 할인 한도 확인',
        description: '카드별 잔여 할인 한도를 살펴볼 수 있어요.',
      },
      {
        icon: '✳',
        title: '결제 조건별 카드 추천',
        description:
          '결제처와 금액을 바탕으로 추천 카드를 확인할 수 있어요.',
      },
    ],
  },
  launch: {
    eyebrow: '곧 만나요',
    title: 'PayPick 오픈 소식을 받아보세요',
    description: '더 유리한 결제를 위한 준비가 시작되고 있어요.',
    action: '서비스 소개 다시 보기',
  },
  waitlist: {
    eyebrow: '오픈 알림 신청',
    title: 'PayPick을 가장 먼저 만나보세요',
    description: '이메일을 등록하고 PayPick의 출시 소식을 받아보세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력해 주세요',
    submitButton: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료되었어요.',
    duplicate: '이미 등록된 이메일 주소예요.',
    loadError: '저장된 대기자 정보를 불러오지 못했어요.',
    storageError: '등록 정보를 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.',
    countLabel: '이 브라우저에서 등록된 대기자:',
    countUnit: '명',
  },
  footer: {
    tagline: '오늘의 결제를 더 똑똑하게.',
    copyright: '© 2026 PayPick. All rights reserved.',
  },
}

export default content
