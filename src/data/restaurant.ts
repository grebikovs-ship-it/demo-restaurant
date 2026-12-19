export const locales = ["lv", "ru", "en"] as const;

export type Locale = (typeof locales)[number];

export const categories = ["starters", "mains", "desserts", "drinks"] as const;

export type Category = (typeof categories)[number];

export type BadgeId = "chef" | "vegan" | "glutenFree" | "seasonal" | "signature";

export type FeatureIcon = "flame" | "sprout" | "wine";

export type MenuFilter = "all" | Category;

export const restaurant = {
  name: "Kastaņa & Uguns",
  address: "Elizabetes iela 45, Rīga",
  phoneDisplay: "+371 26 418 903",
  phoneHref: "tel:+37126418903",
  mapsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Elizabetes+iela+45%2C+R%C4%ABga",
  woltHref: "https://wolt.com/lv/lva/riga",
  boltHref: "https://food.bolt.eu/",
};

export const timeSlots: string[] = Array.from({ length: 20 }, (_, index) => {
  const totalMinutes = 12 * 60 + index * 30;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
});

export type Dish = {
  id: string;
  category: Category;
  price: number;
  amount: number;
  unit: "g" | "ml";
  badges: BadgeId[];
  name: Record<Locale, string>;
  description: Record<Locale, string>;
};

