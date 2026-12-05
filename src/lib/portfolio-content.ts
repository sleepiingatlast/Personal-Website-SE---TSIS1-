export type Language = "kk" | "ru" | "en";
export const languages: Language[] = ["kk", "ru", "en"];
export const socialLinks = {
  github: "https://github.com/sleepiingatlast",
  email: "mailto:s_kelgenbayeva@kbtu.kz",
};
export const sectionIds = [
  "home",
  "education",
  "experience",
  "projects",
  "activities",
  "contact",
] as const;

export type ProjectCategory = "informationSystems" | "softwareEngineering" | "webDevelopment";
export type ProjectFilter = "all" | ProjectCategory;

type Content = {
  name: string;
  tagline: string;
  location: string;
  nav: string[];
  navigationLabel: string;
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
  schoolStatus: string;
  experience: string;
  experienceItems: {
    title: string;
    organization: string;
    organizationDetail: string;
    period: string;
    description: string;
  }[];
  projects: string;
  projectsIntro: string;
  subjectsLabel: string;
  subjects: string[];
  selectedLabel: string;
  filterLabel: string;
  projectFilters: Record<ProjectFilter, string>;
  projectItems: {
    title: string;
    description: string;
    category: ProjectCategory;
    link?: string;
  }[];
  viewProject: string;
  activities: string;
  activitiesIntro: string;
  hobbies: string[];
  favoriteBooksLabel: string;
  favoriteBooks: { author: string; title: string }[];
  futureLabel: string;
  future: string;
  contact: string;
  contactIntro: string;
  emailLabel: string;
  privacyLabel: string;
  privacy: string;
  backTop: string;
  portraitAlt: string;
  languageLabel: string;
};

