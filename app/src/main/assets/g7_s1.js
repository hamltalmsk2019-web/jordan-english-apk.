window.CURRICULUM = window.CURRICULUM || {};

window.CURRICULUM.g7_s1 = [
  {
    id: "g7_s1_welcome",
    title: "Welcome: Let's get started! (ص 4–7)",
    vocab: [
      {
        en: "hobby",
        ar: "هواية",
        ph: "/ˈhɒbi/",
        ex: "What is your favourite hobby?",
      },
      {
        en: "athletic",
        ar: "رياضي / نشيط",
        ph: "/æθˈletɪk/",
        ex: "Alex is very athletic because he loves outdoor sports.",
      },
      {
        en: "outdoor activities",
        ar: "أنشطة خارجية",
        ph: "/ˌaʊtdɔː ækˈtɪvətiz/",
        ex: "I enjoy outdoor activities at the weekend.",
      },
      {
        en: "protect nature",
        ar: "يحمي الطبيعة",
        ph: "/prəˈtekt ˈneɪtʃə/",
        ex: "We want to protect nature and the Earth.",
      },
      {
        en: "fashion",
        ar: "موضة / أزياء",
        ph: "/ˈfæʃən/",
        ex: "She likes fashion and making things.",
      },
    ],
    reading: [
      {
        en: "Where do you come from? I come from Jordan.",
        ar: "من أين أنت؟ أنا من الأردن.",
      },
      {
        en: "When were you born? I was born on 4th March.",
        ar: "متى وُلدت؟ وُلدت في الرابع من آذار.",
      },
      {
        en: "I love football because it's fun to be part of a team.",
        ar: "أحب كرة القدم لأنه من الممتع أن تكون جزءاً من فريق.",
      },
    ],
    grammar: {
      title: "مراجعة أدوات الاستفهام ووصف الأشخاص",
      intro:
        "نراجع أدوات الاستفهام الأساسية لتعريف أنفسنا وطرح الأسئلة عن الهوايات.",
      rules: [
        {
          heading: "أدوات الاستفهام:",
          desc: "<code>Where</code> (أين)، <code>When</code> (متى)، <code>How old</code> (كم العمر)، <code>Why</code> (لماذا)، <code>What</code> (ماذا).",
          example:
            "<b>Where</b> do you come from? / <b>Why</b> do you like football?",
        },
      ],
    },
    builder: [
      {
        ar: "من أين أنت؟",
        en: "Where do you come from?",
        words: ["Where", "do", "you", "come", "from?"],
      },
      {
        ar: "متى وُلدت؟",
        en: "When were you born?",
        words: ["When", "were", "you", "born?"],
      },
    ],
    workbook: [
      {
        lesson: "Lesson 1 – Question Words",
        task: "اختر أداة الاستفهام المناسبة (Where / When / Why):",
        prompt: "1. ________ were you born?   2. ________ do you come from?",
        answer: "1. When (للزمان) | 2. Where (للمكان)",
      },
    ],
    pages: [
      {
        num: "4",
        title: "Welcome – Let's get started!",
        explanation: "تقديم الشخصيات ومراجعة أدوات الاستفهام والهوايات.",
        content:
          "Hobbies and interests. Describing people. Introducing the characters.",
        qa: [{ q: "ما معنى كلمة Athletic؟", a: "رياضي / نشيط." }],
      },
      {
        num: "5",
        title: "Lesson 1 – About Me",
        explanation: "قراءة الأسئلة والأجوبة للتعارف.",
        content:
          "Where do you come from? I come from Jordan. When were you born? I was born on 4th March.",
        qa: [{ q: "________ were you born? (Where / When)", a: "When" }],
      },
      {
        num: "6",
        title: "Grammar – Revising Questions",
        explanation: "مراجعة أدوات الاستفهام ووصف الناس.",
        content: "How many brothers and sisters do you have?",
        qa: [{ q: "ما معنى Protect nature؟", a: "يحمي الطبيعة." }],
      },
      {
        num: "7",
        title: "Speaking & Writing",
        explanation: "التحدث عن الهوايات والاهتمامات.",
        content: "I love football because it's fun to be part of a team.",
        qa: [
          {
            q: "لماذا يحب كرة القدم؟",
            a: "Because it's fun to be part of a team.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "1. ________ were you born?",
        options: ["Where", "When", "Who"],
        correct: 1,
        exp: "للسؤال عن تاريخ الميلاد نستخدم (When).",
      },
      {
        q: "2. How ________ brothers and sisters do you have?",
        options: ["much", "many", "old"],
        correct: 1,
        exp: "الإخوة والأخوات معدودون، فنستخدم (How many).",
      },
    ],
  },
  {
    id: "g7_s1_u1",
    title: "Unit 1: City life (ص 8–17)",
    vocab: [
      {
        en: "capital city",
        ar: "عاصمة",
        ph: "/ˌkæpɪtəl ˈsɪti/",
        ex: "Amman is the capital city of Jordan.",
      },
      {
        en: "backpacker",
        ar: "رحّالة بحقيبة ظهر",
        ph: "/ˈbækpækə/",
        ex: "A backpacker travels cheaply.",
      },
      {
        en: "tour guide",
        ar: "مرشد سياحي",
        ph: "/tʊə ɡaɪd/",
        ex: "A tour guide shows visitors around a city.",
      },
      {
        en: "tourist information centre",
        ar: "مركز معلومات السياح",
        ph: "/ˈtʊərɪst ˌɪnfəmeɪʃən ˌsentə/",
        ex: "Ask at the tourist information centre.",
      },
      {
        en: "accommodation",
        ar: "سكن / إقامة",
        ph: "/əˌkɒməˈdeɪʃən/",
        ex: "We booked accommodation near the centre.",
      },
      {
        en: "luggage",
        ar: "أمتعة السفر",
        ph: "/ˈlʌɡɪdʒ/",
        ex: "Luggage is a collection of bags for travelling.",
      },
      {
        en: "statue",
        ar: "تمثال",
        ph: "/ˈstætʃuː/",
        ex: "There is a famous statue in the square.",
      },
      {
        en: "monument",
        ar: "معلم أثري / نصب تذكاري",
        ph: "/ˈmɒnjʊmənt/",
        ex: "We build a monument to remember historic events.",
      },
      {
        en: "fountain",
        ar: "نافورة",
        ph: "/ˈfaʊntən/",
        ex: "Meet me by the fountain.",
      },
      {
        en: "clock tower",
        ar: "برج الساعة",
        ph: "/ˈklɒk ˌtaʊə/",
        ex: "Look at the old clock tower.",
      },
      {
        en: "neighbourhood",
        ar: "حي سكني",
        ph: "/ˈneɪbəhʊd/",
        ex: "It's a quiet neighbourhood.",
      },
      {
        en: "ferry",
        ar: "عبّارة بحرية",
        ph: "/ˈferi/",
        ex: "We crossed the water by ferry.",
      },
      {
        en: "roundabout",
        ar: "دوّار",
        ph: "/ˈraʊndəbaʊt/",
        ex: "Drivers should slow down at a roundabout.",
      },
      {
        en: "coach",
        ar: "حافلة سفر",
        ph: "/kəʊtʃ/",
        ex: "They travelled by coach.",
      },
      {
        en: "railway station",
        ar: "محطة قطار",
        ph: "/ˈreɪlweɪ ˈsteɪʃən/",
        ex: "My train leaves the railway station soon.",
      },
      {
        en: "traffic lights",
        ar: "إشارات المرور",
        ph: "/ˈtræfɪk laɪts/",
        ex: "Cars must stop when traffic lights are red.",
      },
      {
        en: "crossroads",
        ar: "تقاطع طرق",
        ph: "/ˈkrɒsrəʊdz/",
        ex: "A crossroads is where two streets meet.",
      },
      {
        en: "fire engine",
        ar: "سيارة إطفاء",
        ph: "/ˈfaɪər ˌendʒɪn/",
        ex: "Listen! Is that a fire engine?",
      },
      {
        en: "traffic jam",
        ar: "ازدحام مروري",
        ph: "/ˈtræfɪk dʒæm/",
        ex: "There is a big traffic jam on this road.",
      },
      {
        en: "pavement",
        ar: "رصيف المشاة",
        ph: "/ˈpeɪvmənt/",
        ex: "Always walk on the pavement.",
      },
    ],
    reading: [
      {
        en: "They used to throw buckets of water over fires.",
        ar: "كانوا يرمون دلاء الماء لإطفاء الحرائق.",
      },
      {
        en: "My friends are doing a treasure hunt tomorrow.",
        ar: "سيقوم أصدقائي بلعبة البحث عن الكنز غداً.",
      },
      {
        en: "The treasure hunt starts at 10 am in the city square.",
        ar: "تبدأ لعبة البحث عن الكنز الساعة 10 صباحاً في ساحة المدينة.",
      },
    ],
    grammar: {
      title: "قاعدة (used to) والمضارع للمستقبل",
      intro:
        "تشمل الوحدة الأولى: <code>used to</code> للعادات الماضية، المضارع المستمر للخطط، والمضارع البسيط للمواعيد الثابتة.",
      rules: [
        {
          heading: "1. used to:",
          desc: "يأتي بعدها الفعل <b>مجرداً</b>.",
          example: "They <b>used to throw</b> buckets of water over fires.",
        },
        {
          heading: "2. Present continuous for future plans:",
          desc: "للخطط الشخصية المؤكدة.",
          example: "My friends <b>are doing</b> a treasure hunt tomorrow.",
        },
        {
          heading: "3. Present simple for timetables:",
          desc: "للمواعيد والجداول الثابتة.",
          example:
            "The treasure hunt <b>starts</b> at 10 am in the city square.",
        },
      ],
    },
    builder: [
      {
        ar: "سيقوم أصدقائي بلعبة البحث عن الكنز غداً.",
        en: "My friends are doing a treasure hunt tomorrow.",
        words: [
          "My",
          "friends",
          "are",
          "doing",
          "a",
          "treasure",
          "hunt",
          "tomorrow.",
        ],
      },
      {
        ar: "تبدأ لعبة البحث عن الكنز الساعة العاشرة صباحاً.",
        en: "The treasure hunt starts at 10 am.",
        words: ["The", "treasure", "hunt", "starts", "at", "10", "am."],
      },
    ],
    workbook: [
      {
        lesson: "Lesson 1 – City Travel & Transport",
        task: "اكتب معنى الكلمات التالية بالعربية:",
        prompt:
          "accommodation  •  luggage  •  roundabout  •  traffic jam  •  pavement",
        answer: "سكن/إقامة | أمتعة سفر | دوّار | ازدحام مروري | رصيف المشاة",
      },
    ],
    pages: [
      {
        num: "8",
        title: "Vocabulary – City travel and transport",
        explanation: "مفردات المدن والسفر والمواصلات.",
        content:
          "capital city, backpacker, tour guide, tourist information centre, accommodation, luggage, statue, monument, police station, fountain, tourist, clock tower.",
        qa: [
          {
            q: "ما معنى accommodation و luggage؟",
            a: "سكن/إقامة وأمتعة السفر.",
          },
        ],
      },
      {
        num: "9",
        title: "Story – City life",
        explanation: "متابعة القصة واستخدام used to.",
        content: "They used to throw buckets of water over fires.",
        qa: [
          {
            q: "What did they use to throw over fires?",
            a: "Buckets of water (دلاء ماء).",
          },
        ],
      },
      {
        num: "10",
        title: "Grammar – used to",
        explanation: "العادات الماضية باستخدام used to / didn't use to.",
        content:
          "They used to throw buckets of water over fires.\nI didn't use to go camping.",
        qa: [{ q: "I didn't ________ (used / use) to go camping.", a: "use" }],
      },
      {
        num: "11",
        title: "Vocabulary – Travel and transport",
        explanation: "مفردات الطرق والمرور.",
        content:
          "taxi, neighbourhood, ferry, roundabout, coach, road sign, railway station, traffic lights, crossroads, fire engine, traffic jam, pavement.",
        qa: [
          { q: "ما معنى crossroads و pavement؟", a: "تقاطع طرق ورصيف المشاة." },
        ],
      },
      {
        num: "12",
        title: "Grammar – Future plans & timetables",
        explanation: "المضارع المستمر للخطط والبسيط للمواعيد.",
        content:
          "My friends are doing a treasure hunt tomorrow.\nThe treasure hunt starts at 10 am in the city square.",
        qa: [
          {
            q: "The train ________ (leave / leaves) in half an hour.",
            a: "leaves",
          },
        ],
      },
      {
        num: "13",
        title: "Phonics – Hard and soft c",
        explanation: "الفرق في نطق حرف c القاسي (cat) والناعم (city).",
        content: "city, centre, coach, clock tower.",
        qa: [{ q: "كيف يُنطق حرف c في كلمة city؟", a: "كحرف /s/ (ناعم)." }],
      },
      {
        num: "14",
        title: "Reading – Exploring Cities",
        explanation: "قراءة نصوص وصفية عن مدن مألوفة.",
        content: "Making a fact file about a city.",
        qa: [{ q: "ما معنى fact file؟", a: "ملف حقائق." }],
      },
      {
        num: "15",
        title: "Functions – Asking for travel information",
        explanation: "السؤال عن أسعار ومواعيد تذاكر السفر.",
        content: "Excuse me, how much is a single/return ticket to Berlin?",
        qa: [
          {
            q: "ما الفرق بين single و return ticket؟",
            a: "ذهاب فقط / ذهاب وعودة.",
          },
        ],
      },
      {
        num: "16",
        title: "Writing & Project – A fact file about a city",
        explanation: "تصميم ملف حقائق عن مدينة.",
        content: "Project: Making a fact file about a city.",
        qa: [
          {
            q: "اذكر 3 معالم في المدينة.",
            a: "statue, monument, fountain, clock tower.",
          },
        ],
      },
      {
        num: "17",
        title: "Unit 1 Review",
        explanation: "مراجعة شاملة للوحدة الأولى.",
        content: "City travel + used to + future plans & timetables.",
        qa: [
          { q: "Cars must stop when ________ are red.", a: "traffic lights" },
        ],
      },
    ],
    quiz: [
      {
        q: "1. They ________ throw buckets of water over fires.",
        options: ["used to", "use to", "using to"],
        correct: 0,
        exp: "للعادات الماضية في الإثبات نستخدم (used to).",
      },
      {
        q: "2. The treasure hunt ________ at 10 am in the city square.",
        options: ["starts", "starting", "start"],
        correct: 0,
        exp: "للمواعيد الثابتة نستخدم المضارع البسيط (starts).",
      },
    ],
  },
  {
    id: "g7_s1_u2",
    title: "Unit 2: Our future (ص 18–27)",
    vocab: [
      {
        en: "hairdresser",
        ar: "حلاق / مصفف شعر",
        ph: "/ˈheədresə/",
        ex: "The hairdresser cut my hair.",
      },
      {
        en: "manager",
        ar: "مدير",
        ph: "/ˈmænɪdʒə/",
        ex: "She is the manager of the company.",
      },
      {
        en: "dentist",
        ar: "طبيب أسنان",
        ph: "/ˈdentɪst/",
        ex: "Visit the dentist twice a year.",
      },
      {
        en: "computer programmer",
        ar: "مبرمج حاسوب",
        ph: "/kəmˈpjuːtə ˌprəʊɡræmə/",
        ex: "A computer programmer writes apps.",
      },
      {
        en: "inventor",
        ar: "مخترع",
        ph: "/ɪnˈventə/",
        ex: "He is a clever inventor.",
      },
      {
        en: "architect",
        ar: "مهندس معماري",
        ph: "/ˈɑːkɪtekt/",
        ex: "An architect designs buildings.",
      },
      {
        en: "novelist",
        ar: "روائي",
        ph: "/ˈnɒvəlɪst/",
        ex: "She is a famous novelist.",
      },
      {
        en: "graphic designer",
        ar: "مصمم جرافيك",
        ph: "/ˌɡræfɪk dɪˈzaɪnə/",
        ex: "He works as a graphic designer.",
      },
      {
        en: "politician",
        ar: "سياسي",
        ph: "/ˌpɒləˈtɪʃən/",
        ex: "A politician works in government.",
      },
      {
        en: "diver",
        ar: "غوّاص",
        ph: "/ˈdaɪvə/",
        ex: "The diver explored the sea.",
      },
      {
        en: "professional footballer",
        ar: "لاعب كرة قدم محترف",
        ph: "/prəˈfeʃənəl ˈfʊtbɔːlə/",
        ex: "I think you'll be a brilliant footballer.",
      },
      {
        en: "journalist",
        ar: "صحفي",
        ph: "/ˈdʒɜːnəlɪst/",
        ex: "A journalist writes news articles.",
      },
      {
        en: "start a business",
        ar: "يبدأ عملاً تجارياً",
        ph: "/stɑːt ə ˈbɪznəs/",
        ex: "I may start a business.",
      },
      {
        en: "find a job",
        ar: "يجد وظيفة",
        ph: "/faɪnd ə dʒɒb/",
        ex: "I could find a job as a teacher.",
      },
      {
        en: "get a degree",
        ar: "يحصل على شهادة جامعية",
        ph: "/ɡet ə dɪˈɡriː/",
        ex: "I might get a good degree.",
      },
      {
        en: "go to university",
        ar: "يذهب إلى الجامعة",
        ph: "/ɡəʊ tə ˌjuːnɪˈvɜːsəti/",
        ex: "She wants to go to university.",
      },
      {
        en: "grow up",
        ar: "يكبر",
        ph: "/ɡrəʊ ʌp/",
        ex: "What do you want to be when you grow up?",
      },
      {
        en: "move house",
        ar: "ينتقل إلى منزل جديد",
        ph: "/muːv haʊs/",
        ex: "They are going to move house.",
      },
      {
        en: "retire",
        ar: "يتقاعد",
        ph: "/rɪˈtaɪə/",
        ex: "My grandpa retired last year.",
      },
      {
        en: "go backpacking",
        ar: "يسافر بحقيبة ظهر",
        ph: "/ɡəʊ ˈbækpækɪŋ/",
        ex: "He wants to go backpacking.",
      },
    ],
    reading: [
      {
        en: "I think you'll be a brilliant footballer.",
        ar: "أعتقد أنك ستكون لاعب كرة قدم رائعاً.",
      },
      {
        en: "I might get a good degree. I may start a business. I could find a job as a teacher.",
        ar: "قد أحصل على شهادة جيدة. ربما أبدأ عملاً تجارياً. قد أجد وظيفة كمعلم.",
      },
      { en: "Do you need any help?", ar: "هل تحتاج إلى أي مساعدة؟" },
    ],
    grammar: {
      title: "التوقعات المستقبلية (will / might / may / could)",
      intro:
        "نستخدم <code>will</code> للتوقع القوي، و<code>might / may / could</code> للتوقع المحتمل (غير المؤكد).",
      rules: [
        {
          heading: "1. will for predictions:",
          desc: "مع <code>I think / I believe</code> + <code>will + verb</code>.",
          example: "I think you<b>'ll be</b> a brilliant footballer.",
        },
        {
          heading: "2. might, may and could for predictions:",
          desc: "تعبر عن الاحتمال في المستقبل وتُتبع بالفعل المجرد.",
          example:
            "I <b>might get</b> a good degree. / I <b>may start</b> a business. / I <b>could find</b> a job as a teacher.",
        },
      ],
    },
    builder: [
      {
        ar: "أعتقد أنك ستكون لاعب كرة قدم رائعاً.",
        en: "I think you'll be a brilliant footballer.",
        words: ["I", "think", "you'll", "be", "a", "brilliant", "footballer."],
      },
      {
        ar: "قد أحصل على شهادة جامعية جيدة.",
        en: "I might get a good degree.",
        words: ["I", "might", "get", "a", "good", "degree."],
      },
    ],
    workbook: [
      {
        lesson: "Lesson 1 – Jobs & Life Events",
        task: "اكتب معنى الكلمات التالية بالعربية:",
        prompt:
          "architect  •  journalist  •  get a degree  •  start a business  •  retire",
        answer:
          "مهندس معماري | صحفي | يحصل على شهادة جامعية | يبدأ عملاً تجارياً | يتقاعد",
      },
    ],
    pages: [
      {
        num: "18",
        title: "Vocabulary – Jobs",
        explanation: "مفردات المهن الـ 12.",
        content:
          "hairdresser, manager, dentist, computer programmer, inventor, architect, novelist, graphic designer, politician, diver, professional footballer, journalist.",
        qa: [
          {
            q: "Who designs buildings?",
            a: "An architect (المهندس المعماري).",
          },
        ],
      },
      {
        num: "19",
        title: "Story – Our future",
        explanation: "قراءة القصة والتوقعات المستقبلية.",
        content: "I think you'll be a brilliant footballer.",
        qa: [
          {
            q: "What prediction did the speaker make?",
            a: "You'll be a brilliant footballer.",
          },
        ],
      },
      {
        num: "20",
        title: "Grammar – will for predictions",
        explanation: "استخدام will مع التوقعات.",
        content: "I think you'll be a brilliant footballer.",
        qa: [
          {
            q: "I think you ________ (will / did) be a great architect.",
            a: "will",
          },
        ],
      },
      {
        num: "21",
        title: "Vocabulary – Life events",
        explanation: "مفردات مراحل الحياة والأحداث المهمة.",
        content:
          "start a business, find a job, be born, get a degree, retire, get married, go to school, have children, go to university, grow up, move house, go backpacking.",
        qa: [
          {
            q: "ما معنى get a degree و retire؟",
            a: "يحصل على شهادة جامعية ويتقاعد.",
          },
        ],
      },
      {
        num: "22",
        title: "Grammar – might, may and could",
        explanation: "استخدام might/may/could للاحتمالات المستقبلية.",
        content:
          "I might get a good degree. I may start a business. I could find a job as a teacher.",
        qa: [
          {
            q: "ما الفرق بين will و might؟",
            a: "will للتوقع القوي، might للاحتمال غير المؤكد.",
          },
        ],
      },
      {
        num: "23",
        title: "Phonics – Intonation",
        explanation: "نغمة الصوت في الأسئلة والجمل الخبرية.",
        content: "Do you need any help? I might get a good degree.",
        qa: [{ q: "ما معنى degree؟", a: "شهادة جامعية." }],
      },
      {
        num: "24",
        title: "Reading – Unusual University Degrees",
        explanation: "قراءة نصوص معلوماتية عن تخصصات جامعية مميزة.",
        content: "Making a poster about an unusual university degree.",
        qa: [{ q: "ما معنى novelist؟", a: "روائي." }],
      },
      {
        num: "25",
        title: "Functions – Offering help",
        explanation: "تقديم المساعدة والرد على عروض المساعدة.",
        content: "Do you need any help?",
        qa: [{ q: "كيف تعرض المساعدة على زميلك؟", a: "Do you need any help?" }],
      },
      {
        num: "26",
        title: "Writing & Project – University degree poster",
        explanation: "تصميم ملصق عن شهادة جامعية غير تقليدية.",
        content: "Project: Making a poster about an unusual university degree.",
        qa: [
          {
            q: "اذكر 3 مهن من الوحدة.",
            a: "architect, journalist, computer programmer.",
          },
        ],
      },
      {
        num: "27",
        title: "Unit 2 Review",
        explanation: "مراجعة شاملة للوحدة الثانية.",
        content: "Jobs + life events + will / might / may / could.",
        qa: [{ q: "I ________ (may / was) start a business.", a: "may" }],
      },
    ],
    quiz: [
      {
        q: "1. I think you ________ be a brilliant footballer.",
        options: ["will", "might", "did"],
        correct: 0,
        exp: "مع عبارة (I think) للتوقع القوي نستخدم (will).",
      },
      {
        q: "2. Who designs buildings?",
        options: ["architect", "dentist", "novelist"],
        correct: 0,
        exp: "المهندس المعماري (architect) يصمم المباني.",
      },
    ],
  },
  {
    id: "g7_s1_booster1",
    title: "Dana's Learning Club: Language booster 1 (ص 28–31)",
    vocab: [
      {
        en: "compare and contrast",
        ar: "يقارن ويوضح أوجه الاختلاف",
        ph: "/kəmˈpeə ænd kənˈtrɑːst/",
        ex: "How can we compare and contrast things?",
      },
    ],
    reading: [
      {
        en: "Social Studies: How can we compare and contrast things?",
        ar: "الدراسات الاجتماعية: كيف نقارن ونوضح أوجه الاختلاف بين الأشياء؟",
      },
    ],
    grammar: {
      title: "مراجعة الوحدتين 1 و 2 (Language booster 1)",
      intro: "مراجعة شاملة لمفردات المدن والمهن و used to و will/might.",
      rules: [
        {
          heading: "مراجعة:",
          desc: "المواعيد الثابتة، used to، والتوقعات المستقبلية.",
          example: "They used to throw water. / I might get a good degree.",
        },
      ],
    },
    builder: [
      {
        ar: "كيف نقارن ونوضح أوجه الاختلاف؟",
        en: "How can we compare and contrast things?",
        words: ["How", "can", "we", "compare", "and", "contrast", "things?"],
      },
    ],
    pages: [
      {
        num: "28",
        title: "Language booster 1",
        explanation: "مراجعة شاملة للوحدتين 1 و 2.",
        content: "Dana's Learning Club: Language booster 1.",
        qa: [
          {
            q: "What units does Language booster 1 review?",
            a: "Units 1 and 2.",
          },
        ],
      },
      {
        num: "29",
        title: "Language booster 1 – Practice",
        explanation: "تمارين تطبيقية على المفردات والقواعد.",
        content: "City life, jobs, used to, will/might/may/could.",
        qa: [{ q: "The bus ________ (starts / start) at 9 am.", a: "starts" }],
      },
      {
        num: "30",
        title: "Social Studies – Compare and contrast",
        explanation: "كيف يمكننا المقارنة بين الأشياء؟",
        content: "Social Studies: How can we compare and contrast things?",
        qa: [
          {
            q: "ما معنى compare and contrast؟",
            a: "يقارن ويوضح أوجه الاختلاف.",
          },
        ],
      },
      {
        num: "31",
        title: "Social Studies Activity",
        explanation: "تطبيق مقارنة بين مدينتين أو مهنتين.",
        content: "Compare life in the past and today.",
        qa: [
          {
            q: "Give one difference between the past and today.",
            a: "People used to travel slowly; today they fly quickly.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "1. How can we ________ and contrast things?",
        options: ["compare", "retire", "move"],
        correct: 0,
        exp: "compare and contrast تعني يقارن ويوضح الاختلاف.",
      },
    ],
  },
  {
    id: "g7_s1_u3",
    title: "Unit 3: Let's read! (ص 32–41)",
    vocab: [
      {
        en: "fantasy",
        ar: "خيال",
        ph: "/ˈfæntəsi/",
        ex: "I love reading fantasy books.",
      },
      {
        en: "graphic novel",
        ar: "رواية مصوّرة",
        ph: "/ˌɡræfɪk ˈnɒvəl/",
        ex: "This graphic novel has great art.",
      },
      {
        en: "recipe book",
        ar: "كتاب وصفات",
        ph: "/ˈresɪpi bʊk/",
        ex: "My mum uses a recipe book.",
      },
      {
        en: "biography",
        ar: "سيرة ذاتية",
        ph: "/baɪˈɒɡrəfi/",
        ex: "A biography tells someone's life story.",
      },
      {
        en: "science fiction",
        ar: "خيال علمي",
        ph: "/ˌsaɪəns ˈfɪkʃən/",
        ex: "Science fiction is about space and the future.",
      },
      {
        en: "adventure story",
        ar: "قصة مغامرات",
        ph: "/ədˈventʃə ˈstɔːri/",
        ex: "It's an exciting adventure story.",
      },
      {
        en: "poetry",
        ar: "شِعر",
        ph: "/ˈpəʊɪtri/",
        ex: "She enjoys reading poetry.",
      },
      {
        en: "mystery",
        ar: "غموض",
        ph: "/ˈmɪstəri/",
        ex: "They solved the mystery.",
      },
      {
        en: "horror story",
        ar: "قصة رعب",
        ph: "/ˈhɒrə ˈstɔːri/",
        ex: "I don't like horror stories.",
      },
      {
        en: "detective story",
        ar: "قصة بوليسية",
        ph: "/dɪˈtektɪv ˈstɔːri/",
        ex: "I enjoy a good detective story.",
      },
      {
        en: "tiny",
        ar: "صغير جداً",
        ph: "/ˈtaɪni/",
        ex: "We found a tiny key.",
      },
      {
        en: "huge",
        ar: "ضخم جداً",
        ph: "/hjuːdʒ/",
        ex: "There is a huge statue.",
      },
      {
        en: "gorgeous",
        ar: "رائع / جميل جداً",
        ph: "/ˈɡɔːdʒəs/",
        ex: "The view is gorgeous.",
      },
      {
        en: "charming",
        ar: "ساحر / جذاب",
        ph: "/ˈtʃɑːmɪŋ/",
        ex: "It is a charming old village.",
      },
      {
        en: "secret",
        ar: "سري",
        ph: "/ˈsiːkrət/",
        ex: "They discovered a secret room.",
      },
      {
        en: "empty",
        ar: "فارغ",
        ph: "/ˈempti/",
        ex: "The house looked empty.",
      },
      {
        en: "strange",
        ar: "غريب",
        ph: "/streɪndʒ/",
        ex: "We heard a strange sound.",
      },
      {
        en: "popular",
        ar: "مشهور / شعبي",
        ph: "/ˈpɒpjʊlə/",
        ex: "The tower is popular with tourists.",
      },
    ],
    reading: [
      {
        en: "They said that they enjoyed reading.",
        ar: "قالوا إنهم يستمتعون بالقراءة.",
      },
      {
        en: "The tower is visited by many tourists every year.",
        ar: "يُزار البرج من قِبل العديد من السياح كل عام.",
      },
      {
        en: "The tower was built a long time ago.",
        ar: "بُني البرج منذ زمن طويل.",
      },
    ],
    grammar: {
      title: "الكلام المنقول (Reported speech) والمبني للمجهول (Passive)",
      intro:
        "تشمل الوحدة الثالثة: نقل الكلام للماضي، والمبني للمجهول في المضارع والماضي البسيط.",
      rules: [
        {
          heading: "1. Reported speech:",
          desc: "<code>said (that)</code> + تحويل الفعل للماضي.",
          example: "They <b>said that</b> they <b>enjoyed</b> reading.",
        },
        {
          heading: "2. Present & Past simple passive:",
          desc: "المضارع: <code>is/are + V3</code>، الماضي: <code>was/were + V3</code>.",
          example:
            "The tower <b>is visited</b> every year. / The tower <b>was built</b> a long time ago.",
        },
      ],
    },
    builder: [
      {
        ar: "قالوا إنهم يستمتعون بالقراءة.",
        en: "They said that they enjoyed reading.",
        words: ["They", "said", "that", "they", "enjoyed", "reading."],
      },
      {
        ar: "بُني البرج منذ زمن طويل.",
        en: "The tower was built a long time ago.",
        words: ["The", "tower", "was", "built", "a", "long", "time", "ago."],
      },
    ],
    workbook: [
      {
        lesson: "Lesson 1 – Books & Adjectives",
        task: "اكتب معنى الكلمات التالية:",
        prompt: "biography  •  mystery  •  tiny  •  huge  •  gorgeous",
        answer: "سيرة ذاتية | غموض | صغير جداً | ضخم جداً | رائع",
      },
    ],
    pages: [
      {
        num: "32",
        title: "Vocabulary – Books",
        explanation: "أنواع الكتب والقصص.",
        content:
          "fantasy, graphic novel, recipe book, biography, science fiction, drama, adventure story, poetry, mystery, horror story, self-help, detective story.",
        qa: [{ q: "ما معنى biography؟", a: "سيرة ذاتية." }],
      },
      {
        num: "33",
        title: "Story – Let's read!",
        explanation: "قراءة القصة والكلام المنقول.",
        content: "They said that they enjoyed reading.",
        qa: [
          {
            q: "What did they say?",
            a: "They said that they enjoyed reading.",
          },
        ],
      },
      {
        num: "34",
        title: "Grammar – Reported speech",
        explanation: "نقل الجمل الخبرية باستخدام said that.",
        content: "They said that they enjoyed reading.",
        qa: [
          {
            q: "They said that they ________ (enjoy / enjoyed) reading.",
            a: "enjoyed",
          },
        ],
      },
      {
        num: "35",
        title: "Vocabulary – Adjectives",
        explanation: "الصفات القوية لوصف الأماكن والقصص.",
        content:
          "tiny, dark, empty, steep, strange, gorgeous, terrible, secret, huge, bright, popular, charming.",
        qa: [{ q: "ما عكس tiny؟", a: "huge." }],
      },
      {
        num: "36",
        title: "Grammar – Present & Past simple passive",
        explanation: "الفرق بين المبني للمجهول في المضارع والماضي.",
        content:
          "The tower is visited by many tourists every year.\nThe tower was built a long time ago.",
        qa: [
          {
            q: "The tower ________ (is / was) built a long time ago.",
            a: "was",
          },
        ],
      },
      {
        num: "37",
        title: "Phonics – Letter sounds",
        explanation: "التدريب على أصوات الحروف: str, spr, scr, tch.",
        content: "strange, street, spring, screen, catch.",
        qa: [{ q: "ما معنى strange؟", a: "غريب." }],
      },
      {
        num: "38",
        title: "Reading – Unsolved Mysteries",
        explanation: "قراءة قصص قصيرة واستنتاج المعاني.",
        content: "Making a presentation about an unsolved mystery.",
        qa: [{ q: "ما معنى mystery؟", a: "غموض / لغز." }],
      },
      {
        num: "39",
        title: "Functions – Agreeing and disagreeing",
        explanation: "الموافقة أو عدم الموافقة على الآراء.",
        content: "I totally agree.",
        qa: [{ q: "كيف تقول: أوافق تماماً؟", a: "I totally agree." }],
      },
      {
        num: "40",
        title: "Writing & Project – Mystery presentation",
        explanation: "تقديم عرض عن لغز لم يُحل بعد.",
        content: "Project: Making a presentation about an unsolved mystery.",
        qa: [{ q: "ما معنى empty؟", a: "فارغ." }],
      },
      {
        num: "41",
        title: "Unit 3 Review",
        explanation: "مراجعة شاملة للوحدة الثالثة.",
        content: "Books + adjectives + reported speech + passive.",
        qa: [{ q: "The tower ________ visited every year.", a: "is" }],
      },
    ],
    quiz: [
      {
        q: "1. They said that they ________ reading.",
        options: ["enjoyed", "enjoy", "enjoying"],
        correct: 0,
        exp: "في الكلام المنقول يتحول الفعل للماضي (enjoyed).",
      },
      {
        q: "2. The tower ________ built a long time ago.",
        options: ["was", "is", "are"],
        correct: 0,
        exp: "بما أن الجملة عن الماضي نستخدم (was built).",
      },
    ],
  },
  {
    id: "g7_s1_u4",
    title: "Unit 4: Our planet (ص 42–51)",
    vocab: [
      {
        en: "protect the environment",
        ar: "يحمي البيئة",
        ph: "/prəˈtekt ði ɪnˈvaɪrənmənt/",
        ex: "We must protect the environment.",
      },
      {
        en: "climate change",
        ar: "تغير المناخ",
        ph: "/ˈklaɪmət tʃeɪndʒ/",
        ex: "Climate change affects the weather.",
      },
      {
        en: "save water",
        ar: "يوفر الماء",
        ph: "/seɪv ˈwɔːtə/",
        ex: "Turn off the tap to save water.",
      },
      {
        en: "plant trees",
        ar: "يزرع الأشجار",
        ph: "/plɑːnt triːz/",
        ex: "We plant trees in the park.",
      },
      {
        en: "switch off lights",
        ar: "يطفئ الأضواء",
        ph: "/swɪtʃ ɒf laɪts/",
        ex: "We need to switch off the lights.",
      },
      {
        en: "waste energy",
        ar: "يهدر الطاقة",
        ph: "/weɪst ˈenədʒi/",
        ex: "Don't waste energy.",
      },
      {
        en: "recycle",
        ar: "يعيد التدوير",
        ph: "/ˌriːˈsaɪkəl/",
        ex: "Recycle plastic and paper.",
      },
      {
        en: "pollution",
        ar: "تلوث",
        ph: "/pəˈluːʃən/",
        ex: "Stop air pollution.",
      },
      {
        en: "destroy the rainforests",
        ar: "يدمّر الغابات المطيرة",
        ph: "/dɪˈstrɔɪ ðə ˈreɪnfɒrɪsts/",
        ex: "Don't destroy the rainforests.",
      },
      {
        en: "renewable energy",
        ar: "طاقة متجددة",
        ph: "/rɪˈnjuːəbəl ˈenədʒi/",
        ex: "Solar power is renewable energy.",
      },
      {
        en: "global warming",
        ar: "الاحتباس الحراري",
        ph: "/ˌɡləʊbəl ˈwɔːmɪŋ/",
        ex: "Global warming is a serious problem.",
      },
      {
        en: "hurricane",
        ar: "إعصار مداري",
        ph: "/ˈhʌrɪkən/",
        ex: "I asked my dad what a hurricane was.",
      },
      {
        en: "tornado",
        ar: "إعصار قمعي",
        ph: "/tɔːˈneɪdəʊ/",
        ex: "A tornado is very strong.",
      },
      {
        en: "drought",
        ar: "جفاف",
        ph: "/draʊt/",
        ex: "A drought happens without rain.",
      },
      {
        en: "heatwave",
        ar: "موجة حر",
        ph: "/ˈhiːtweɪv/",
        ex: "Drink water during a heatwave.",
      },
      {
        en: "volcano",
        ar: "بركان",
        ph: "/vɒlˈkeɪnəʊ/",
        ex: "Smoke came from the volcano.",
      },
      {
        en: "tsunami",
        ar: "تسونامي",
        ph: "/tsuːˈnɑːmi/",
        ex: "A tsunami causes huge waves.",
      },
      {
        en: "flood",
        ar: "فيضان",
        ph: "/flʌd/",
        ex: "Heavy rain can cause a flood.",
      },
      {
        en: "avalanche",
        ar: "انهيار ثلجي",
        ph: "/ˈævəlɑːntʃ/",
        ex: "An avalanche happened on the mountain.",
      },
      {
        en: "snowstorm",
        ar: "عاصفة ثلجية",
        ph: "/ˈsnəʊstɔːm/",
        ex: "Stay inside during a snowstorm.",
      },
    ],
    reading: [
      {
        en: "We should take part in the competition. We must close doors. We need to switch off the lights when we leave a room.",
        ar: "ينبغي أن نشارك في المسابقة. يجب أن نغلق الأبواب. نحتاج إلى إطفاء الأضواء عند مغادرة الغرفة.",
      },
      {
        en: "I asked my dad what a hurricane was.",
        ar: "سألتُ أبي ما هو الإعصار المداري.",
      },
    ],
    grammar: {
      title: "الأفعال الناقصة (Modal verbs) والأسئلة والأوامر المنقولة",
      intro:
        "نستخدم <code>should / must / need to</code> لحماية البيئة، وننقل الأسئلة والأوامر للماضي.",
      rules: [
        {
          heading: "1. Modal verbs:",
          desc: "<code>should / must / need to</code> + الفعل المجرد.",
          example:
            "We <b>should take part</b>. / We <b>must close</b> doors. / We <b>need to switch off</b> the lights.",
        },
        {
          heading: "2. Reported questions:",
          desc: "تحويل ترتيب السؤال لجملة عادية والفعل للماضي.",
          example: "I asked my dad <b>what a hurricane was</b>.",
        },
      ],
    },
    builder: [
      {
        ar: "نحتاج إلى إطفاء الأضواء عند مغادرة الغرفة.",
        en: "We need to switch off the lights when we leave a room.",
        words: [
          "We",
          "need",
          "to",
          "switch",
          "off",
          "the",
          "lights",
          "when",
          "we",
          "leave",
          "a",
          "room.",
        ],
      },
      {
        ar: "سألتُ أبي ما هو الإعصار.",
        en: "I asked my dad what a hurricane was.",
        words: ["I", "asked", "my", "dad", "what", "a", "hurricane", "was."],
      },
    ],
    workbook: [
      {
        lesson: "Lesson 1 – Environment & Extreme Weather",
        task: "اكتب معنى الكلمات التالية بالعربية:",
        prompt:
          "climate change  •  renewable energy  •  drought  •  flood  •  avalanche",
        answer: "تغير المناخ | طاقة متجددة | جفاف | فيضان | انهيار ثلجي",
      },
    ],
    pages: [
      {
        num: "42",
        title: "Vocabulary – The environment",
        explanation: "مفردات حماية البيئة والمناخ.",
        content:
          "protect the environment, climate change, save water, plant trees, switch off lights, waste energy, recycle, pollution, destroy the rainforests, pick up rubbish, use renewable energy, global warming.",
        qa: [{ q: "ما معنى renewable energy؟", a: "طاقة متجددة." }],
      },
      {
        num: "43",
        title: "Story – Our planet",
        explanation: "قراءة القصة واستخدام الأفعال الناقصة.",
        content: "We should take part in the competition. We must close doors.",
        qa: [
          {
            q: "What must we do to save energy?",
            a: "Close doors and switch off the lights.",
          },
        ],
      },
      {
        num: "44",
        title: "Grammar – Modal verbs",
        explanation: "استخدام should و must و need to.",
        content:
          "We should take part. We must close doors. We need to switch off the lights when we leave a room.",
        qa: [
          {
            q: "We need to ________ off the lights. (switch / switched)",
            a: "switch",
          },
        ],
      },
      {
        num: "45",
        title: "Vocabulary – Extreme weather",
        explanation: "مفردات الظواهر الجوية القاسية.",
        content:
          "hurricane, tornado, thunder and lightning, gale, heatwave, drought, forest fire, volcano, tsunami, flood, avalanche, snowstorm.",
        qa: [{ q: "ما معنى drought و flood؟", a: "جفاف وفيضان." }],
      },
      {
        num: "46",
        title: "Grammar – Reported questions & commands",
        explanation: "نقل الأسئلة والأوامر للماضي.",
        content: "I asked my dad what a hurricane was.",
        qa: [
          {
            q: "I asked my dad what a hurricane ________ (is / was).",
            a: "was",
          },
        ],
      },
      {
        num: "47",
        title: "Phonics – Voiced and unvoiced th",
        explanation: "الفرق بين نطق th المجهورة والمهموسة.",
        content: "thunder, weather, the, think.",
        qa: [
          {
            q: "انطق كلمتي thunder و weather.",
            a: "thunder (مهموسة)، weather (مجهورة).",
          },
        ],
      },
      {
        num: "48",
        title: "Reading – Endangered Animals Survey",
        explanation: "قراءة نصوص معلوماتية عن البيئة والحيوانات المهددة.",
        content: "Writing a report on a survey about endangered animals.",
        qa: [
          {
            q: "ما معنى endangered animals؟",
            a: "الحيوانات المهددة بالانقراض.",
          },
        ],
      },
      {
        num: "49",
        title: "Functions – Giving advice",
        explanation: "تقديم النصيحة باستخدام Perhaps you ought to...",
        content: "Perhaps you ought to...",
        qa: [{ q: "ما معنى ought to؟", a: "ينبغي أن." }],
      },
      {
        num: "50",
        title: "Writing & Project – Action plan",
        explanation: "كتابة خطة عمل لمساعدة حيوان مهدد بالانقراض.",
        content:
          "Project: Writing an action plan to help an endangered animal.",
        qa: [
          {
            q: "اذكر 3 خطوات لحماية البيئة.",
            a: "recycle, save water, plant trees.",
          },
        ],
      },
      {
        num: "51",
        title: "Unit 4 Review",
        explanation: "مراجعة شاملة للوحدة الرابعة.",
        content:
          "Environment + extreme weather + modal verbs + reported questions.",
        qa: [{ q: "A ________ happens when there is no rain.", a: "drought" }],
      },
    ],
    quiz: [
      {
        q: "1. We need to ________ off the lights when we leave a room.",
        options: ["switch", "switched", "switching"],
        correct: 0,
        exp: "بعد (need to) يأتي الفعل مجرداً (switch).",
      },
      {
        q: "2. I asked my dad what a hurricane ________.",
        options: ["was", "is", "are"],
        correct: 0,
        exp: "في السؤال المنقول نحوّل (is) إلى الماضي (was).",
      },
    ],
  },
  {
    id: "g7_s1_booster2",
    title: "Dana's Learning Club: Language booster 2 (ص 52–55)",
    vocab: [
      {
        en: "explanation",
        ar: "شرح / تفسير",
        ph: "/ˌekspləˈneɪʃən/",
        ex: "How can we give an explanation?",
      },
    ],
    reading: [
      {
        en: "Social Studies: How can we give an explanation?",
        ar: "الدراسات الاجتماعية: كيف نقدّم شرحاً أو تفسيراً؟",
      },
    ],
    grammar: {
      title: "مراجعة الوحدتين 3 و 4 (Language booster 2)",
      intro: "مراجعة شاملة لمفردات الكتب والبيئة والقواعد.",
      rules: [
        {
          heading: "مراجعة:",
          desc: "الكلام المنقول، المبني للمجهول، والأفعال الناقصة.",
          example: "They said they enjoyed reading. / We must close doors.",
        },
      ],
    },
    builder: [
      {
        ar: "كيف يمكننا تقديم شرح؟",
        en: "How can we give an explanation?",
        words: ["How", "can", "we", "give", "an", "explanation?"],
      },
    ],
    pages: [
      {
        num: "52",
        title: "Language booster 2",
        explanation: "مراجعة شاملة للوحدتين 3 و 4.",
        content: "Dana's Learning Club: Language booster 2.",
        qa: [
          {
            q: "What units does Language booster 2 review?",
            a: "Units 3 and 4.",
          },
        ],
      },
      {
        num: "53",
        title: "Language booster 2 – Practice",
        explanation: "تمارين تطبيقية على المفردات والقواعد السابقة.",
        content: "Books, environment, weather, passive, reported speech.",
        qa: [{ q: "The tower ________ (was / is) built long ago.", a: "was" }],
      },
      {
        num: "54",
        title: "Social Studies – Give an explanation",
        explanation: "كيف يمكننا تقديم شرح أو تفسير واضح؟",
        content: "Social Studies: How can we give an explanation?",
        qa: [{ q: "ما معنى explanation؟", a: "شرح / تفسير." }],
      },
      {
        num: "55",
        title: "Social Studies Activity",
        explanation: "تقديم تفسير لظاهرة بيئية.",
        content: "Explain why we should save water and recycle.",
        qa: [
          {
            q: "Why should we save water?",
            a: "To protect our planet and prevent drought.",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "1. How can we give an ________?",
        options: ["explanation", "avalanche", "drought"],
        correct: 0,
        exp: "explanation تعني شرح أو تفسير.",
      },
    ],
  },
  {
    id: "g7_s1_extras",
    title: "Festivals & Reference (ص 56–60)",
    vocab: [
      {
        en: "festivals",
        ar: "أعياد ومناسبات",
        ph: "/ˈfestɪvəlz/",
        ex: "Festivals around the world.",
      },
    ],
    reading: [
      {
        en: "Festivals (Pages 56–57).",
        ar: "صفحات المناسبات والأعياد (ص 56–57).",
      },
    ],
    grammar: {
      title: "المراجع النهائية (ص 58–60)",
      intro: "المرجع النحوي (58)، دليل الكتابة (59)، والتعبيرات الوظيفية (60).",
      rules: [
        {
          heading: "ملخص:",
          desc: "used to, future plans/timetables, will/might/may/could, reported speech, passive, modal verbs.",
          example: "See pages 58–60.",
        },
      ],
    },
    builder: [
      {
        ar: "انظر إلى المرجع النحوي في صفحة 58.",
        en: "Look at the grammar reference on page 58.",
        words: [
          "Look",
          "at",
          "the",
          "grammar",
          "reference",
          "on",
          "page",
          "58.",
        ],
      },
    ],
    pages: [
      {
        num: "56",
        title: "Festivals",
        explanation: "مناسبات وأعياد الفصل الأول.",
        content: "Festivals.",
        qa: [{ q: "What is on pages 56–57?", a: "Festivals." }],
      },
      {
        num: "57",
        title: "Festivals (cont.)",
        explanation: "تتمة صفحات المناسبات.",
        content: "Festivals continued.",
        qa: [{ q: "What is on page 58?", a: "Grammar reference." }],
      },
      {
        num: "58",
        title: "Grammar reference",
        explanation: "المرجع النحوي الكامل لقواعد الوحدات 1–4.",
        content: "Grammar reference.",
        qa: [{ q: "What is on page 58?", a: "Grammar reference." }],
      },
      {
        num: "59",
        title: "How to write...",
        explanation: "دليل مهارات الكتابة.",
        content: "How to write...",
        qa: [{ q: "What is on page 59?", a: "How to write..." }],
      },
      {
        num: "60",
        title: "English in action reference",
        explanation: "مرجع التعبيرات والمحادثات اليومية.",
        content: "English in action reference.",
        qa: [{ q: "What is on page 60?", a: "English in action reference." }],
      },
    ],
    quiz: [
      {
        q: "1. What is on page 58?",
        options: ["Grammar reference", "Festivals", "Unit 4"],
        correct: 0,
        exp: "صفحة 58 هي المرجع النحوي (Grammar reference).",
      },
    ],
  },
];