export const dishes: Dish[] = [
  {
    id: "sprats",
    category: "starters",
    price: 14,
    amount: 110,
    unit: "g",
    badges: ["chef"],
    name: {
      lv: "Kūpinātas brētliņas",
      ru: "Копчёная килька",
      en: "Smoked sprats",
    },
    description: {
      lv: "Uz rupjmaizes, ar mārrutku krēmu, etiķa sīpoliem un diļļu eļļu.",
      ru: "На ржаном хлебе, с хреновым кремом, луком в уксусе и укропным маслом.",
      en: "On rye, with horseradish cream, vinegar onion, and dill oil.",
    },
  },
  {
    id: "chestnut-soup",
    category: "starters",
    price: 12,
    amount: 280,
    unit: "ml",
    badges: ["seasonal"],
    name: {
      lv: "Grauzdētu kastaņu zupa",
      ru: "Суп из жареного каштана",
      en: "Roasted chestnut soup",
    },
    description: {
      lv: "Brūnais sviests, timiāns un piliens skābā krējuma.",
      ru: "Коричневое масло, тимьян и капля сметаны.",
      en: "Brown butter, thyme, and a drop of sour cream.",
    },
  },
  {
    id: "pumpkin",
    category: "starters",
    price: 13,
    amount: 170,
    unit: "g",
    badges: ["vegan", "glutenFree"],
    name: {
      lv: "Ķirbis no oglēm",
      ru: "Тыква с углей",
      en: "Pumpkin from the coals",
    },
    description: {
      lv: "Cepts ābols, lazdu rieksti un ābolu etiķis.",
      ru: "Печёное яблоко, фундук и яблочный уксус.",
      en: "Baked apple, hazelnut, and apple vinegar.",
    },
  },
  {
    id: "deer",
    category: "starters",
    price: 17,
    amount: 80,
    unit: "g",
    badges: ["glutenFree"],
    name: {
      lv: "Stirna ar brūklenēm",
      ru: "Косуля с брусникой",
      en: "Roe deer with lingonberry",
    },
    description: {
      lv: "Kadiķis, lazdu rieksti un melnā ķiploka eļļa.",
      ru: "Можжевельник, фундук и масло чёрного чеснока.",
      en: "Juniper, hazelnut, and black garlic oil.",
    },
  },
  {
    id: "ribeye",
    category: "mains",
    price: 38,
    amount: 280,
    unit: "g",
    badges: ["chef"],
    name: {
      lv: "Ribeye virs oglēm",
      ru: "Рибай над углями",
      en: "Ribeye over the coals",
    },
    description: {
      lv: "Kaulu smadzeņu sviests, apdedzināts sīpols un timiāns.",
      ru: "Масло с костным мозгом, обожжённый лук и тимьян.",
      en: "Bone-marrow butter, charred onion, and thyme.",
    },
  },
  {
    id: "trout",
    category: "mains",
    price: 26,
    amount: 340,
    unit: "g",
    badges: ["glutenFree"],
    name: {
      lv: "Forele no grila",
      ru: "Форель с гриля",
      en: "Trout from the grill",
    },
    description: {
      lv: "Diļļu eļļa, jaunie kartupeļi un citrona miziņa.",
      ru: "Укропное масло, молодой картофель и цедра лимона.",
      en: "Dill oil, new potatoes, and lemon zest.",
    },
  },
  {
    id: "lamb",
    category: "mains",
    price: 32,
    amount: 300,
    unit: "g",
    badges: ["signature"],
    name: {
      lv: "Jēra lāpstiņa",
      ru: "Лопатка ягнёнка",
      en: "Lamb shoulder",
    },
    description: {
      lv: "Lēni virs oglēm, ar miežiem, mežlokiem un kūpinātu buljonu.",
      ru: "Медленно над углями, с перловкой, черемшой и копчёным бульоном.",
      en: "Slow over the embers, with barley, wild garlic, and smoked jus.",
    },
  },
  {
    id: "celeriac",
    category: "mains",
    price: 22,
    amount: 260,
    unit: "g",
    badges: ["vegan", "glutenFree"],
    name: {
      lv: "Selerijas steiks",
      ru: "Стейк из сельдерея",
      en: "Celeriac steak",
    },
    description: {
      lv: "Sēņu mērce, grauzdēti ķiploki un pētersīļi.",
      ru: "Грибной соус, печёный чеснок и петрушка.",
      en: "Mushroom sauce, roasted garlic, and parsley.",
    },
  },
  {
    id: "panna-cotta",
    category: "desserts",
    price: 11,
    amount: 140,
    unit: "g",
    badges: ["glutenFree"],
    name: {
      lv: "Dedzinātā medus panna cotta",
      ru: "Панна-котта на жжёном мёде",
      en: "Burnt-honey panna cotta",
    },
    description: {
      lv: "Smiltsērkšķu želeja un grauzdēti griķi.",
      ru: "Облепиховое желе и обжаренная гречка.",
      en: "Sea-buckthorn jelly and toasted buckwheat.",
    },
  },
  {
    id: "chestnut-creme",
    category: "desserts",
    price: 12,
    amount: 130,
    unit: "g",
    badges: ["signature"],
    name: {
      lv: "Kastaņu krēms",
      ru: "Каштановый крем",
      en: "Chestnut crème",
    },
    description: {
      lv: "Rūgtā šokolāde, kūpināta sāls un lazdu rieksts.",
      ru: "Горький шоколад, копчёная соль и фундук.",
      en: "Dark chocolate, smoked salt, and hazelnut.",
    },
  },
  {
    id: "apple",
    category: "desserts",
    price: 10,
    amount: 160,
    unit: "g",
    badges: ["seasonal"],
    name: {
      lv: "Cepts ābols",
      ru: "Печёное яблоко",
      en: "Baked apple",
    },
    description: {
      lv: "Rudzu drumstalas, karameles sviests un kanēlis.",
      ru: "Ржаная крошка, карамельное масло и корица.",
      en: "Rye crumb, caramel butter, and cinnamon.",
    },
  },
  {
    id: "wine",
    category: "drinks",
    price: 9,
    amount: 150,
    unit: "ml",
    badges: ["seasonal"],
    name: {
      lv: "Dabīgā vīna glāze",
      ru: "Бокал натурального вина",
      en: "Glass of natural wine",
    },
    description: {
      lv: "Šīs nedēļas izvēle: sarkanvīns no Elzasas vai oranžais vīns no Kahetijas.",
      ru: "Выбор этой недели: красное из Эльзаса или оранж из Кахетии.",
      en: "This week's pour: a red from Alsace or an orange from Kakheti.",
    },
  },
  {
    id: "old-fashioned",
    category: "drinks",
    price: 13,
    amount: 90,
    unit: "ml",
    badges: ["signature"],
    name: {
      lv: "Kūpinātais ķiršu old fashioned",
      ru: "Копчёный вишнёвый олд фешен",
      en: "Smoked cherry old fashioned",
    },
    description: {
      lv: "Rudzu viskijs, ķiršu kauliņš un apelsīnu eļļa.",
      ru: "Ржаной виски, вишнёвая косточка и апельсиновое масло.",
      en: "Rye whisky, cherry stone, and orange oil.",
    },
  },
  {
    id: "birch",
    category: "drinks",
    price: 6,
    amount: 250,
    unit: "ml",
    badges: ["vegan", "glutenFree"],
    name: {
      lv: "Raudzēta bērzu sula",
      ru: "Ферментированный берёзовый сок",
      en: "Fermented birch sap",
    },
    description: {
      lv: "Rozmarīns, citrons un viegla dzirkstele.",
      ru: "Розмарин, лимон и лёгкая искра.",
      en: "Rosemary, lemon, and a light sparkle.",
    },
  },
];