export const content: Record<Language, Content> = {
  en: {
    name: "Kelgenbayeva Sandugash",
    tagline: "3rd-year student at KBTU",
    location: "Almaty, Kazakhstan",
    nav: [
      "Introduction",
      "Education",
      "Experience",
      "Subjects & projects",
      "Interests & plans",
      "Contact",
    ],
    navigationLabel: "Portfolio sections",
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
    current: "Current · 3rd-year undergraduate",
    school: "Lyceum 90",
    schoolLevel: "Secondary education, completed before university",
    schoolStatus: "Completed · High school",
    experience: "Learning through responsibility.",
    experienceItems: [
      {
        title: "Curator & Department Coordinator",
        organization: "Tomiris History",
        organizationDetail: "UNT History of Kazakhstan preparation courses",
        period: "November 2024 — Present",
        description:
          "Working as a curator for History of Kazakhstan UNT preparation courses and serving as a coordinator leading my own department.",
      },
      {
        title: "English Teacher",
        organization: "Keenfort",
        organizationDetail: "IELTS preparation school",
        period: "November 2026 — Present",
        description: "Teaching English at an IELTS preparation school.",
      },
    ],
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
    filterLabel: "Filter projects by subject",
    projectFilters: {
      all: "All projects",
      informationSystems: "Basics of Information Systems",
      softwareEngineering: "Software Engineering",
      webDevelopment: "Web Development & Systems Analysis",
    },
    projectItems: [
      {
        title: "Web application & systems analysis",
        description:
          "An academic web application project combining practical development with the analysis of system requirements and processes.",
        category: "webDevelopment",
      },
      {
        title: "Mini Taxi Almaty",
        description:
          "An academic project exploring a city taxi service, its information structure, and core passenger and driver journeys.",
        category: "informationSystems",
        link: "https://github.com/sabinaibragimova23/mini-taxi-almaty/commits/main/",
      },
      {
        title: "University Campus System",
        description:
          "A campus system that tracks seat and space availability and allows students to book rooms for study and work.",
        category: "softwareEngineering",
        link: "https://bolt.new/p/71828991",
      },
    ],
    viewProject: "View project",
    activities: "Beyond the coursework.",
    activitiesIntro: "A few things that keep me curious, creative, and connected.",
    hobbies: ["Photography", "Board games", "Reading"],
    favoriteBooksLabel: "Favorite books",
    favoriteBooks: [
      { author: "Chingiz Aitmatov", title: "The Day Lasts More Than a Hundred Years" },
      { author: "Alexander Bek", title: "Volokolamsk Highway" },
      { author: "Jane Austen", title: "Pride and Prejudice" },
    ],
    futureLabel: "LOOKING AHEAD",
    future:
      "I want to grow as a Data Analyst and build useful digital products — turning information into insights, and ideas into something people can use.",
    contact: "Good things start with a hello.",
    contactIntro: "Have an idea, a question, or a shared interest? I’d be happy to hear from you.",
    emailLabel: "Email me on Outlook",
    privacyLabel: "A NOTE ON PRIVACY",
    privacy:
      "This portfolio shares public academic and project information only. No private identifiers, phone numbers, home addresses or academic grades are stored or published.",
    backTop: "Back to top",
    portraitAlt: "Portrait of Kelgenbayeva Sandugash",
    languageLabel: "Select language",
  },
  ru: {
    name: "Келгенбаева Сандугаш",
    tagline: "Студентка 3-го курса КБТУ",
    location: "Алматы, Казахстан",
    nav: [
      "Обо мне",
      "Образование",
      "Опыт",
      "Предметы и проекты",
      "Интересы и планы",
      "Контакты",
    ],
    navigationLabel: "Разделы портфолио",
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
    current: "Сейчас · 3-й курс, бакалавриат",
    school: "Лицей № 90",
    schoolLevel: "Среднее образование, завершено до поступления в университет",
    schoolStatus: "Завершено · Средняя школа",
    experience: "Опыт, который учит ответственности.",
    experienceItems: [
      {
        title: "Куратор и координатор отдела",
        organization: "Tomiris History",
        organizationDetail: "Курсы подготовки к ЕНТ по истории Казахстана",
        period: "Ноябрь 2024 — настоящее время",
        description:
          "Курирую курсы подготовки к ЕНТ по истории Казахстана и координирую работу собственного отдела.",
      },
      {
        title: "Преподаватель английского языка",
        organization: "Keenfort",
        organizationDetail GST: "Школа подготовки к IELTS",
        period: "Ноябрь 2026 — настоящее время",
        description: "Преподаю английский язык в школе подготовки к IELTS.",
      },
    ],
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
    filterLabel: "Фильтр проектов по предметам",
    projectFilters: {
      all: "Все проекты",
      informationSystems: "Основы информационных систем",
      softwareEngineering: "Программная инженерия",
      webDevelopment: "Веб-разработка и системный анализ",
    },
    projectItems: [
      {
        title: "Веб-приложение и системный анализ",
        description:
          "Учебный проект веб-приложения, объединяющий практическую разработку с анализом требований и процессов системы.",
        category: "webDevelopment",
      },
      {
        title: "Mini Taxi Almaty",
        description:
          "Учебный проект о городском сервисе такси, его информационной структуре и основных сценариях пассажиров и водителей.",
        category: "informationSystems",
        link: "https://github.com/sabinaibragimova23/mini-taxi-almaty/commits/main/",
      },
      {
        title: "Система университетского кампуса",
        description:
          "Система кампуса отслеживает доступность мест и пространств и позволяет студентам бронировать комнаты для учёбы и работы.",
        category: "softwareEngineering",
        link: "https://bolt.new/p/71828991",
      },
    ],
    viewProject: "Открыть проект",
    activities: "За пределами учёбы.",
    activitiesIntro: "То, что помогает мне сохранять любознательность, творчество и общение.",
    hobbies: ["Фотография", "Настольные игры", "Чтение"],
    favoriteBooksLabel: "Любимые книги",
    favoriteBooks: [
      { author: "Чингиз Айтматов", title: "И дольше века длится день" },
      { author: "Александр Бек", title: "Волоколамское шоссе" },
      { author: "Джейн Остин", title: "Гордость и предубеждение" },
    ],
    futureLabel: "ПЛАНЫ НА БУДУЩЕЕ",
    future:
      "Я хочу развиваться как аналитик данных и создавать полезные цифровые продукты — превращать информацию в выводы, а идеи в то, чем люди смогут пользоваться.",
    contact: "Всё начинается с приветствия.",
    contactIntro: "Есть идея, вопрос или общий интерес? Буду рада вашему сообщению.",
    emailLabel: "Написать мне в Outlook",
    privacyLabel: "О КОНФИДЕНЦИАЛЬНОСТИ",
    privacy:
      "В этом портфолио представлена только общедоступная информация об учёбе и проектах. Личные идентификаторы, номера телефонов, домашние адреса и оценки не хранятся и не публикуются.",
    backTop: "Наверх",
    portraitAlt: "Портрет Келгенбаевой Сандугаш",
    languageLabel: "Выбрать язык",
  },
  kk: {
    name: "Келгенбаева Сандуғаш",
    tagline: "ҚБТУ-дың 3-курс студенті",
    location: "Алматы, Қазақстан",
    nav: [
      "Мен туралы",
      "Білім",
      "Тәжірибе",
      "Пәндер мен жобалар",
      "Қызығушылықтар мен жоспарлар",
      "Байланыс",
    ],
    navigationLabel: "Портфолио бөлімдері",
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
    current十六: "Қазіргі · 3-курс, бакалавриат",
    school: "№ 90 лицей",
    schoolLevel: "Университетке дейін аяқталған орта білім",
    schoolStatus: "Аяқталған · Орта мектеп",
    experience: "Жауапкершілікке үйрететін тәжірибе.",
    experienceItems: [
      {
        title: "Куратор және бөлім координаторы",
        organization: "Tomiris History",
        organizationDetail: "Қазақстан тарихы бойынша ҰБТ-ға дайындау курстары",
        period: "2024 жылғы қараша — қазіргі уақыт",
        description:
          "Қазақстан тарихы бойынша ҰБТ-ға дайындау курстарының кураторы болып жұмыс істеймін және өз бөліміме жетекшілік етіп, оны үйлестіремін.",
      },
      {
        title: "Ағылшын тілі мұғалімі",
        organization: "Keenfort",
        organizationDetail: "IELTS-ке дайындау мектебі",
        period: "2026 жылғы қараша — қазіргі уақыт",
        description: "IELTS-ке дайындау мектебінде ағылшын тілінен сабақ беремін.",
      },
    ],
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
    filterLabel: "Жобаларды пәндер бойынша сүзгілеу",
    projectFilters: {
      all: "Барлық жобалар",
      informationSystems: "Ақпараттық жүйелер негіздері",
      softwareEngineering: "Бағдарламалық инженерия",
      webDevelopment: "Веб-әзірлеу және жүйелік талдау",
ationally: "Веб-әзірлеу және жүйелік талдау",
    },
    projectItems: [
      {
        title: "Веб-қосымша және жүйелік талдау",
        description:
          "Практикалық әзірлеуді жүйе талаптары мен үдерістерін талдаумен ұштастырған веб-қосымшаның оқу жобасы.",
        category: "webDevelopment",
      },
      {
        title: "Mini Taxi Almaty",
        description:
          "Қалалық такси қызметін, оның ақпараттық құрылымын және жолаушылар мен жүргізушілердің негізгі әрекеттерін зерттейтін оқу жобасы.",
        category: "informationSystems",
        link: "https://github.com/sabinaibragimova23/mini-taxi-almaty/commits/main/",
      },
      {
        title: "Университет кампусының жүйесі",
        description:
          "Кампус жүйесі орындар мен кеңістіктердің бос екенін қадағалайды және студенттерге оқу мен жұмыс үшін бөлмелерді брондауға мүмкіндік береді.",
        category: "softwareEngineering",
        link: "https://bolt.new/p/71828991",
      },
    ],
    viewProject: "Жобаны ашу",
    activities: "Оқудан тыс өмір.",
    activitiesIntro:
      "Ізденуге, шығармашылыққа және адамдармен араласуға шабыт беретін қызығушылықтарым.",
    hobbies: ["Фотосурет түсіру", "Үстел ойындары", "Кітап оқу"],
    favoriteBooksLabel: "Сүйікті кітаптар",
    favoriteBooks: [
      { author: "Шыңғыс Айтматов", title: "Ғасырдан да ұзақ күн" },
      { author: "Александр Бек", title: "Арпалыс" },
      { author: "Джейн Остин", title: "Мақтаныш пен теріс пікір" },
    ],
    futureLabel: "БОЛАШАҚ ЖОСПАРЛАР",
    future:
      "Деректер талдаушысы ретінде дамып, пайдалы цифрлық өнімдер жасағым келеді — ақпараттан маңызды қорытындылар шығарып, идеяларды адамдар қолдана алатын өнімдерге айналдыру.",
    contact: "Жақсы бастама — сәлемдесу.",
    contactIntro:
      "Идеяңыз, сұрағыңыз немесе ортақ қызығушылығыңыз бар ма? Хабарыңызды қуана күтемін.",
    emailLabel: "Outlook арқылы жазу",
    privacyLabel: "ҚҰПИЯЛЫЛЫҚ ТУРАЛЫ",
    privacy:
      "Бұл портфолиода тек оқу мен жобалар туралы жалпыға қолжетімді ақпарат берілген. Жеке сәйкестендіргіштер, телефон нөмірлері恢复的、 үй мекенжайлары немесе оқу бағалары сақталмайды және жарияланбайды.",
    backTop: "Жоғарыға",
    portraitAlt: "Келгенбаева Сандуғаштың портреті",
    languageLabel: "Тілді таңдау",
  },
};
