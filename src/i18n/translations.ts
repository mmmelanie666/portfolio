import type { Language } from '@/i18n/LanguageContext';

export interface Translations {
  v2: {
    langSwitchAria: string;
    langSwitchTitle: string;
    roomAlt: string;
    powerOnPrompt: string;
    identityFirstName: string;
    identityLastName: string;
    identityRole: string;
    mobileCta: string;
    startBtn: string;
    desktopIcons: {
      about: string;
      cases: string;
      trash: string;
    };
    compactIcons: {
      about: string;
      cases: string;
      services: string;
      process: string;
      contacts: string;
      trash: string;
    };
    topButtons: {
      about: string;
      cases: string;
      services: string;
      process: string;
      contacts: string;
    };
    windowTitles: {
      about: string;
      cases: string;
      services: string;
      process: string;
      contacts: string;
      trash: string;
      minesweeper: string;
      shutdown: string;
    };
    controls: {
      minimize: string;
      maximize: string;
      restore: string;
      help: string;
      close: string;
    };
    about: {
      photoAlt: string;
      role: string;
      experienceLabel: string;
      experienceValue: string;
      locationLabel: string;
      locationValue: string;
      stackLabel: string;
      stackValue: string;
      advantagesTitle: string;
      contactCta: string;
    };
    cases: {
      allTab: string;
      aiTab: string;
      viewMockup: string;
      visitSite: string;
      contactCta: string;
      viewerDialogAria: (title: string) => string;
      viewerTitleSuffix: string;
      viewerCloseAria: string;
      openInNewTab: string;
      closeBtn: string;
    };
    services: {
      tabs: [string, string, string, string, string];
      timelineLabel: string;
      pricingLabel: string;
      contactCta: string;
    };
    process: {
      stepLabel: (num: string) => string;
      progressLabel: (pct: number) => string;
      contractLabel: string;
      backBtn: string;
      nextBtn: string;
      contactCta: string;
    };
    trash: {
      filledText: string;
      emptyText: string;
      okBtn: string;
      emptyBtn: string;
    };
    minesweeper: {
      newGameTitle: string;
      won: string;
      lost: string;
      playing: string;
    };
    shutdown: {
      heading: string;
      optionOff: string;
      optionV1: string;
      yesBtn: string;
      noBtn: string;
    };
    startMenu: {
      programs: string;
      documents: string;
      contacts: string;
      shutdown: string;
      about: string;
      cases: string;
      services: string;
      process: string;
      minesweeper: string;
    };
    nokia: {
      keychainAlt: string;
      keychainAriaIdle: string;
      keychainAriaPlaying: string;
      keychainTitleIdle: string;
      keychainTitlePlaying: string;
      desktopAriaIdle: string;
      desktopAriaPlaying: string;
      desktopTitleIdle: string;
      desktopTitlePlaying: string;
    };
    stickyNote: {
      alt: string;
      openAria: string;
      openTitle: string;
      dialogAria: string;
      closeAria: string;
    };
    orderButton: {
      title: string;
      aria: string;
    };
    emailModal: {
      title: string;
      dialogAria: string;
      subtitle: string;
      toLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      sendBtn: string;
      sendingBtn: string;
      successTitle: string;
      successText: string;
      doneBtn: string;
      errorText: string;
      copyBtn: string;
      copiedBtn: string;
      gmailBtn: string;
      mailAppBtn: string;
      closeBtn: string;
    };
    preloader: {
      aria: (pct: number) => string;
      label: string;
    };
  };
  cookie: {
    regionAria: string;
    closeBannerAria: string;
    bannerText: string;
    learnMore: string;
    gotIt: string;
    dialogAria: string;
    dialogTitle: string;
    closeDialogAria: string;
    yandexPolicyUrl: string;
    sections: {
      s1Title: string;
      s1BodyBefore: string;
      s1BodyAfter: string;
      s2Title: string;
      s2BodyBefore: string;
      s2LinkLabel: string;
      s2BodyAfter: string;
      s3Title: string;
      s3Body: string;
      s4Title: string;
      s4Body: string;
      s5Title: string;
      s5BodyBefore: string;
    };
    contactHref: string;
    contactLabel: string;
    closeBtn: string;
    acceptBtn: string;
  };
}