type Copy = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    menu: string;
    atmosphere: string;
    contacts: string;
    book: string;
    open: string;
    close: string;
    language: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    book: string;
    viewMenu: string;
    imageAlt: string;
  };
  about: {
    kicker: string;
    title: string;
    text: string;
    imageAlt: string;
    features: { icon: FeatureIcon; title: string; text: string }[];
  };
  menu: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: Record<MenuFilter, string>;
    badges: Record<BadgeId, string>;
  };
  atmosphere: { kicker: string; quote: string; imageAlt: string };
  reviews: {
    title: string;
    score: string;
    outOf: string;
    source: string;
    scoreLabel: string;
    items: { name: string; meta: string; text: string }[];
  };
  contact: {
    kicker: string;
    title: string;
    text: string;
    addressLabel: string;
    hoursLabel: string;
    phoneLabel: string;
    route: string;
    wolt: string;
    bolt: string;
    cardTitle: string;
    hours: { days: string; time: string }[];
  };
  footer: { tagline: string; rights: string };
  mobile: { call: string; book: string };
  booking: {
    title: string;
    name: string;
    phone: string;
    date: string;
    time: string;
    guests: string;
    comment: string;
    commentPlaceholder: string;
    submit: string;
    sending: string;
    close: string;
    successTitle: string;
    successText: string;
    timePlaceholder: string;
    required: string;
    phoneInvalid: string;
    nameInvalid: string;
    sendError: string;
  };
};

