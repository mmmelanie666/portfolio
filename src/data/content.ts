export const heroContent = {
  title: 'МЕЛАНА ВАНИОСОВА',
  subtitle: 'Проектирую сайты для бизнеса с продуманной структурой и крутым визуалом',
  cta: 'заказать сайт',
};

export const heroContentEn = {
  title: 'MELANIE VANIOSOVA',
  subtitle: 'Websites for business with smart structure and bold visuals',
  cta: 'order a site',
};

export const processSteps = [
  {
    number: '01',
    title: 'Знакомство и бриф',
    description: 'По итогам созвона или брифа определяем цели, объемы и задачи сайта.',
  },
  {
    number: '02',
    title: 'Структура и UX',
    description: 'Анализирую информацию. Изучаю аудиторию, собираю логику сайта, определяю структуру и пишу текст.',
  },
  {
    number: '03',
    title: 'Дизайн-концепция',
    description: 'Ищу визуальный язык, подбираю типографику и цвета, которые идеально отражают ценности и вайб вашего бизнеса.',
  },
  {
    number: '04',
    title: 'Макет и прототип',
    description: 'Собираю структуру сайта в прототип. После согласования собираю макет сайта в выбранной дизайн-концепции.',
  },
  {
    number: '05',
    title: 'Верстка',
    description: 'Переношу сайт на Tilda, адаптирую под все разрешения, добавляю анимации и необходимый функционал. Подключаю формы, домен и базовые SEO-настройки.',
  },
];

export const advantages = [
  {
    title: 'Богатый опыт',
    description: 'У меня за плечами работа в больших международных и российских компаниях, успела поработать даже со Сбером и Газпромом.',
    icon: '/svg/advantages/pic-2.png',
  },
  {
    title: 'Гибкость и удобство',
    description: 'В общении всегда ищу компромисс. Нахожу идеальный баланс между крутыми визуальными идеями и реальными задачами вашего бизнеса.',
    icon: '/svg/advantages/pic-3.png',
  },
  {
    title: 'Прозрачный процесс',
    description: 'Я работаю по договору, выполняю свои обязательства и соблюдаю сроки, не пропадаю и не бросаю проекты, держу заказчика в курсе всех процессов.',
    icon: '/svg/advantages/pic-4.png',
  },
  {
    title: 'Фокус на задаче и смыслах',
    description: 'Делаю не просто красивую картинку, а для начала провожу глубокую аналитику, чтобы сайт стал инструментом и решал задачу вашего бизнеса.',
    icon: '/svg/advantages/pic-5.svg',
  },
  {
    title: 'Адаптивы',
    description: '80% пользователей смотрят сайт с телефона, поэтому я уделяю должное внимание адаптивной верстке макетов, чтобы ваш сайт был красивым и удобным не только с компьютера, но и с телефона.',
    icon: '/svg/advantages/pic-6.svg',
  },
  {
    title: 'Код',
    description: 'Сделаю стандартный сайт на Тильде/Вебфлоу уникальным за счет индивидуальных модификаций.',
    icon: '/svg/advantages/pic.png',
  },
  {
    title: 'Нейросети',
    description: 'Заменяю банальные стоки уникальной графикой и кинематографичными AI-видео. Сделаю вам полностью уникальный проект.',
    icon: '/svg/advantages/pic-1.png',
  },
];

export const services = [
  {
    title: 'МНОГОСТРАНИЧНЫЙ САЙТ',
    description: 'Сложная архитектура, упакованная в подходящий визуал. Подробно и эстетично рассказываем о ваших услугах, команде и кейсах, выстраивая правильное позиционирование и доверие аудитории',
    timeframe: 'от 14 дней',
    price: 'от 40 000 ₽',
  },
  {
    title: 'ЛЕНДИНГ',
    description: 'Сайт-презентация под конкретную задачу: запуск продукта, анонс услуги или спецпроект. Проектирую чистый интерфейс и логику, которая уверенно ведет пользователя к заявке',
    timeframe: 'от 14 дней',
    price: 'от 25 000 ₽',
  },
  {
    title: 'ИНТЕРНЕТ-МАГАЗИН',
    description: 'Проектирую логичную структуру каталога, детальные карточки товаров и бесшовный путь клиента от выбора до корзины',
    timeframe: 'от 14 дней',
    price: 'от 50 000 ₽',
  },
  {
    title: 'БРЕНДИНГ',
    description: 'Создание уникального визуального стиля: логотип, цвета, типографика и правила использования.',
    timeframe: 'от 14 дней',
    price: 'от 50 000 ₽',
  },
];