export const translations: Record<Language, Translations> = {
  ru: {
    v2: {
      langSwitchAria: 'Переключить язык на английский',
      langSwitchTitle: 'Switch to English (EN)',
      roomAlt: 'Рабочий стол с ретро-монитором',
      powerOnPrompt: 'Нажмите на экран для включения',
      identityFirstName: 'МЕЛАНИЯ',
      identityLastName: 'ВАНИОСОВА',
      identityRole: 'дизайнер сайтов',
      mobileCta: 'ЗАКАЗАТЬ САЙТ',
      startBtn: 'Пуск',
      desktopIcons: {
        about: 'Обо мне',
        cases: 'Мои кейсы',
        trash: 'Корзина',
      },
      compactIcons: {
        about: 'Обо мне',
        cases: 'Кейсы',
        services: 'Услуги',
        process: 'Этапы',
        contacts: 'Контакты',
        trash: 'Корзина',
      },
      topButtons: {
        about: 'Обо мне',
        cases: 'Кейсы',
        services: 'Услуги',
        process: 'Этапы',
        contacts: 'Контакты',
      },
      windowTitles: {
        about: 'Свойства: Мелана Ваниосова',
        cases: 'C:\\Мои_кейсы',
        services: 'Услуги',
        process: 'Этапы работы — 5 шагов',
        contacts: 'Контакты',
        trash: 'Корзина',
        minesweeper: 'Сапёр',
        shutdown: 'Завершение работы fifows18',
      },
      controls: {
        minimize: 'Свернуть',
        maximize: 'Развернуть',
        restore: 'Восстановить',
        help: 'Справка',
        close: 'Закрыть',
      },
      about: {
        photoAlt: 'Мелания Ваниосова',
        role: 'Веб-дизайнер / UX & UI',
        experienceLabel: 'Опыт:',
        experienceValue: '3 года',
        locationLabel: 'Местоположение:',
        locationValue: 'Тайланд',
        stackLabel: 'Стек:',
        stackValue: 'Figma, Tilda, Webflow, кастомный код, AI',
        advantagesTitle: 'Преимущества',
        contactCta: 'Связаться',
      },
      cases: {
        allTab: 'Все кейсы',
        aiTab: 'Кейсы с AI',
        viewMockup: 'Открыть макет',
        visitSite: 'Открыть сайт',
        contactCta: 'Связаться',
        viewerDialogAria: (title) => `Макет сайта: ${title}`,
        viewerTitleSuffix: 'Просмотр макета',
        viewerCloseAria: 'Закрыть просмотр макета',
        openInNewTab: 'Открыть в новой вкладке ↗',
        closeBtn: 'Закрыть',
      },
      services: {
        tabs: ['Сайт', 'Лендинг', 'Магазин', 'Брендинг', 'Все цены'],
        timelineLabel: 'Срок разработки',
        pricingLabel: 'Стоимость',
        contactCta: 'Связаться',
      },
      process: {
        stepLabel: (num) => `Этап ${num} из 05:`,
        progressLabel: (pct) => `Готовность проекта: ${pct}%`,
        contractLabel: 'Работа по договору и согласованным срокам',
        backBtn: '< Назад',
        nextBtn: 'Далее >',
        contactCta: 'Связаться',
      },
      trash: {
        filledText:
          'В корзине лежат: скучные шаблонные сайты, сорванные дедлайны и сломанная мобильная верстка.',
        emptyText:
          'Корзина очищена. Остались только продуманные сайты и чистая типографика.',
        okBtn: 'Супер',
        emptyBtn: 'Очистить',
      },
      minesweeper: {
        newGameTitle: 'Новая игра',
        won: 'Победа! Все мины найдены.',
        lost: 'Бум! Нажмите на смайлик.',
        playing: 'Классический Сапёр 8x8',
      },
      shutdown: {
        heading: 'Выберите нужное действие:',
        optionOff: 'Выключить экран монитора',
        optionV1: 'Обычная версия сайта (v1)',
        yesBtn: 'Да',
        noBtn: 'Нет',
      },
      startMenu: {
        programs: 'Программы',
        documents: 'Документы',
        contacts: 'Контакты',
        shutdown: 'Выход...',
        about: 'Обо мне',
        cases: 'Мои кейсы',
        services: 'Услуги',
        process: 'Этапы работы',
        minesweeper: 'Игры: Сапёр',
      },
      nokia: {
        keychainAlt: 'Брелок Nokia 3310',
        keychainAriaIdle: 'Брелок Nokia 3310 — позвонить',
        keychainAriaPlaying: 'Брелок Nokia 3310 — идёт звонок, нажмите чтобы сбросить',
        keychainTitleIdle: 'Позвонить',
        keychainTitlePlaying: 'Сбросить звонок',
        desktopAriaIdle: 'Nokia 3310 — позвонить',
        desktopAriaPlaying: 'Nokia 3310 — идёт звонок, нажмите чтобы сбросить',
        desktopTitleIdle: 'Позвонить на Nokia 3310',
        desktopTitlePlaying: 'Сбросить звонок',
      },
      stickyNote: {
        alt: 'Сайты для бизнеса с продуманной структурой и визуалом',
        openAria: 'Увеличить стикер: сайты для бизнеса с продуманной структурой и визуалом',
        openTitle: 'Нажмите, чтобы приблизить стикер',
        dialogAria: 'Стикер: сайты для бизнеса с продуманной структурой и визуалом',
        closeAria: 'Закрыть',
      },
      orderButton: {
        title: 'Заказать сайт в Telegram (@melanchonie)',
        aria: 'Заказать сайт в Telegram (@melanchonie)',
      },
      emailModal: {
        title: 'Новое письмо — Почта',
        dialogAria: 'Написать на почту vmemememev@gmail.com',
        subtitle: 'Напишите мне на почту — обычно отвечаю в течение дня:',
        toLabel: 'Кому:',
        nameLabel: 'Имя:',
        namePlaceholder: 'Как к вам обращаться',
        emailLabel: 'Ваш email:',
        emailPlaceholder: 'name@example.com',
        messageLabel: 'Сообщение:',
        messagePlaceholder: 'Расскажите о проекте, сроках и задачах...',
        sendBtn: 'Отправить',
        sendingBtn: 'Отправка...',
        successTitle: 'Письмо отправлено!',
        successText: 'Спасибо! Я получила ваше сообщение и скоро отвечу на указанную почту.',
        doneBtn: 'Готово',
        errorText:
          'Не удалось отправить прямо сейчас. Попробуйте ещё раз или скопируйте почту / откройте Gmail.',
        copyBtn: 'Скопировать',
        copiedBtn: 'Скопировано ✓',
        gmailBtn: 'Открыть в Gmail ↗',
        mailAppBtn: 'Почтовый клиент',
        closeBtn: 'Закрыть',
      },
      preloader: {
        aria: (pct) => `Загрузка сайта ${pct}%`,
        label: 'Загрузка сайта...',
      },
    },
    cookie: {
      regionAria: 'Уведомление об использовании cookie',
      closeBannerAria: 'Закрыть уведомление о cookie',
      bannerText:
        'Я использую файлы cookie и Яндекс.Метрику, чтобы сайт работал лучше. Продолжая пользоваться сайтом, вы соглашаетесь с этим.',
      learnMore: 'Подробнее',
      gotIt: 'Хорошо',
      dialogAria: 'Политика обработки cookie и данных',
      dialogTitle: 'Политика cookie — Блокнот',
      closeDialogAria: 'Закрыть окно политики cookie',
      yandexPolicyUrl: 'https://yandex.ru/legal/confidential/',
      sections: {
        s1Title: '1. Общие положения',
        s1BodyBefore:
          'Настоящий документ описывает порядок использования файлов cookie и средств веб-аналитики на сайте-портфолио веб-дизайнера Мелании Ваниосовой (',
        s1BodyAfter:
          '). На сайте нет форм регистрации или оплаты; данные, которые вы добровольно указываете в окне отправки письма (имя, email, сообщение), используются только для ответа на ваш запрос.',
        s2Title: '2. Файлы cookie и Яндекс.Метрика',
        s2BodyBefore:
          'Для анализа посещаемости и улучшения интерфейса на сайте подключён сервис веб-аналитики Яндекс.Метрика (счётчик № 114759386, ООО «ЯНДЕКС»). Сервис автоматически собирает обезличенные технические данные: файлы cookie, IP-адрес, сведения о браузере и устройстве, источник перехода и обезличенные действия на странице. Подробнее об условиях обработки данных Яндексом — в ',
        s2LinkLabel: 'Политике конфиденциальности Яндекса',
        s2BodyAfter: '.',
        s3Title: '3. Переходы в мессенджеры и соцсети',
        s3Body:
          'Ссылки с кнопками связи ведут на внешние площадки (Telegram @melanchonie и социальные сети). При переходе на сторонние ресурсы действуют правила и политики конфиденциальности этих сервисов.',
        s4Title: '4. Управление файлами cookie',
        s4Body:
          'Вы можете в любой момент ограничить или отключить сохранение файлов cookie в настройках своего браузера или использовать режим инкогнито. Сайт продолжит работать корректно.',
        s5Title: '5. Контакты для вопросов',
        s5BodyBefore:
          'По любым вопросам, связанным с работой сайта и обработкой технических данных, можно написать в Telegram: ',
      },
      contactHref: 'https://t.me/melanchonie',
      contactLabel: 'https://t.me/melanchonie',
      closeBtn: 'Закрыть',
      acceptBtn: 'Принять и закрыть',
    },
  },
  en: {
    v2: {
      langSwitchAria: 'Switch language to Russian',
      langSwitchTitle: 'Переключить на русский (RU)',
      roomAlt: 'Desk with a retro CRT monitor',
      powerOnPrompt: 'Click the screen to turn on',
      identityFirstName: 'MELANIE',
      identityLastName: 'VANIOSOVA',
      identityRole: 'web designer',
      mobileCta: 'ORDER A SITE',
      startBtn: 'Start',
      desktopIcons: {
        about: 'About',
        cases: 'My Cases',
        trash: 'Recycle Bin',
      },
      compactIcons: {
        about: 'About',
        cases: 'Cases',
        services: 'Services',
        process: 'Process',
        contacts: 'Contacts',
        trash: 'Bin',
      },
      topButtons: {
        about: 'About',
        cases: 'Cases',
        services: 'Services',
        process: 'Process',
        contacts: 'Contacts',
      },
      windowTitles: {
        about: 'Properties: Melanie Vaniosova',
        cases: 'C:\\My_Cases',
        services: 'Services',
        process: 'Work Process — 5 Steps',
        contacts: 'Contacts',
        trash: 'Recycle Bin',
        minesweeper: 'Minesweeper',
        shutdown: 'Shut Down fifows18',
      },
      controls: {
        minimize: 'Minimize',
        maximize: 'Maximize',
        restore: 'Restore',
        help: 'Help',
        close: 'Close',
      },
      about: {
        photoAlt: 'Melanie Vaniosova',
        role: 'Web Designer / UX & UI',
        experienceLabel: 'Experience:',
        experienceValue: '3 years',
        locationLabel: 'Location:',
        locationValue: 'Thailand',
        stackLabel: 'Stack:',
        stackValue: 'Figma, Tilda, Webflow, custom code, AI',
        advantagesTitle: 'Why work with me',
        contactCta: 'Contact me',
      },
      cases: {
        allTab: 'All cases',
        aiTab: 'AI cases',
        viewMockup: 'View mockup',
        visitSite: 'Visit website',
        contactCta: 'Contact me',
        viewerDialogAria: (title) => `Website mockup: ${title}`,
        viewerTitleSuffix: 'Mockup Viewer',
        viewerCloseAria: 'Close mockup viewer',
        openInNewTab: 'Open in new tab ↗',
        closeBtn: 'Close',
      },
      services: {
        tabs: ['Website', 'Landing', 'Store', 'Branding', 'All prices'],
        timelineLabel: 'Timeline',
        pricingLabel: 'Pricing',
        contactCta: 'Contact me',
      },
      process: {
        stepLabel: (num) => `Step ${num} of 05:`,
        progressLabel: (pct) => `Project progress: ${pct}%`,
        contractLabel: 'Contract-based workflow and agreed deadlines',
        backBtn: '< Back',
        nextBtn: 'Next >',
        contactCta: 'Contact me',
      },
      trash: {
        filledText:
          'Inside the bin: boring template sites, missed deadlines, and broken mobile layouts.',
        emptyText:
          'The bin is empty. Only thoughtful websites and crisp typography remain.',
        okBtn: 'Nice',
        emptyBtn: 'Empty Bin',
      },
      minesweeper: {
        newGameTitle: 'New game',
        won: 'You win! All mines found.',
        lost: 'Boom! Click the smiley.',
        playing: 'Classic Minesweeper 8x8',
      },
      shutdown: {
        heading: 'What do you want to do?',
        optionOff: 'Turn off monitor screen',
        optionV1: 'Classic website version (v1)',
        yesBtn: 'Yes',
        noBtn: 'No',
      },
      startMenu: {
        programs: 'Programs',
        documents: 'Documents',
        contacts: 'Contacts',
        shutdown: 'Shut Down...',
        about: 'About',
        cases: 'My Cases',
        services: 'Services',
        process: 'Work Process',
        minesweeper: 'Games: Minesweeper',
      },
      nokia: {
        keychainAlt: 'Nokia 3310 keychain',
        keychainAriaIdle: 'Nokia 3310 keychain — call now',
        keychainAriaPlaying: 'Nokia 3310 keychain — ringing, tap to hang up',
        keychainTitleIdle: 'Call',
        keychainTitlePlaying: 'Hang up',
        desktopAriaIdle: 'Nokia 3310 — call now',
        desktopAriaPlaying: 'Nokia 3310 — ringing, click to hang up',
        desktopTitleIdle: 'Call Nokia 3310',
        desktopTitlePlaying: 'Hang up',
      },
      stickyNote: {
        alt: 'Websites for business with smart structure and bold visuals',
        openAria: 'Zoom sticky note: websites for business with smart structure and bold visuals',
        openTitle: 'Click to zoom sticky note',
        dialogAria: 'Sticky note: websites for business with smart structure and bold visuals',
        closeAria: 'Close',
      },
      orderButton: {
        title: 'Order a site by email (vmemememev@gmail.com)',
        aria: 'Order a site by email (vmemememev@gmail.com)',
      },
      emailModal: {
        title: 'Direct mail to Melanie',
        dialogAria: 'Send email to vmemememev@gmail.com',
        subtitle: 'Describe your idea or project — I usually reply within a day:',
        toLabel: 'To:',
        nameLabel: 'Name:',
        namePlaceholder: 'Your name',
        emailLabel: 'Your email:',
        emailPlaceholder: 'name@example.com',
        messageLabel: 'Message:',
        messagePlaceholder: 'Tell me about your project, timeline, and goals...',
        sendBtn: 'Send',
        sendingBtn: 'Sending...',
        successTitle: 'Message sent!',
        successText: 'Thanks! I got your message and will reply to your email soon.',
        doneBtn: 'Done',
        errorText:
          'Could not send right now. Please try again, copy the email, or open Gmail.',
        copyBtn: 'Copy',
        copiedBtn: 'Copied ✓',
        gmailBtn: 'Open in Gmail ↗',
        mailAppBtn: 'Mail App',
        closeBtn: 'Close',
      },
      preloader: {
        aria: (pct) => `Loading website ${pct}%`,
        label: 'Loading website...',
      },
    },
    cookie: {
      regionAria: 'Cookie notice',
      closeBannerAria: 'Close cookie notice',
      bannerText:
        'I use cookies and Yandex.Metrika to make this website work better. By continuing to browse, you agree to this.',
      learnMore: 'Learn more',
      gotIt: 'Got it',
      dialogAria: 'Cookie and data policy',
      dialogTitle: 'Cookie Policy — Notepad',
      closeDialogAria: 'Close cookie policy window',
      yandexPolicyUrl: 'https://yandex.com/legal/confidential/',
      sections: {
        s1Title: '1. Overview',
        s1BodyBefore:
          'This document explains how cookies and web analytics are used on the portfolio website of web designer Melanie Vaniosova (',
        s1BodyAfter:
          '). This site has no registration or payment forms; details you voluntarily enter in the contact form (name, email, message) are used solely to reply to your inquiry.',
        s2Title: '2. Cookies & Yandex.Metrika',
        s2BodyBefore:
          'To understand traffic and improve the experience, this website uses Yandex.Metrika web analytics (counter #114759386, YANDEX LLC). The service automatically collects anonymized technical data: cookies, IP address, browser and device details, referral source, and anonymized on-page interactions. You can read more in the ',
        s2LinkLabel: 'Yandex Privacy Policy',
        s2BodyAfter: '.',
        s3Title: '3. External Messengers & Social Links',
        s3Body:
          'Contact buttons link to external platforms (Telegram @melanchonie and social networks). When you visit third-party services, their own terms and privacy policies apply.',
        s4Title: '4. Managing Cookies',
        s4Body:
          'You can restrict or disable cookies at any time in your browser settings or browse in incognito mode. The website will continue to work properly.',
        s5Title: '5. Contact',
        s5BodyBefore:
          'For any questions about this website or technical data processing, feel free to email: ',
      },
      contactHref: 'mailto:vmemememev@gmail.com',
      contactLabel: 'vmemememev@gmail.com',
      closeBtn: 'Close',
      acceptBtn: 'Accept & Close',
    },
  },
};