export const copy = {
  lv: {
    meta: {
      title: "Kastaņa & Uguns — autora virtuve Rīgā",
      description:
        "Autora restorāns Elizabetes ielā 45, Rīgā. Virtuve uz dzīvās uguns un sezonas produkti no Latvijas saimniecībām.",
    },
    nav: {
      about: "Par mums",
      menu: "Ēdienkarte",
      atmosphere: "Atmosfēra",
      contacts: "Kontakti",
      book: "Rezervēt galdu",
      open: "Atvērt navigāciju",
      close: "Aizvērt navigāciju",
      language: "Valoda",
      skip: "Uz saturu",
    },
    hero: {
      eyebrow: "Rīgas centrs · Atklāta uguns",
      title: "Garša, kas dzimst ugunī",
      subtitle:
        "Autora virtuve Elizabetes ielā — sezonas produkti no Latvijas saimniecībām, gatavoti virs atklātas uguns.",
      book: "Rezervēt galdu",
      viewMenu: "Skatīt ēdienkarti",
      imageAlt: "Sagriezts steiks ar tumšu, kraukšķīgu garozu",
    },
    about: {
      kicker: "Koncepcija",
      title: "Kastanis, ogles un vīns no tuvējiem pagrabiem",
      text: "Kastaņa & Uguns ir vieta, kur ēdienu negatavo steigā. Gaļa, zivis un saknes gatavojas virs oglēm, mērces top no tā, ko šonedēļ atvedušas saimniecības Vidzemē un Kurzemē, bet vīna karte seko sezonai. Dabīgi vīni šeit iztur uguns smaržu — un paliek tai līdzās.",
      imageAlt: "Apdedzināta gaļa ar kartupeļiem un zaļumiem",
      features: [
        {
          icon: "flame",
          title: "Dzīvā uguns",
          text: "Katrs karstais ēdiens top virs oglēm vai atklātā pavardā — ar garozu, dūmiem un precīzu tekstūru.",
        },
        {
          icon: "sprout",
          title: "Vietējā sezona",
          text: "Sadarbojamies ar saimniecībām 80 km rādiusā. Ēdienkarte mainās līdz ar tirgu, nevis otrādi.",
        },
        {
          icon: "wine",
          title: "Vīns ugunij",
          text: "Īsa karte: dabīgi vīni un vietējie raudzējumi, kas sadzīvo ar dūmiem, taukiem un rūgteno garozu.",
        },
      ],
    },
    menu: {
      kicker: "Ēdienkarte",
      title: "Kas šonedēļ ir uz oglēm",
      subtitle: "Cenas eiro. Sastāvs mainās līdz ar sezonu.",
      filters: {
        all: "Visi",
        starters: "Uzkodas",
        mains: "Karstie",
        desserts: "Deserti",
        drinks: "Dzērieni",
      },
      badges: {
        chef: "Šefa hits",
        vegan: "Vegan",
        glutenFree: "Bez glutēna",
        seasonal: "Sezonas",
        signature: "Autora",
      },
    },
    atmosphere: {
      kicker: "Atmosfēra",
      quote: "Uguns nav efekts. Tā ir temperatūra, laiks un uzmanība.",
      imageAlt: "Vakariņu galds ar vīna glāzēm siltā gaismā",
    },
    reviews: {
      title: "Viesu balsis",
      score: "4,9",
      outOf: "/ 5",
      source: "pēc Google Reviews",
      scoreLabel: "Vērtējums 4,9 no 5 pēc Google Reviews",
      items: [
        {
          name: "Anna Bērziņa",
          meta: "Vakariņas novembrī",
          text: "Ribeye virs oglēm bija precīzs: kraukšķīga garoza, sāļš kaulu smadzeņu sviests un nekas lieks. Serviss kluss, bet uzmanīgs.",
        },
        {
          name: "Mārtiņš Kalniņš",
          meta: "Sestdienas vakars",
          text: "Beidzot vieta Rīgā, kur dūmi nav triks, bet garša. Ķirbis ar griķiem un bērzu sula pēc tam — tīrs, garšīgs vakars.",
        },
        {
          name: "Elīna Ozola",
          meta: "Dzimšanas diena",
          text: "Lūdzām galdu pie loga — un tiešām dabūjām. Kastaņu krēms ar šokolādi un glāze dabīgā vīna palika atmiņā ilgāk par pašu vakaru.",
        },
      ],
    },
    contact: {
      kicker: "Kontakti",
      title: "Atrast mūs",
      text: "Esam Rīgas centrā, Elizabetes ielā. Vakara galdus ātri izņem — uzrakstiet, ja gribat sēdēt pie loga.",
      addressLabel: "Adrese",
      hoursLabel: "Darba laiks",
      phoneLabel: "Tālrunis",
      route: "Maršruts Google Maps",
      wolt: "Wolt",
      bolt: "Bolt Food",
      cardTitle: "Ceļš un piegāde",
      hours: [
        { days: "Pirmdiena–ceturtdiena", time: "12:00–22:00" },
        { days: "Piektdiena–sestdiena", time: "12:00–23:30" },
        { days: "Svētdiena", time: "12:00–21:00" },
      ],
    },
    footer: {
      tagline: "Autora virtuve uz dzīvās uguns.",
      rights: "© 2026 Kastaņa & Uguns. Visas tiesības aizsargātas.",
    },
    mobile: {
      call: "Zvanīt",
      book: "Rezervēt",
    },
    booking: {
      title: "Rezervēt galdu",
      name: "Vārds",
      phone: "Tālrunis",
      date: "Datums",
      time: "Laiks",
      guests: "Viesu skaits",
      comment: "Komentārs",
      commentPlaceholder: "Piemēram, galds pie loga",
      submit: "Nosūtīt pieteikumu",
      sending: "Nosūta…",
      close: "Aizvērt",
      successTitle: "Pieteikums saņemts",
      successText:
        "Saglabājām jūsu vēlmes. Zvanīsim uz norādīto numuru, lai apstiprinātu galdu.",
      timePlaceholder: "Izvēlieties laiku",
      required: "Aizpildiet šo lauku.",
      phoneInvalid: "Ievadiet tālruni — vismaz 6 ciparus.",
      nameInvalid: "Ievadiet vārdu.",
      sendError: "Neizdevās nosūtīt pieteikumu. Mēģiniet vēlreiz vai piezvaniet mums.",
    },
  },
  ru: {
    meta: {
      title: "Kastaņa & Uguns — авторская кухня в Риге",
      description:
        "Авторский ресторан на улице Элизабетес, 45, в Риге. Кухня на живом огне и сезонные продукты латвийских хозяйств.",
    },
    nav: {
      about: "О нас",
      menu: "Меню",
      atmosphere: "Атмосфера",
      contacts: "Контакты",
      book: "Забронировать стол",
      open: "Открыть навигацию",
      close: "Закрыть навигацию",
      language: "Язык",
      skip: "К содержанию",
    },
    hero: {
      eyebrow: "Центр Риги · Живой огонь",
      title: "Вкус, рождённый огнём",
      subtitle:
        "Авторская кухня на улице Элизабетес — сезонные продукты латвийских хозяйств, приготовленные на открытом огне.",
      book: "Забронировать стол",
      viewMenu: "Смотреть меню",
      imageAlt: "Нарезанный стейк с тёмной корочкой",
    },
    about: {
      kicker: "Концепция",
      title: "Каштан, угли и вино из ближних погребов",
      text: "«Kastaņa & Uguns» — место, где еду не торопят. Мясо, рыба и корнеплоды доходят над углями, соусы собирают из того, что на этой неделе привезли хозяйства Видземе и Курземе, а винная карта идёт за сезоном. Натуральные вина здесь выдерживают запах огня и остаются рядом с ним.",
      imageAlt: "Обжаренное мясо с картофелем и зеленью",
      features: [
        {
          icon: "flame",
          title: "Живой огонь",
          text: "Каждое горячее готовят над углями или в открытом очаге: корочка, дым и точная текстура.",
        },
        {
          icon: "sprout",
          title: "Местный сезон",
          text: "Работаем с хозяйствами в радиусе 80 км. Меню меняется вместе с рынком, а не наоборот.",
        },
        {
          icon: "wine",
          title: "Вино к огню",
          text: "Короткая карта: натуральные вина и местные сброженные напитки, которые дружат с дымом, жиром и горьковатой корочкой.",
        },
      ],
    },
    menu: {
      kicker: "Меню",
      title: "Что на этой неделе на углях",
      subtitle: "Цены в евро. Состав меняется вместе с сезоном.",
      filters: {
        all: "Все",
        starters: "Закуски",
        mains: "Горячее",
        desserts: "Десерты",
        drinks: "Напитки",
      },
      badges: {
        chef: "Хит шефа",
        vegan: "Vegan",
        glutenFree: "Без глютена",
        seasonal: "Сезонное",
        signature: "Авторское",
      },
    },
    atmosphere: {
      kicker: "Атмосфера",
      quote: "Огонь — не эффект. Это температура, время и внимание.",
      imageAlt: "Ужин с бокалами вина в тёплом свете",
    },
    reviews: {
      title: "Голоса гостей",
      score: "4,9",
      outOf: "/ 5",
      source: "на основе Google Reviews",
      scoreLabel: "Оценка 4,9 из 5 на основе Google Reviews",
      items: [
        {
          name: "Анна Берзиня",
          meta: "Ужин в ноябре",
          text: "Рибай над углями был точным: корочка, солёное масло с костным мозгом и ничего лишнего. Сервис тихий и внимательный.",
        },
        {
          name: "Мартиньш Калныньш",
          meta: "Субботний вечер",
          text: "Наконец место в Риге, где дым — это вкус, а не трюк. Тыква с гречкой и берёзовый сок после — чистый, вкусный вечер.",
        },
        {
          name: "Элина Озола",
          meta: "День рождения",
          text: "Попросили стол у окна — и правда посадили. Каштановый крем с шоколадом и бокал натурального вина запомнились дольше самого вечера.",
        },
      ],
    },
    contact: {
      kicker: "Контакты",
      title: "Как нас найти",
      text: "Мы в центре Риги, на улице Элизабетес. Вечерние столы разбирают быстро — напишите, если хотите сесть у окна.",
      addressLabel: "Адрес",
      hoursLabel: "Часы работы",
      phoneLabel: "Телефон",
      route: "Маршрут в Google Maps",
      wolt: "Wolt",
      bolt: "Bolt Food",
      cardTitle: "Маршрут и доставка",
      hours: [
        { days: "Понедельник–четверг", time: "12:00–22:00" },
        { days: "Пятница–суббота", time: "12:00–23:30" },
        { days: "Воскресенье", time: "12:00–21:00" },
      ],
    },
    footer: {
      tagline: "Авторская кухня на живом огне.",
      rights: "© 2026 Kastaņa & Uguns. Все права защищены.",
    },
    mobile: {
      call: "Позвонить",
      book: "Бронь стола",
    },
    booking: {
      title: "Забронировать стол",
      name: "Имя",
      phone: "Телефон",
      date: "Дата",
      time: "Время",
      guests: "Количество гостей",
      comment: "Комментарий",
      commentPlaceholder: "Например, стол у окна",
      submit: "Отправить заявку",
      sending: "Отправляем…",
      close: "Закрыть",
      successTitle: "Заявка принята",
      successText:
        "Мы сохранили ваши пожелания. Позвоним на указанный номер, чтобы подтвердить стол.",
      timePlaceholder: "Выберите время",
      required: "Заполните это поле.",
      phoneInvalid: "Введите телефон — не меньше 6 цифр.",
      nameInvalid: "Введите имя.",
      sendError: "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.",
    },
  },
  en: {
    meta: {
      title: "Kastaņa & Uguns — a chef's kitchen in Riga",
      description:
        "A chef's restaurant at Elizabetes iela 45, Riga. Live-fire cooking and seasonal produce from Latvian farms.",
    },
    nav: {
      about: "About",
      menu: "Menu",
      atmosphere: "Atmosphere",
      contacts: "Contact",
      book: "Book a table",
      open: "Open navigation",
      close: "Close navigation",
      language: "Language",
      skip: "Skip to content",
    },
    hero: {
      eyebrow: "Central Riga · Live fire",
      title: "Flavour, born of fire",
      subtitle:
        "A chef's kitchen on Elizabetes iela — seasonal produce from Latvian farms, cooked over an open flame.",
      book: "Book a table",
      viewMenu: "View the menu",
      imageAlt: "Sliced steak with a dark, crackled crust",
    },
    about: {
      kicker: "The idea",
      title: "Chestnuts, coals, and wine from nearby cellars",
      text: "Kastaņa & Uguns does not rush a plate. Meat, fish, and roots finish over the coals. Sauces are built from what Vidzeme and Kurzeme farms brought in this week, and the wine list follows the season. Natural wines here stand up to the smell of fire and stay beside it.",
      imageAlt: "Charred meat with potatoes and greens",
      features: [
        {
          icon: "flame",
          title: "Live fire",
          text: "Every hot dish is finished over coals or an open hearth — crust, smoke, and an exact texture.",
        },
        {
          icon: "sprout",
          title: "A local season",
          text: "We work with farms within 80 kilometres. The menu changes with the market, not the other way around.",
        },
        {
          icon: "wine",
          title: "Wine for the fire",
          text: "A short list: natural wines and local ferments that can live with smoke, fat, and a bitter crust.",
        },
      ],
    },
    menu: {
      kicker: "Menu",
      title: "On the coals this week",
      subtitle: "Prices in euros. The plate moves with the season.",
      filters: {
        all: "All",
        starters: "Starters",
        mains: "Mains",
        desserts: "Desserts",
        drinks: "Drinks",
      },
      badges: {
        chef: "Chef's pick",
        vegan: "Vegan",
        glutenFree: "Gluten-free",
        seasonal: "Seasonal",
        signature: "House signature",
      },
    },
    atmosphere: {
      kicker: "The room",
      quote: "Fire is not an effect. It is temperature, time, and attention.",
      imageAlt: "A dinner table with wine glasses in warm light",
    },
    reviews: {
      title: "Guest voices",
      score: "4.9",
      outOf: "/ 5",
      source: "based on Google Reviews",
      scoreLabel: "Rated 4.9 out of 5 based on Google Reviews",
      items: [
        {
          name: "Anna Bērziņa",
          meta: "Dinner in November",
          text: "The ribeye over the coals was exact: a real crust, salty bone-marrow butter, and nothing extra. Service was quiet and attentive.",
        },
        {
          name: "Mārtiņš Kalniņš",
          meta: "Saturday evening",
          text: "Finally a place in Riga where smoke is flavour, not a trick. Charred pumpkin with buckwheat, then birch sap — a clean, delicious evening.",
        },
        {
          name: "Elīna Ozola",
          meta: "A birthday",
          text: "We asked for a table by the window and actually got one. The chestnut crème and a glass of natural wine stayed with us longer than the night itself.",
        },
      ],
    },
    contact: {
      kicker: "Visit",
      title: "Find us",
      text: "We are in central Riga, on Elizabetes iela. Evening tables go quickly — tell us if you want to sit by the window.",
      addressLabel: "Address",
      hoursLabel: "Hours",
      phoneLabel: "Phone",
      route: "Route in Google Maps",
      wolt: "Wolt",
      bolt: "Bolt Food",
      cardTitle: "Directions and delivery",
      hours: [
        { days: "Monday–Thursday", time: "12:00–22:00" },
        { days: "Friday–Saturday", time: "12:00–23:30" },
        { days: "Sunday", time: "12:00–21:00" },
      ],
    },
    footer: {
      tagline: "A chef's kitchen over live fire.",
      rights: "© 2026 Kastaņa & Uguns. All rights reserved.",
    },
    mobile: {
      call: "Call",
      book: "Book a table",
    },
    booking: {
      title: "Book a table",
      name: "Name",
      phone: "Phone",
      date: "Date",
      time: "Time",
      guests: "Number of guests",
      comment: "Note",
      commentPlaceholder: "For example, a table by the window",
      submit: "Send request",
      sending: "Sending…",
      close: "Close",
      successTitle: "Request received",
      successText:
        "We have your note. We will call this number to confirm the table.",
      timePlaceholder: "Choose a time",
      required: "Fill in this field.",
      phoneInvalid: "Enter a phone number with at least 6 digits.",
      nameInvalid: "Enter your name.",
      sendError: "The request could not be sent. Try again or call us.",
    },
  },
} satisfies Record<Locale, Copy>;

export type RestaurantCopy = (typeof copy)[Locale];

export function formatPrice(price: number) {
  return `${price} €`;
}

export function formatPortion(dish: Dish, locale: Locale) {
  const unit =
    dish.unit === "ml"
      ? locale === "ru"
        ? "мл"
        : "ml"
      : locale === "ru"
        ? "г"
        : "g";
  return `${dish.amount} ${unit}`;
}

export function formatBookingDate(value: string, locale: Locale) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return value;
  const tag = locale === "lv" ? "lv-LV" : locale === "ru" ? "ru-RU" : "en-GB";
  return new Intl.DateTimeFormat(tag, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