export interface CaseItem {
  id: number;
  title: string;
  image: string;
  v2Image?: string;
  link: string;
  fullImage?: string;
  isAi?: boolean;
}

export const cases: CaseItem[] = [
  {
    id: 4,
    title: 'САЙТ ДЛЯ ФОТОГРАФА',
    image: '/cases/case-4.jpg?v=2',
    v2Image: '/cases/v2-case-4.jpg',
    link: 'https://vaniosovaph.ru/',
  },
  {
    id: 2,
    title: "HYBRID CONF' 25",
    image: '/cases/case-2.jpg',
    v2Image: '/cases/v2-case-2.jpg',
    fullImage: '/cases/hybrid-conf-full.jpg',
    link: '#',
  },
  {
    id: 1,
    title: 'МАХОВИК ПРОСТРАНСТВА',
    image: '/cases/case-1.jpg?v=3',
    v2Image: '/cases/v2-case-1.jpg',
    link: 'https://outerspacer.tilda.ws/',
  },
  {
    id: 5,
    title: 'WOOL FORM',
    image: '/cases/case-5.jpg',
    v2Image: '/cases/v2-case-5.jpg',
    fullImage: '/cases/wool-form-full.jpg',
    link: '#',
    isAi: true,
  },
  {
    id: 6,
    title: 'HYBRID × BRAVECTO',
    image: '/cases/case-6.jpg',
    v2Image: '/cases/v2-case-6.jpg',
    fullImage: '/cases/bravecto-full.jpg',
    link: '#',
    isAi: true,
  },
];

export const footerContent = {
  title: 'ВАШ ДИЗАЙНЕР МЕЛАНА',
  buttonText: 'заказать сайт',
  telegramLink: 'https://t.me/melanchonie',
  socials: [
    { title: 'THREADS', link: 'https://www.threads.com/@melnchks?igshid=NTc4MTIwNjQ2YQ==' },
    { title: 'INSTAGRAM', link: 'https://www.instagram.com/melnchks' },
    { title: 'BEHANCE', link: 'https://www.behance.net/m8ldessin' },
    { title: 'PINTEREST', link: 'https://pin.it/R1qXQBHYV' },
  ],
};

export const processStepsEn = [
  {
    number: '01',
    title: 'Discovery & Brief',
    description:
      "After a call or brief, we align on the website's goals, scope, and key tasks.",
  },
  {
    number: '02',
    title: 'Structure & UX',
    description:
      'I analyze your input, study the audience, map out the site logic, define the structure, and draft the copy.',
  },
  {
    number: '03',
    title: 'Design Concept',
    description:
      "I explore the visual language, selecting typography and colors that capture your brand's values and vibe.",
  },
  {
    number: '04',
    title: 'Prototype & Layouts',
    description:
      'I assemble the structure into a prototype, and once approved, design full layouts in the chosen visual concept.',
  },
  {
    number: '05',
    title: 'Development & Launch',
    description:
      'I build the site on Tilda, adapt it for every screen size, add animations and features, and connect forms, domain, and basic SEO.',
  },
];

