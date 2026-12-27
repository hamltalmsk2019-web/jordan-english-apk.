window.CURRICULUM = window.CURRICULUM || {};

window.CURRICULUM.g7_s1 = [
  {
    id: "g7_s1_welcome",
    title: "Welcome: Let's get started! (الوحدة التمهيدية)",
    vocab: [
      {
        en: "Hobby",
        ar: "هواية",
        ph: "/ˈhɒbi/",
        ex: "What is your favourite hobby?",
      },
      {
        en: "Athletic",
        ar: "رياضي / نشيط",
        ph: "/æθˈletɪk/",
        ex: "Alex is very athletic because he loves outdoor sports.",
      },
      {
        en: "Outdoor activities",
        ar: "أنشطة خارجية",
        ph: "/ˌaʊtdɔː ækˈtɪvətiz/",
        ex: "I enjoy outdoor activities at the weekend.",
      },
      {
        en: "Protect nature",
        ar: "يحمي الطبيعة",
        ph: "/prəˈtekt ˈneɪtʃə/",
        ex: "We want to protect nature and the Earth.",
      },
      {
        en: "Fashion",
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
      title: "مراجعة صياغة الأسئلة (Question Words)",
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
        lesson: "Lesson 1 – Vocabulary",
        task: "اكتب معنى الكلمات التالية بالعربية:",
        prompt: "Hobby  •  Athletic  •  Outdoor activities  •  Fashion",
        answer:
          "Hobby: هواية | Athletic: رياضي / نشيط | Outdoor activities: أنشطة خارجية | Fashion: موضة / أزياء",
        tip: "استخدم هذه الكلمات عند تعريف نفسك والتحدث عن هواياتك.",
      },
      {
        lesson: "Lesson 2 – Question Words",
        task: "اختر أداة الاستفهام المناسبة (Where / When / Why):",
        prompt: "1. ________ were you born?   2. ________ do you come from?",
        answer: "1. When (للزمان) | 2. Where (للمكان)",
        tip: "تذكّر: When للوقت، Where للمكان، Why للسبب.",
      },
    ],
    pages: [
      {
        num: "1",
        title: "Welcome – About Me",
        explanation:
          "تعرّف على مفردات الهوايات وكيفية طرح الأسئلة الأساسية للتعارف.",
        content:
          "What is your favourite hobby? Alex is very athletic because he loves outdoor sports. I enjoy outdoor activities at the weekend. We want to protect nature and the Earth. She likes fashion and making things.",
        qa: [
          {
            q: "ما معنى كلمة Athletic؟",
            a: "رياضي / نشيط",
          },
          {
            q: "ما معنى عبارة Protect nature؟",
            a: "يحمي الطبيعة",
          },
        ],
      },
      {
        num: "2",
        title: "Reading & Questions",
        explanation: "اقرأ الأسئلة والأجوبة وتدرّب على نطق الكلمات الملوّنة.",
        content:
          "Where do you come from? I come from Jordan.\nWhen were you born? I was born on 4th March.\nI love football because it's fun to be part of a team.",
        qa: [
          {
            q: "________ were you born? (Where / When)",
            a: "When (لأن السؤال عن تاريخ الميلاد).",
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
      {
        q: "3. ما معنى كلمة Hobby؟",
        options: ["موضة", "هواية", "نشاط خارجي"],
        correct: 1,
        exp: "Hobby تعني هواية.",
      },
    ],
  },
  {
    id: "g7_s1_u1",
    title:
      "Unit 1: Travel, transport & city history (السفر والمواصلات وتاريخ المدن)",
    vocab: [
      {
        en: "Monument",
        ar: "معلم أثري / نصب تذكاري",
        ph: "/ˈmɒnjʊmənt/",
        ex: "We build a monument to remember historic events.",
      },
      {
        en: "Luggage",
        ar: "أمتعة السفر",
        ph: "/ˈlʌɡɪdʒ/",
        ex: "Luggage is a collection of bags for travelling.",
      },
      {
        en: "Tour guide",
        ar: "مرشد سياحي",
        ph: "/tʊə ɡaɪd/",
        ex: "A tour guide shows visitors around a city.",
      },
      {
        en: "Roundabout",
        ar: "دوّار",
        ph: "/ˈraʊndəbaʊt/",
        ex: "Drivers should slow down at a roundabout.",
      },
      {
        en: "Crossroads",
        ar: "تقاطع طرق",
        ph: "/ˈkrɒsrəʊdz/",
        ex: "A crossroads is where two streets meet.",
      },
      {
        en: "Railway station",
        ar: "محطة قطار",
        ph: "/ˈreɪlweɪ ˈsteɪʃən/",
        ex: "My train leaves the railway station in half an hour.",
      },
      {
        en: "Traffic lights",
        ar: "إشارات المرور",
        ph: "/ˈtræfɪk laɪts/",
        ex: "Cars must stop when traffic lights are red.",
      },
      {
        en: "Fire engine",
        ar: "سيارة إطفاء",
        ph: "/ˈfaɪər ˌendʒɪn/",
        ex: "Listen! Is that a fire engine?",
      },
      {
        en: "Traffic jam",
        ar: "ازدحام مروري",
        ph: "/ˈtræfɪk dʒæm/",
        ex: "There is a big traffic jam on this road.",
      },
      {
        en: "Pavement",
        ar: "رصيف المشاة",
        ph: "/ˈpeɪvmənt/",
        ex: "Always walk on the pavement.",
      },
      {
        en: "Neighbourhood",
        ar: "حي سكني",
        ph: "/ˈneɪbəhʊd/",
        ex: "We are meeting at a café in our neighbourhood.",
      },
    ],
    reading: [
      {
        en: "My friends are doing a treasure hunt tomorrow.",
        ar: "سيقوم أصدقائي بلعبة البحث عن الكنز غداً.",
      },
      {
        en: "The treasure hunt starts at ten o'clock.",
        ar: "تبدأ لعبة البحث عن الكنز الساعة العاشرة.",
      },
      {
        en: "I didn't use to go camping, but now I go five times a year.",
        ar: "لم أعتد على التخييم، لكن الآن أذهب خمس مرات في السنة.",
      },
    ],
    grammar: {
      title: "قاعدة (used to) + الأسماء المركبة + المضارع للمستقبل",
      intro: "تشمل الوحدة الأولى ثلاث قواعد رئيسية في المنهاج المحدّث.",
      rules: [
        {
          heading: "1. قاعدة (used to / didn't use to):",
          desc: "تُستخدم للحديث عن عادات في الماضي تغيرت الآن. بعد <code>used to / didn't use to</code> يأتي الفعل <b>مجرداً</b>.",
          example:
            "Many tourists <b>used to visit</b> our town. / I <b>didn't use to go</b> camping.",
        },
        {
          heading: "2. الأسماء المركبة (Compound Nouns):",
          desc: "تتكون من كلمتين أو أكثر لتعطي معنى جديداً.",
          example:
            "air + port = <b>airport</b> | tour + guide = <b>tour guide</b>",
        },
        {
          heading: "3. المضارع للمستقبل (Timetables & Plans):",
          desc: "المضارع المستمر للخطط الشخصية، والمضارع البسيط للمواعيد الثابتة.",
          example:
            "My friends <b>are doing</b> a treasure hunt tomorrow. / The train <b>leaves</b> at 8:00.",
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
        ar: "يجب على السائقين التمهّل عند الدوار.",
        en: "Drivers should slow down at a roundabout.",
        words: ["Drivers", "should", "slow", "down", "at", "a", "roundabout."],
      },
    ],
    workbook: [
      {
        lesson: "Lesson 1 – Travel & City Vocabulary",
        task: "اكتب معنى الكلمات التالية بالعربية:",
        prompt: "Monument  •  Luggage  •  Roundabout  •  Pavement",
        answer:
          "Monument: معلم أثري | Luggage: أمتعة السفر | Roundabout: دوّار | Pavement: رصيف المشاة",
      },
      {
        lesson: "Lesson 2 – used to / didn't use to",
        task: "صحّح الفعل بين القوسين:",
        prompt:
          "I didn't (used) to go camping, but now I go five times a year.",
        answer: "use — لأن بعد didn't يعود الفعل للمصدر المجرد (use to).",
      },
      {
        lesson: "Lesson 3 – Timetables & Plans",
        task: "اختر الصيغة الصحيحة للمواعيد الثابتة:",
        prompt: "The train ________ (leave / leaves) in half an hour.",
        answer: "leaves — لأن المواعيد الثابتة تُصاغ بالمضارع البسيط.",
      },
    ],
    pages: [
      {
        num: "1",
        title: "Vocabulary – City & Transport",
        explanation:
          "تعرّف على مفردات السفر والمدينة والأسماء المركبة مثل traffic lights و tour guide.",
        content:
          "A tour guide shows visitors around a monument. Luggage is a collection of bags for travelling. Drivers should slow down at a roundabout and stop at traffic lights. Always walk on the pavement in your neighbourhood.",
        qa: [
          {
            q: "ما معنى كلمة Crossroads؟",
            a: "تقاطع طرق (حيث يلتقي شارعان).",
          },
          {
            q: "ما معنى كلمة Luggage؟",
            a: "أمتعة السفر.",
          },
        ],
      },
      {
        num: "2",
        title: "Reading – Plans & Past Habits",
        explanation:
          "اقرأ النص ولاحظ استخدام المضارع للمستقبل و قاعدة used to.",
        content:
          "My friends are doing a treasure hunt tomorrow.\nThe treasure hunt starts at ten o'clock.\nI didn't use to go camping, but now I go five times a year.",
        qa: [
          {
            q: "متى تبدأ لعبة البحث عن الكنز؟",
            a: "At ten o'clock (الساعة العاشرة).",
          },
        ],
      },
      {
        num: "3",
        title: "Grammar – used to & Future Timetables",
        explanation:
          "تذكّر الفرق بين used to في الإثبات و didn't use to في النفي.",
        content:
          "Many tourists used to visit our town.\nI didn't use to go camping.\nThe train leaves at 8:00.",
        qa: [
          {
            q: "I didn't ________ (used / use) to go camping.",
            a: "use",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "1. I didn't ________ to go camping, but now I love it.",
        options: ["used", "use", "using"],
        correct: 1,
        exp: "بعد (didn't) نعود للمصدر المجرد: (use to).",
      },
      {
        q: "2. Cars must stop when ________ are red.",
        options: ["traffic lights", "luggage", "pavements"],
        correct: 0,
        exp: "السيارات تتوقف عندما تكون إشارات المرور (traffic lights) حمراء.",
      },
      {
        q: "3. The train ________ in half an hour.",
        options: ["leave", "leaves", "leaving"],
        correct: 1,
        exp: "المواعيد الثابتة نستخدم لها المضارع البسيط (leaves).",
      },
    ],
  },
  {
    id: "g7_s1_u2",
    title: "Unit 2: Mysteries & historic places (الغموض والأماكن الأثرية)",
    vocab: [
      {
        en: "Detective story",
        ar: "قصة بوليسية / تحرٍّ",
        ph: "/dɪˈtektɪv ˈstɔːri/",
        ex: "I enjoy reading a good detective story.",
      },
      {
        en: "Tiny",
        ar: "صغير جداً",
        ph: "/ˈtaɪni/",
        ex: "We found a tiny key near the door.",
      },
      {
        en: "Huge",
        ar: "ضخم جداً",
        ph: "/hjuːdʒ/",
        ex: "There is a huge statue in the square.",
      },
      {
        en: "Secret",
        ar: "سِرّي / سِرّ",
        ph: "/ˈsiːkrət/",
        ex: "They discovered a secret room.",
      },
      {
        en: "Strange",
        ar: "غريب",
        ph: "/streɪndʒ/",
        ex: "We heard a strange sound last night.",
      },
      {
        en: "Gorgeous",
        ar: "رائع / جميل جداً",
        ph: "/ˈɡɔːdʒəs/",
        ex: "The view from the tower is gorgeous.",
      },
      {
        en: "Charming",
        ar: "ساحر / جذّاب",
        ph: "/ˈtʃɑːmɪŋ/",
        ex: "It is a charming old village.",
      },
      {
        en: "Empty",
        ar: "فارغ",
        ph: "/ˈempti/",
        ex: "The house looked dark and empty.",
      },
      {
        en: "Popular",
        ar: "شعبي / مشهور",
        ph: "/ˈpɒpjʊlə/",
        ex: "The tower is popular with tourists.",
      },
    ],
    reading: [
      {
        en: "The tower is visited by many tourists every year.",
        ar: "يُزار البرج من قِبل العديد من السياح كل عام.",
      },
      {
        en: "The tower was built a long time ago.",
        ar: "بُني البرج منذ زمن طويل.",
      },
      {
        en: "A huge stone statue stands in front of the ancient temple.",
        ar: "يقف تمثال حجري ضخم أمام المعبد القديم.",
      },
    ],
    grammar: {
      title: "المبني للمجهول (Present & Past Simple Passive)",
      intro: "تُركّز هذه الوحدة على الفرق بين المبني للمجهول في المضارع والماضي.",
      rules: [
        {
          heading: "1. المضارع البسيط المبني للمجهول:",
          desc: "المفعول به + <code>is / are</code> + التصريف الثالث (<code>V3</code>).",
          example: "The tower <b>is visited</b> by many tourists every year.",
        },
        {
          heading: "2. الماضي البسيط المبني للمجهول:",
          desc: "المفعول به + <code>was / were</code> + التصريف الثالث (<code>V3</code>).",
          example: "The tower <b>was built</b> a long time ago.",
        },
      ],
    },
    builder: [
      {
        ar: "بُني البرج منذ زمن طويل.",
        en: "The tower was built a long time ago.",
        words: ["The", "tower", "was", "built", "a", "long", "time", "ago."],
      },
      {
        ar: "يُزار البرج من قبل العديد من السياح.",
        en: "The tower is visited by many tourists.",
        words: ["The", "tower", "is", "visited", "by", "many", "tourists."],
      },
    ],
    workbook: [
      {
        lesson: "Lesson 1 – Adjectives & Mysteries",
        task: "اكتب معنى الصفات التالية بالعربية:",
        prompt: "Tiny  •  Huge  •  Gorgeous  •  Charming  •  Empty",
        answer:
          "Tiny: صغير جداً | Huge: ضخم جداً | Gorgeous: رائع / جميل جداً | Charming: ساحر | Empty: فارغ",
      },
      {
        lesson: "Lesson 2 – Present vs Past Passive",
        task: "اختر الإجابة الصحيحة (is / was):",
        prompt:
          "1. The tower ________ visited every year.   2. The castle ________ built 500 years ago.",
        answer: "1. is (مضارع) | 2. was (ماضي)",
      },
    ],
    pages: [
      {
        num: "1",
        title: "Vocabulary – Mysteries & Places",
        explanation:
          "تعرّف على الصفات القوية المستخدمة في وصف الأماكن الأثرية والقصص البوليسية.",
        content:
          "I enjoy reading a good detective story. We found a tiny key near the door. There is a huge statue in the square. They discovered a secret room. The view from the tower is gorgeous.",
        qa: [
          {
            q: "ما عكس كلمة Tiny (صغير جداً)؟",
            a: "Huge (ضخم جداً).",
          },
          {
            q: "ما معنى كلمة Gorgeous؟",
            a: "رائع / جميل جداً.",
          },
        ],
      },
      {
        num: "2",
        title: "Reading – Historic Towers",
        explanation: "لاحظ الفرق بين المبني للمجهول في المضارع والماضي.",
        content:
          "The tower is visited by many tourists every year.\nThe tower was built a long time ago.\nA huge stone statue stands in front of the ancient temple.",
        qa: [
          {
            q: "The ancient castle ________ (is / was) built 500 years ago.",
            a: "was",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "1. The tower ________ visited by many tourists every year.",
        options: ["is", "was", "are"],
        correct: 0,
        exp: "كلمة (every year) تدل على المضارع البسيط، والمفرد يأخذ (is visited).",
      },
      {
        q: "2. The ancient castle ________ built 500 years ago.",
        options: ["is", "was", "were"],
        correct: 1,
        exp: "عبارة (500 years ago) تدل على الماضي، والمفرد يأخذ (was built).",
      },
      {
        q: "3. ما معنى كلمة Tiny؟",
        options: ["ضخم جداً", "صغير جداً", "فارغ"],
        correct: 1,
        exp: "Tiny تعني صغير جداً.",
      },
    ],
  },
  {
    id: "g7_s1_u3",
    title: "Unit 3: Environment & extreme weather (البيئة والطقس القاسي)",
    vocab: [
      {
        en: "Waste energy",
        ar: "يهدر الطاقة",
        ph: "/weɪst ˈenədʒi/",
        ex: "Don't waste energy; turn off the lights.",
      },
      {
        en: "Recycle",
        ar: "يعيد التدوير",
        ph: "/ˌriːˈsaɪkəl/",
        ex: "We should recycle paper and plastic.",
      },
      {
        en: "Pollution",
        ar: "تلوث",
        ph: "/pəˈluːʃən/",
        ex: "Pollution harms our planet.",
      },
      {
        en: "Destroy",
        ar: "يدمّر",
        ph: "/dɪˈstrɔɪ/",
        ex: "Forest fires destroy animal homes.",
      },
      {
        en: "Hurricane",
        ar: "إعصار مداري",
        ph: "/ˈhʌrɪkən/",
        ex: "A hurricane brings very strong winds.",
      },
      {
        en: "Tornado",
        ar: "إعصار قمعي",
        ph: "/tɔːˈneɪdəʊ/",
        ex: "The tornado moved quickly across the field.",
      },
      {
        en: "Drought",
        ar: "جفاف",
        ph: "/draʊt/",
        ex: "A drought happens when there is no rain.",
      },
      {
        en: "Heatwave",
        ar: "موجة حر",
        ph: "/ˈhiːtweɪv/",
        ex: "Drink lots of water during a heatwave.",
      },
      {
        en: "Volcano",
        ar: "بركان",
        ph: "/vɒlˈkeɪnəʊ/",
        ex: "Smoke came out of the volcano.",
      },
      {
        en: "Tsunami",
        ar: "تسونامي / موجات مد",
        ph: "/tsuːˈnɑːmi/",
        ex: "A tsunami causes huge ocean waves.",
      },
    ],
    reading: [
      {
        en: "We must close doors so we don't waste energy.",
        ar: "يجب أن نغلق الأبواب حتى لا نهدر الطاقة.",
      },
      {
        en: "I asked my dad what a drought was.",
        ar: "سألتُ أبي ما هو الجفاف.",
      },
      {
        en: "People should recycle plastic and stop pollution.",
        ar: "ينبغي على الناس إعادة تدوير البلاستيك ووقف التلوث.",
      },
    ],
    grammar: {
      title: "الأوامر والأسئلة المنقولة (Reported Questions & Commands)",
      intro: "تتناول الوحدة الثالثة نقل الأوامر والأسئلة عن الطقس والبيئة.",
      rules: [
        {
          heading: "1. الأسئلة المنقولة:",
          desc: "نحوّل ترتيب السؤال إلى جملة عادية ونحوّل الفعل للماضي.",
          example:
            "“What is a drought?” → I asked my dad <b>what a drought was</b>.",
        },
        {
          heading: "2. الإلزام والنصيحة للبيئة:",
          desc: "نستخدم <code>must / ought to</code> مع الفعل المجرد.",
          example: "We <b>must close</b> doors to save energy.",
        },
      ],
    },
    builder: [
      {
        ar: "يجب أن نغلق الأبواب حتى لا نهدر الطاقة.",
        en: "We must close doors to save energy.",
        words: ["We", "must", "close", "doors", "to", "save", "energy."],
      },
      {
        ar: "سألتُ أبي ما هو الجفاف.",
        en: "I asked my dad what a drought was.",
        words: ["I", "asked", "my", "dad", "what", "a", "drought", "was."],
      },
    ],
    workbook: [
      {
        lesson: "Lesson 1 – Extreme Weather",
        task: "اكتب معنى الكلمات التالية بالعربية:",
        prompt: "Hurricane  •  Drought  •  Heatwave  •  Volcano  •  Tsunami",
        answer:
          "Hurricane: إعصار مداري | Drought: جفاف | Heatwave: موجة حر | Volcano: بركان | Tsunami: تسونامي",
      },
      {
        lesson: "Lesson 2 – Reported Questions",
        task: "أكمل السؤال المنقول:",
        prompt: "I asked my dad what a tornado ________ (is / was).",
        answer: "was — لأن الفعل يتحول إلى الماضي في السؤال المنقول.",
      },
    ],
    pages: [
      {
        num: "1",
        title: "Vocabulary – Environment & Weather",
        explanation: "تعرّف على مفردات حماية البيئة والظواهر الجوية القاسية.",
        content:
          "Don't waste energy; turn off the lights. We should recycle paper and plastic. A hurricane brings very strong winds. A drought happens when there is no rain. Smoke came out of the volcano.",
        qa: [
          {
            q: "ما معنى كلمة Drought؟",
            a: "جفاف (يحدث عند انقطاع المطر لفترة طويلة).",
          },
          {
            q: "ما معنى كلمة Heatwave؟",
            a: "موجة حر.",
          },
        ],
      },
      {
        num: "2",
        title: "Reading – Saving Energy",
        explanation: "اقرأ النص وتدرّب على الأسئلة المنقولة.",
        content:
          "We must close doors so we don't waste energy.\nI asked my dad what a drought was.\nPeople should recycle plastic and stop pollution.",
        qa: [
          {
            q: "I asked my dad what a drought ________ (is / was).",
            a: "was",
          },
        ],
      },
    ],
    quiz: [
      {
        q: "1. A ________ happens when there is no rain for a long time.",
        options: ["drought", "tsunami", "volcano"],
        correct: 0,
        exp: "الجفاف (drought) يحدث عند انقطاع المطر لفترة طويلة.",
      },
      {
        q: "2. I asked my dad what a tornado ________.",
        options: ["is", "was", "are"],
        correct: 1,
        exp: "في السؤال المنقول نحوّل (is) إلى الماضي (was).",
      },
      {
        q: "3. Drink lots of water during a ________.",
        options: ["heatwave", "recycle", "pollution"],
        correct: 0,
        exp: "نشرب الكثير من الماء أثناء موجة الحر (heatwave).",
      },
    ],
  },
];
