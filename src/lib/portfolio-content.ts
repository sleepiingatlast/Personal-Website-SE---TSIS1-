export type Language = "kk" | "ru" | "en";
export const languages: Language[] = ["kk", "ru", "en"];
export const socialLinks = {
  github: "https://github.com/sleepiingatlast",
  email: "mailto:s_kelgenbayeva@kbtu.kz",
};
export const sectionIds = ["home", "education", "projects", "activities", "contact"] as const;

type Content = {
  name: string;
  tagline: string;
  location: string;
  nav: string[];
  greeting: string;
  headline: string;
  intro: string;
  introEnd: string;
  contactCta: string;
  projectsCta: string;
  education: string;
  university: string;
  degree: string;
  current: string;
  school: string;
  schoolLevel: string;
  projects: string;
  projectsIntro: string;
  subjectsLabel: string;
  subjects: string[];
  selectedLabel: string;
  projectItems: { title: string; description: string; category: string }[];
  activities: string;
  activitiesIntro: string;
  hobbies: string[];
  futureLabel: string;
  future: string;
  contact: string;
  contactIntro: string;
  emailLabel: string;
  privacyLabel: string;
  privacy: string;
  footer: string;
  backTop: string;
  portraitAlt: string;
  languageLabel: string;
};

export const content: Record<Language, Content> = {
  en: {
    name: "Kelgenbayeva Sandugash",
    tagline: "3rd-year student at KBTU",
    location: "Almaty, Kazakhstan",
    nav: ["Introduction", "Education", "Subjects & projects", "Interests & plans", "Contact"],
    greeting: "HELLO, I’M SANDUGASH",
    headline: "Curious by nature.\nDriven by possibility.",
    intro:
      "I’m a third-year Information Systems student at the Kazakh-British Technical University. I’m interested in the space where data, technology, and everyday life meet.",
    introEnd: "Learning to understand systems. Building things that matter.",
    contactCta: "Let’s connect",
    projectsCta: "Explore my work",
    education: "A foundation for what’s next.",
    university: "Kazakh-British Technical University",
    degree: "Information Systems",
    current: "3rd year · Undergraduate",
    school: "Lyceum 90",
    schoolLevel: "Secondary education",
    projects: "Learning, put into practice.",
    projectsIntro:
      "From the fundamentals of programming to thinking about how real-world systems work.",
    subjectsLabel: "COMPLETED SUBJECTS",
    subjects: [
      "Web Development",
      "Software Engineering",
      "Data Structures & Algorithms",
      "Databases",
      "Object-Oriented Programming",
    ],
    selectedLabel: "SELECTED ACADEMIC PROJECTS",
    projectItems: [
      {
        title: "Web application & systems analysis",
        description:
          "Connecting web development with the analysis of system requirements and processes.",
        category: "WEB DEVELOPMENT · SYSTEMS ANALYSIS",
      },
      {
        title: "Mini Taxi Service Almaty",
        description:
          "An academic project exploring a city taxi service and its core user journeys.",
        category: "SOFTWARE ENGINEERING",
      },
      {
        title: "University Campus system",
        description:
          "Thinking through the information and processes that connect a university campus.",
        category: "INFORMATION SYSTEMS",
      },
    ],
    activities: "Beyond the coursework.",
    activitiesIntro: "A few things that keep me curious, creative, and connected.",
    hobbies: ["Photography", "Board games", "Reading"],
    futureLabel: "LOOKING AHEAD",
    future:
      "I want to grow as a Data Analyst and build useful digital products — turning information into insights, and ideas into something people can use.",
    contact: "Good things start with a hello.",
    contactIntro: "Have an idea, a question, or a shared interest? I’d be happy to hear from you.",
    emailLabel: "Email me on Outlook",
    privacyLabel: "A NOTE ON PRIVACY",
    privacy:
      "This portfolio shares public academic and project information only. No private identifiers, phone numbers, home addresses or academic grades are stored or published.",
    footer: "Made with care, in Almaty.",
    backTop: "Back to top",
    portraitAlt: "Portrait of Kelgenbayeva Sandugash",
    languageLabel: "Select language",
  },
  ru: {
    name: "Келгенбаева Сандугаш",
    tagline: "Студентка 3-го курса КБТУ",
    location: "Алматы, Казахстан",
    nav: ["Обо мне", "Образование", "Предметы и проекты", "Интересы и планы", "Контакты"],
    greeting: "ПРИВЕТ, Я САНДУГАШ",
    headline: "Любопытство вдохновляет.\nВозможности движут вперёд.",
    intro:
      "Я студентка третьего курса специальности «Информационные системы» Казахстанско-Британского технического университета. Мне интересно, как данные и технологии связаны с повседневной жизнью.",
    introEnd: "Учусь понимать системы. Создаю то, что имеет значение.",
    contactCta: "Связаться со мной",
    projectsCta: "Посмотреть проекты",
    education: "Основа для будущего.",
    university: "Казахстанско-Британский технический университет",
    degree: "Информационные системы",
    current: "3-й курс · Бакалавриат",
    school: "Лицей № 90",
    schoolLevel: "Среднее образование",
    projects: "От знаний — к практике.",
    projectsIntro:
      "От основ программирования до понимания того, как работают системы в реальном мире.",
    subjectsLabel: "ИЗУЧЕННЫЕ ПРЕДМЕТЫ",
    subjects: [
      "Веб-разработка",
      "Программная инженерия",
      "Структуры данных и алгоритмы",
      "Базы данных",
      "Объектно-ориентированное программирование",
    ],
    selectedLabel: "ИЗБРАННЫЕ УЧЕБНЫЕ ПРОЕКТЫ",
    projectItems: [
      {
        title: "Веб-приложение и системный анализ",
        description: "Объединение веб-разработки с анализом требований и процессов системы.",
        category: "ВЕБ-РАЗРАБОТКА · СИСТЕМНЫЙ АНАЛИЗ",
      },
      {
        title: "Мини-сервис такси Алматы",
        description: "Учебный проект о городском сервисе такси и основных сценариях пользователей.",
        category: "ПРОГРАММНАЯ ИНЖЕНЕРИЯ",
      },
      {
        title: "Система университетского кампуса",
        description: "Исследование информации и процессов, связывающих университетский кампус.",
        category: "ИНФОРМАЦИОННЫЕ СИСТЕМЫ",
      },
    ],
    activities: "За пределами учёбы.",
    activitiesIntro: "То, что помогает мне сохранять любознательность, творчество и общение.",
    hobbies: ["Фотография", "Настольные игры", "Чтение"],
    futureLabel: "ПЛАНЫ НА БУДУЩЕЕ",
    future:
      "Я хочу развиваться как аналитик данных и создавать полезные цифровые продукты — превращать информацию в выводы, а идеи в то, чем люди смогут пользоваться.",
    contact: "Всё начинается с приветствия.",
    contactIntro: "Есть идея, вопрос или общий интерес? Буду рада вашему сообщению.",
    emailLabel: "Написать мне в Outlook",
    privacyLabel: "О КОНФИДЕНЦИАЛЬНОСТИ",
    privacy:
      "В этом портфолио представлена только общедоступная информация об учёбе и проектах. Личные идентификаторы, номера телефонов, домашние адреса и оценки не хранятся и не публикуются.",
    footer: "Создано с заботой в Алматы.",
    backTop: "Наверх",
    portraitAlt: "Портрет Келгенбаевой Сандугаш",
    languageLabel: "Выбрать язык",
  },
  kk: {
    name: "Келгенбаева Сандуғаш",
    tagline: "ҚБТУ-дың 3-курс студенті",
    location: "Алматы, Қазақстан",
    nav: ["Мен туралы", "Білім", "Пәндер мен жобалар", "Қызығушылықтар мен жоспарлар", "Байланыс"],
    greeting: "СӘЛЕМ, МЕН САНДУҒАШПЫН",
    headline: "Ізденіс шабыттандырады.\nМүмкіндіктер алға жетелейді.",
    intro:
      "Мен Қазақстан-Британ техникалық университетінің «Ақпараттық жүйелер» мамандығының үшінші курс студентімін. Деректердің, технологиялардың және күнделікті өмірдің өзара байланысы мені қызықтырады.",
    introEnd: "Жүйелерді түсінуді үйреніп жүрмін. Маңызды дүниелерді жасаймын.",
    contactCta: "Хабарласу",
    projectsCta: "Жобаларды көру",
    education: "Болашаққа берік негіз.",
    university: "Қазақстан-Британ техникалық университеті",
    degree: "Ақпараттық жүйелер",
    current: "3-курс · Бакалавриат",
    school: "№ 90 лицей",
    schoolLevel: "Орта білім",
    projects: "Білімді тәжірибеге айналдыру.",
    projectsIntro:
      "Бағдарламалау негіздерінен бастап, нақты өмірдегі жүйелердің жұмысын түсінуге дейін.",
    subjectsLabel: "ОҚЫП БІТІРГЕН ПӘНДЕР",
    subjects: [
      "Веб-әзірлеу",
      "Бағдарламалық инженерия",
      "Деректер құрылымдары мен алгоритмдер",
      "Дерекқорлар",
      "Объектіге бағытталған бағдарламалау",
    ],
    selectedLabel: "ТАҢДАУЛЫ ОҚУ ЖОБАЛАРЫ",
    projectItems: [
      {
        title: "Веб-қосымша және жүйелік талдау",
        description: "Веб-әзірлеуді жүйе талаптары мен үдерістерін талдаумен байланыстыру.",
        category: "ВЕБ-ӘЗІРЛЕУ · ЖҮЙЕЛІК ТАЛДАУ",
      },
      {
        title: "Алматы шағын такси қызметі",
        description:
          "Қалалық такси қызметі мен пайдаланушылардың негізгі әрекеттерін зерттейтін оқу жобасы.",
        category: "БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ",
      },
      {
        title: "Университет кампусының жүйесі",
        description: "Университет кампусын байланыстыратын ақпарат пен үдерістерді зерттеу.",
        category: "АҚПАРАТТЫҚ ЖҮЙЕЛЕР",
      },
    ],
    activities: "Оқудан тыс өмір.",
    activitiesIntro:
      "Ізденуге, шығармашылыққа және адамдармен араласуға шабыт беретін қызығушылықтарым.",
    hobbies: ["Фотосурет түсіру", "Үстел ойындары", "Кітап оқу"],
    futureLabel: "БОЛАШАҚ ЖОСПАРЛАР",
    future:
      "Деректер талдаушысы ретінде дамып, пайдалы цифрлық өнімдер жасағым келеді — ақпараттан маңызды қорытындылар шығарып, идеяларды адамдар қолдана алатын өнімдерге айналдыру.",
    contact: "Жақсы бастама — сәлемдесу.",
    contactIntro:
      "Идеяңыз, сұрағыңыз немесе ортақ қызығушылығыңыз бар ма? Хабарыңызды қуана күтемін.",
    emailLabel: "Outlook арқылы жазу",
    privacyLabel: "ҚҰПИЯЛЫЛЫҚ ТУРАЛЫ",
    privacy:
      "Бұл портфолиода тек оқу мен жобалар туралы жалпыға қолжетімді ақпарат берілген. Жеке сәйкестендіргіштер, телефон нөмірлері, үй мекенжайлары немесе оқу бағалары сақталмайды және жарияланбайды.",
    footer: "Алматыда ықыласпен жасалған.",
    backTop: "Жоғарыға",
    portraitAlt: "Келгенбаева Сандуғаштың портреті",
    languageLabel: "Тілді таңдау",
  },
};