export const advantagesEn = [
  {
    title: 'Strong experience',
    description:
      'I have worked with major international and Russian companies, including Sber and Gazprom.',
    icon: '/svg/advantages/pic-2.png',
  },
  {
    title: 'Flexibility & ease',
    description:
      'I always find common ground — balancing bold visual ideas with your real business goals.',
    icon: '/svg/advantages/pic-3.png',
  },
  {
    title: 'Transparent process',
    description:
      'I work under contract, honor commitments and deadlines, stay responsive, and keep you updated at every stage.',
    icon: '/svg/advantages/pic-4.png',
  },
  {
    title: 'Focus on goals & meaning',
    description:
      "I don't just make pretty pictures — I start with deep research so your website works as a tool that solves real business tasks.",
    icon: '/svg/advantages/pic-5.svg',
  },
  {
    title: 'Responsive layouts',
    description:
      '80% of visitors browse from mobile, so I carefully craft responsive layouts that look great and feel effortless on every screen.',
    icon: '/svg/advantages/pic-6.svg',
  },
  {
    title: 'Custom code',
    description:
      'I turn standard Tilda or Webflow builds into one-of-a-kind websites with custom code modifications.',
    icon: '/svg/advantages/pic.png',
  },
  {
    title: 'AI visuals',
    description:
      'I replace generic stock photos with bespoke graphics and cinematic AI video to make your project truly unique.',
    icon: '/svg/advantages/pic-1.png',
  },
];

export const servicesEn = [
  {
    title: 'MULTI-PAGE WEBSITE',
    description:
      'Complex architecture paired with tailored visuals. A clear, aesthetic showcase of your services, team, and case studies that builds strong positioning and audience trust.',
    timeframe: 'from 14 days',
    price: 'from $500',
  },
  {
    title: 'LANDING PAGE',
    description:
      'A focused showcase built for a single goal: product launch, service announcement, or special campaign. Clean UI and clear logic that guide visitors toward reaching out.',
    timeframe: 'from 14 days',
    price: 'from $300',
  },
  {
    title: 'ONLINE STORE',
    description:
      'Logical catalog architecture, detailed product cards, and a seamless customer journey from browsing to checkout.',
    timeframe: 'from 14 days',
    price: 'from $600',
  },
  {
    title: 'BRANDING',
    description:
      'A distinctive visual identity system: logo, color palette, typography, and practical usage guidelines.',
    timeframe: 'from 14 days',
    price: 'from $600',
  },
];

export const casesEn: CaseItem[] = [
  {
    id: 4,
    title: 'PHOTOGRAPHER WEBSITE',
    image: '/cases/case-4.jpg?v=2',
    v2Image: '/cases/v2-case-4.jpg',
    link: 'https://vaniosovaph.ru/',
  },
  {
    id: 2,
    title: "HYBRID CONF' 25",
    image: '/cases/case-2.jpg',
    v2Image: '/cases/v2-case-2.jpg',
    fullImage: '/cases/hybrid-conf-full.jpg',
    link: '#',
  },
  {
    id: 1,
    title: 'FLYWHEEL OF SPACE',
    image: '/cases/case-1.jpg?v=3',
    v2Image: '/cases/v2-case-1.jpg',
    link: 'https://outerspacer.tilda.ws/',
  },
  {
    id: 5,
    title: 'WOOL FORM',
    image: '/cases/case-5.jpg',
    v2Image: '/cases/v2-case-5.jpg',
    fullImage: '/cases/wool-form-full.jpg',
    link: '#',
    isAi: true,
  },
  {
    id: 6,
    title: 'HYBRID × BRAVECTO',
    image: '/cases/case-6.jpg',
    v2Image: '/cases/v2-case-6.jpg',
    fullImage: '/cases/bravecto-full.jpg',
    link: '#',
    isAi: true,
  },
];

export const footerContentEn = {
  ...footerContent,
  title: 'YOUR DESIGNER MELANIE',
  buttonText: 'order a site',
};

export function getLocalizedContent(lang: 'ru' | 'en') {
  if (lang === 'en') {
    return {
      heroContent: heroContentEn,
      processSteps: processStepsEn,
      advantages: advantagesEn,
      services: servicesEn,
      cases: casesEn,
      footerContent: footerContentEn,
    };
  }
  return {
    heroContent,
    processSteps,
    advantages,
    services,
    cases,
    footerContent,
  };
}
