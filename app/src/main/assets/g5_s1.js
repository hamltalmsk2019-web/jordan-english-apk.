window.CURRICULUM = window.CURRICULUM || {};

window.CURRICULUM["g5_s1"] = [
  // ==========================================
  // W: Welcome back (Page 4)
  // ==========================================
  {
    id: "g5_s1_w",
    title: "W: Welcome back (أهلاً بعودتكم – ص 4)",
    vocab: [
      { en: "play football", ar: "يلعب كرة القدم", ex: "I play football after school." },
      { en: "play basketball", ar: "يلعب كرة السلة", ex: "We play basketball on Fridays." },
      { en: "go swimming", ar: "يذهب للسباحة", ex: "They go swimming in summer." },
      { en: "Science Club", ar: "نادي العلوم", ex: "She goes to Science Club on Tuesdays." },
      { en: "visit Granny", ar: "يزور الجدة", ex: "We visit Granny at the weekend." },
      { en: "tennis lesson", ar: "درس تنس", ex: "He has a tennis lesson today." },
      { en: "curly hair", ar: "شعر مجعد", ex: "My sister has curly hair." },
      { en: "long hair", ar: "شعر طويل", ex: "She has long hair." },
      { en: "straight hair", ar: "شعر أملس / ناعم", ex: "He has straight hair." },
      { en: "short hair", ar: "شعر قصير", ex: "My brother has short hair." },
      { en: "dark hair", ar: "شعر داكن / أسود", ex: "Dad has dark hair." },
      { en: "fair hair", ar: "شعر فاتح / أشقر", ex: "The boy has fair hair." },
      { en: "a beard", ar: "لحية", ex: "My grandpa has a beard." },
      { en: "a moustache", ar: "شارب", ex: "My uncle has a moustache." }
    ],
    reading: [
      { en: "When Jameela gets home, she plays with her cat.", ar: "عندما تصل جميلة إلى المنزل، تلعب مع قطتها." },
      { en: "Before I do my homework, I have a snack.", ar: "قبل أن أحل واجبي، أتناول وجبة خفيفة." },
      { en: "After we visit Granny, we go swimming.", ar: "بعد أن نزور جدتي، نذهب للسباحة." },
      { en: "My friend has short, dark hair and is very friendly.", ar: "صديقي لديه شعر قصير وداكن وهو ودود جداً." }
    ],
    grammar: {
      title: "المضارع البسيط مع (before / after / when)",
      intro: "نستخدم (before قبل / after بعد / when عندما) لربط حدثين يوميين في زمن المضارع البسيط.",
      rules: [
        {
          heading: "1. قاعدة (When / Before / After)",
          desc: "إذا كان الفاعل (he / she / it) نضيف للفعل (s) أو (es).",
          example: "When Jameela gets home, she plays with her cat."
        },
        {
          heading: "2. وصف المظهر الخارجي (Appearance)",
          desc: "نستخدم (have got / has got) أو (have / has) لوصف الشعر واللحية.",
          example: "She has long, curly hair. He has a beard."
        }
      ]
    },
    builder: [
      { ar: "عندما تصل جميلة إلى المنزل تلعب مع قطتها.", en: "When Jameela gets home, she plays with her cat.", words: ["When", "Jameela", "gets", "home,", "she", "plays", "with", "her", "cat."] },
      { ar: "هو لديه شعر قصير وداكن.", en: "He has short, dark hair.", words: ["He", "has", "short,", "dark", "hair."] },
      { ar: "نحن نذهب للسباحة يوم الجمعة.", en: "We go swimming on Friday.", words: ["We", "go", "swimming", "on", "Friday."] }
    ],
    quiz: [
      { q: "اختر الفعل الصحيح: When Jameela ______ home, she plays with her cat.", options: ["get", "gets", "getting"], correct: 1, exp: "مع المفرد (Jameela) نضيف (s) للفعل في المضارع البسيط." },
      { q: "ما معنى (a moustache) بالعربية؟", options: ["لحية", "شارب", "شعر مجعد"], correct: 1, exp: "moustache تعني شارب، أما beard فتعني لحية." }
    ],
    workbook: [
      { lesson: "Welcome – Vocabulary", task: "صنّف الكلمات التالية إلى (نشاط وقت فراغ) أو (وصف مظهر):", prompt: "go swimming • curly hair • visit Granny • a beard", answer: "نشاط: go swimming, visit Granny | مظهر: curly hair, a beard", tip: "احفظ الكلمات كمجموعات لتسهيل تذكرها في الامتحان." },
      { lesson: "Welcome – Grammar", task: "أكمل الجملة باستخدام (before / after / when):", prompt: "I wash my hands ________ I eat dinner.", answer: "before (قبل أن أتناول العشاء)", tip: "فكّر في الترتيب المنطقي للأحداث اليومية." }
    ],
    pages: [
      {
        num: "4–7",
        title: "Welcome back – مراجعة واستعداد",
        explanation: "تبدأ الوحدة التمهيدية بمراجعة أنشطة وقت الفراغ ووصف المظهر الخارجي مع المضارع البسيط.",
        content: "الأهداف: وصف الروتين اليومي، الحديث عن الأنشطة، ووصف شعر ووجه الأشخاص.\nأرسل صور الصفحات 4–7 لإضافة الترجمة التفصيلية وحل كل تمرين فيها.",
        qa: [
          { q: "كيف نصف شخصاً لديه شعر طويل وأسود؟", a: "He/She has long, dark hair." }
        ]
      }
    ]
  },

  // ==========================================
  // Unit 1: Talent show (Page 8)
  // ==========================================
  {
    id: "g5_s1_u1",
    title: "Unit 1: Talent show (عرض المواهب – ص 8)",
    vocab: [
      { en: "shy", ar: "خجول", ex: "The little boy is shy." },
      { en: "confident", ar: "واثق من نفسه", ex: "She is confident on stage." },
      { en: "lazy", ar: "كسول", ex: "Don't be lazy today." },
      { en: "hard-working", ar: "مجتهد / مثابر", ex: "He is a hard-working student." },
      { en: "friendly", ar: "ودود", ex: "Our new teacher is friendly." },
      { en: "cheerful", ar: "مبهج / بشوش", ex: "Salma is always cheerful." },
      { en: "kind", ar: "لطيف / عطوف", ex: "Be kind to your friends." },
      { en: "quiet", ar: "هادئ", ex: "The library is quiet." },
      { en: "polite", ar: "مهذب", ex: "A polite child says thank you." },
      { en: "rude", ar: "وقح / غير مهذب", ex: "It is rude to shout." },
      { en: "tidy", ar: "مرتب", ex: "My bedroom is tidy." },
      { en: "untidy", ar: "غير مرتب", ex: "His desk is untidy." },
      { en: "count", ar: "يعدّ", ex: "She can count to one hundred." },
      { en: "spell", ar: "يتهجى", ex: "Can you spell your name?" },
      { en: "do experiments", ar: "يُجري تجارب علمية", ex: "We do experiments in Science." },
      { en: "bake a cake", ar: "يخبز كعكة", ex: "I'm good at baking a cake." },
      { en: "throw a ball", ar: "يرمي الكرة", ex: "He can throw a ball very far." },
      { en: "fix toys", ar: "يصلح الألعاب", ex: "My dad helps me fix toys." },
      { en: "juggle", ar: "يتلاعب بالكرات في الهواء", ex: "He can juggle three balls." },
      { en: "make a pizza", ar: "يصنع بيتزا", ex: "We make a pizza on Saturday." }
    ],
    reading: [
      { en: "My mum is shorter than me.", ar: "أمي أقصر مني." },
      { en: "She's the shortest person in our family!", ar: "إنها أقصر شخص في عائلتنا!" },
      { en: "I'm good at baking a cake.", ar: "أنا جيد في خبز الكعكة." },
      { en: "She's very friendly and polite.", ar: "إنها ودودة ومهذبة جداً." }
    ],
    grammar: {
      title: "المقارنة والتفضيل + (be good at)",
      intro: "نتعلم كيف نقارن بين شخصين أو أكثر، وكيف نتحدث عن مهاراتنا وهواياتنا.",
      rules: [
        {
          heading: "1. المقارنة والتفضيل (Comparative & Superlative)",
          desc: "للمقارنة نضيف (-er + than)، وللتفضيل نستخدم (the + -est).",
          example: "My mum is shorter than me. / She's the shortest person in our family!"
        },
        {
          heading: "2. التعبير عن المهارة (be good at + verb-ing)",
          desc: "بعد (good at) يأتي الفعل مضافاً إليه (ing).",
          example: "I'm good at baking a cake."
        },
        {
          heading: "3. النطق والبادئة (un-)",
          desc: "إضافة (un-) في بداية الصفة تعطي عكس المعنى.",
          example: "untidy, unfriendly, unhappy, unlucky, unwell, unsafe"
        }
      ]
    },
    builder: [
      { ar: "أنا جيد في خبز الكعكة.", en: "I'm good at baking a cake.", words: ["I'm", "good", "at", "baking", "a", "cake."] },
      { ar: "أمي أقصر مني.", en: "My mum is shorter than me.", words: ["My", "mum", "is", "shorter", "than", "me."] },
      { ar: "إنها أقصر شخص في عائلتنا.", en: "She's the shortest person in our family!", words: ["She's", "the", "shortest", "person", "in", "our", "family!"] }
    ],
    quiz: [
      { q: "اختر الشكل الصحيح: I'm good at ______ a cake.", options: ["bake", "bakes", "baking"], correct: 2, exp: "بعد (good at) نضيف للفعل (ing)." },
      { q: "ما عكس كلمة (tidy) باستخدام البادئة (un-)؟", options: ["untidy", "dis-tidy", "imtidy"], correct: 0, exp: "البادئة (un-) تعكس الصفة: tidy ← untidy." }
    ],
    workbook: [
      { lesson: "Unit 1 – Grammar", task: "صحح الفعل بين القوسين:", prompt: "Omar is good at (juggle) balls.", answer: "juggling (لأنها جاءت بعد good at)", tip: "تذكر دائماً قاعدة: good at + verb-ing." },
      { lesson: "Unit 1 – Pronunciation", task: "اكتب عكس الصفات التالية بإضافة (un-):", prompt: "friendly • happy • lucky • safe", answer: "unfriendly • unhappy • unlucky • unsafe", tip: "انطق كل كلمة بصوت عالٍ لتمييز التغيير في المعنى." }
    ],
    pages: [
      {
        num: "8",
        title: "Unit 1: Talent show – بداية الوحدة",
        explanation: "تتحدث الوحدة عن وصف الشخصية (صفات إيجابية وسلبية) وعرض المواهب والهوايات.",
        content: "صفات الشخصية: shy, confident, lazy, hard-working, friendly, cheerful, kind, quiet, polite, rude, tidy, untidy.\nالهوايات: count, spell, do experiments, bake a cake, throw a ball, fix toys, juggle, make a pizza.",
        qa: [
          { q: "كيف تسأل وتجيب عن شخصية صديقك؟", a: "What is she like? — She's very friendly." }
        ]
      }
    ]
  },

  // ==========================================
  // Unit 2: Then and now (Page 18)
  // ==========================================
  {
    id: "g5_s1_u2",
    title: "Unit 2: Then and now (الماضي والحاضر – ص 18)",
    vocab: [
      { en: "computer", ar: "حاسوب", ex: "That computer was really big!" },
      { en: "email", ar: "بريد إلكتروني", ex: "I can send an email." },
      { en: "smartwatch", ar: "ساعة ذكية", ex: "He wears a smartwatch." },
      { en: "keyboard", ar: "لوحة مفاتيح", ex: "Type on the keyboard." },
      { en: "letter", ar: "رسالة ورقية", ex: "She wants to post a letter." },
      { en: "carry", ar: "يحمل", ex: "I carry my tablet to school." },
      { en: "mouse", ar: "فأرة الحاسوب", ex: "Click with the mouse." },
      { en: "telephone", ar: "هاتف أرضي", ex: "We had an old telephone." },
      { en: "tablet", ar: "جهاز لوحي (تابلت)", ex: "She studies on her tablet." },
      { en: "mobile phone", ar: "هاتف محمول", ex: "Did you have a mobile phone ten years ago?" },
      { en: "post a letter", ar: "يرسل رسالة بالبريد", ex: "Grandpa likes to post a letter." },
      { en: "hold a pen", ar: "يمسك قلماً", ex: "The baby can hold a pen." },
      { en: "send an email", ar: "يرسل بريداً إلكترونياً", ex: "Let's send an email to our teacher." },
      { en: "win a race", ar: "يفوز بسباق", ex: "He wants to win a race." },
      { en: "make a sandwich", ar: "يصنع شطيرة", ex: "I can make a sandwich." },
      { en: "tell a story", ar: "يروي قصة", ex: "Granny loves to tell a story." },
      { en: "tie a shoelace", ar: "يربط رباط الحذاء", ex: "When I was four, I couldn't tie a shoelace." }
    ],
    reading: [
      { en: "Did you have a phone ten years ago?", ar: "هل كان لديك هاتف قبل عشر سنوات؟" },
      { en: "That computer was really big!", ar: "ذلك الحاسوب كان كبيراً جداً!" },
      { en: "When I was one, I could walk but I couldn't talk.", ar: "عندما كنت في عمر سنة، كنت أستطيع المشي لكنني لم أكن أستطيع الكلام." },
      { en: "I'd like some information about the Science Museum, please.", ar: "أودّ بعض المعلومات عن متحف العلوم، من فضلك." }
    ],
    grammar: {
      title: "الماضي البسيط (Past simple) + (could / couldn't)",
      intro: "نستخدم الماضي البسيط للحديث عن التكنولوجيا والأنشطة في الماضي، و(could / couldn't) للحديث عن القدرة في الماضي.",
      rules: [
        {
          heading: "1. الماضي البسيط (Past simple)",
          desc: "للسؤال في الماضي نستخدم (Did + الفاعل + الفعل المجرد؟).",
          example: "Did you have a phone ten years ago?"
        },
        {
          heading: "2. القدرة في الماضي (could / couldn't)",
          desc: "يأتي بعدهما الفعل مجرداً بدون إضافات.",
          example: "When I was one, I could walk but I couldn't talk."
        },
        {
          heading: "3. النطق واللاحقة (-tion)",
          desc: "نحوّل بعض الأفعال إلى أسماء بإضافة (-tion).",
          example: "inform → information  |  describe → description"
        }
      ]
    },
    builder: [
      { ar: "ذلك الحاسوب كان كبيراً جداً!", en: "That computer was really big!", words: ["That", "computer", "was", "really", "big!"] },
      { ar: "هل كان لديك هاتف قبل عشر سنوات؟", en: "Did you have a phone ten years ago?", words: ["Did", "you", "have", "a", "phone", "ten", "years", "ago?"] }
    ],
    quiz: [
      { q: "اختر الإجابة الصحيحة: When I was one, I could ______.", options: ["walk", "walked", "walking"], correct: 0, exp: "بعد (could / couldn't) يأتي الفعل مجرداً (walk)." },
      { q: "ما الاسم من الفعل (inform)؟", options: ["informer", "information", "informly"], correct: 1, exp: "inform → information بإضافة اللاحقة (-tion)." }
    ],
    workbook: [
      { lesson: "Unit 2 – Grammar", task: "أكمل الجملة بـ (could) أو (couldn't):", prompt: "When I was a baby, I ________ read a book.", answer: "couldn't (لم أكن أستطيع القراءة عندما كنت رضيعاً)", tip: "فكّر فيما يستطيع الطفل الصغير فعله." }
    ],
    pages: [
      {
        num: "18",
        title: "Unit 2: Then and now – بداية الوحدة",
        explanation: "تقارن الوحدة بين التكنولوجيا قديماً وحديثاً وتعلّم الطالب التحدث عن قدرته في الماضي.",
        content: "المفردات الأساسية: computer, email, smartwatch, keyboard, letter, telephone, tablet, mobile phone.",
        qa: [
          { q: "كيف تطلب معلومات بأدب باللغة الإنجليزية؟", a: "I'd like some information about the Science Museum, please." }
        ]
      }
    ]
  },

  // ==========================================
  // Unit 3: Let's explore! (Page 32)
  // ==========================================
  {
    id: "g5_s1_u3",
    title: "Unit 3: Let's explore! (هيا نستكشف! – ص 32)",
    vocab: [
      { en: "Sun", ar: "الشمس", ex: "The Sun is a big star." },
      { en: "star", ar: "نجم", ex: "We can see a bright star." },
      { en: "rocket", ar: "صاروخ", ex: "The rocket goes to space." },
      { en: "Moon", ar: "القمر", ex: "The Moon shines at night." },
      { en: "solar system", ar: "النظام الشمسي", ex: "Earth is in our solar system." },
      { en: "space station", ar: "محطة فضائية", ex: "Astronauts live on a space station." },
      { en: "Earth", ar: "كوكب الأرض", ex: "We live on planet Earth." },
      { en: "telescope", ar: "تلسكوب / منظار فلكي", ex: "Look through the telescope." },
      { en: "spacesuit", ar: "بدلة فضاء", ex: "An astronaut wears a spacesuit." },
      { en: "planet", ar: "كوكب", ex: "Mars is a red planet." },
      { en: "comet", ar: "مذنب", ex: "A comet flies through space." },
      { en: "satellite", ar: "قمر صناعي", ex: "The satellite orbits Earth." },
      { en: "a hundred", ar: "مئة (100)", ex: "There are a hundred books." },
      { en: "a thousand", ar: "ألف (1,000)", ex: "One thousand is a big number." },
      { en: "ten thousand", ar: "عشرة آلاف (10,000)", ex: "Ten thousand people watched." },
      { en: "a million", ar: "مليون (1,000,000)", ex: "Stars are more than a million!" }
    ],
    reading: [
      { en: "I'll get him a present.", ar: "سأحضر له هدية." },
      { en: "I won't get him a book.", ar: "لن أحضر له كتاباً." },
      { en: "How deep is the Grand Canyon?", ar: "كم يبلغ عمق الأخدود العظيم (جراند كانيون)؟" },
      { en: "I'm interested in joining the Space Explorers Club.", ar: "أنا مهتم بالانضمام إلى نادي مستكشفي الفضاء." }
    ],
    grammar: {
      title: "المستقبل (will / won't) + السؤال بـ (How...?)",
      intro: "نستخدم (will / won't) للحديث عن خطط وقرارات سريعة للمستقبل، و(How + صفة) للسؤال عن القياس والعمق والارتفاع.",
      rules: [
        {
          heading: "1. المستقبل بـ (will / won't)",
          desc: "يأتي بعد (will / won't) الفعل مجرداً.",
          example: "I'll get him a present. / I won't get him a book."
        },
        {
          heading: "2. السؤال بـ (How...?)",
          desc: "نضع الصفة (deep / tall / big) بعد كلمة (How).",
          example: "How deep is the Grand Canyon?"
        }
      ]
    },
    builder: [
      { ar: "سأحضر له هدية.", en: "I'll get him a present.", words: ["I'll", "get", "him", "a", "present."] },
      { ar: "لن أحضر له كتاباً.", en: "I won't get him a book.", words: ["I", "won't", "get", "him", "a", "book."] }
    ],
    quiz: [
      { q: "ما معنى (telescope) بالعربية؟", options: ["صاروخ", "تلسكوب", "مذنب"], correct: 1, exp: "telescope تعني تلسكوب أو منظار فلكي." },
      { q: "اختر الإجابة الصحيحة: I ______ get him a book.", options: ["won't", "wasn't", "don't to"], correct: 0, exp: "النفي من will هو won't." }
    ],
    workbook: [
      { lesson: "Unit 3 – Big Numbers", task: "اكتب الرقم المقابل بالكلمات:", prompt: "100 • 1,000 • 10,000 • 1,000,000", answer: "a hundred • a thousand • ten thousand • a million", tip: "انطق الأرقام الكبيرة بصوت عالٍ مع عدّ الأصفار." }
    ],
    pages: [
      {
        num: "32",
        title: "Unit 3: Let's explore! – بداية الوحدة",
        explanation: "تتحدث الوحدة عن الفضاء والكواكب والأرقام الكبيرة مع قاعدة will/won't.",
        content: "المفردات: Sun, star, rocket, Moon, solar system, space station, Earth, telescope, spacesuit, planet, comet, satellite.",
        qa: [
          { q: "كيف تعبّر عن رغبتك بالانضمام إلى نادٍ؟", a: "I'm interested in joining the Space Explorers Club." }
        ]
      }
    ]
  },

  // ==========================================
  // Unit 4: Off to the shops (Page 42)
  // ==========================================
  {
    id: "g5_s1_u4",
    title: "Unit 4: Off to the shops (إلى المتاجر – ص 42)",
    vocab: [
      { en: "butcher's", ar: "محل الجزارة / اللحوم", ex: "We buy meat at the butcher's." },
      { en: "newsagent's", ar: "محل الصحف والمجلات", ex: "Dad visits the newsagent's." },
      { en: "phone shop", ar: "محل هواتف", ex: "Let's go to the phone shop." },
      { en: "greengrocer's", ar: "محل الخضار والفواكه", ex: "We buy apples at the greengrocer's." },
      { en: "jeweller's", ar: "محل مجوهرات", ex: "She looked at rings in the jeweller's." },
      { en: "corner shop", ar: "بقالة الحي", ex: "Buy milk from the corner shop." },
      { en: "fishmonger's", ar: "محل بيع الأسماك", ex: "We buy fresh fish at the fishmonger's." },
      { en: "sports shop", ar: "محل رياضة", ex: "He got shoes at the sports shop." },
      { en: "shoe shop", ar: "محل أحذية", ex: "Let's try boots in the shoe shop." },
      { en: "pharmacy", ar: "صيدلية", ex: "You get medicine at the pharmacy." },
      { en: "gift shop", ar: "محل هدايا", ex: "We bought a card at the gift shop." },
      { en: "toy shop", ar: "محل ألعاب", ex: "Children love the toy shop." },
      { en: "money box", ar: "حصّالة نقود", ex: "I save coins in my money box." },
      { en: "save", ar: "يدّخر / يوفّر", ex: "I have to save some money." },
      { en: "spend", ar: "ينفق / يصرف", ex: "Don't spend all your money." },
      { en: "purse", ar: "محفظة نقود (للنساء)", ex: "Mum put coins in her purse." },
      { en: "wallet", ar: "محفظة نقود (للرجال)", ex: "Dad has a brown wallet." },
      { en: "buy", ar: "يشتري", ex: "I want to buy a new bag." },
      { en: "sell", ar: "يبيع", ex: "They sell fresh bread." }
    ],
    reading: [
      { en: "It's the man who we saw earlier.", ar: "إنه الرجل الذي رأيناه سابقاً." },
      { en: "We're in the shop where my brother works.", ar: "نحن في المتجر الذي يعمل فيه أخي." },
      { en: "I have to save some money.", ar: "يجب عليّ أن أدّخر بعض المال." },
      { en: "How much is it? It's fifteen dinars and fifty piastres.", ar: "كم سعره؟ إنه خمسة عشر ديناراً وخمسون قرشاً." }
    ],
    grammar: {
      title: "ضمائر الوصل (Relative clauses) + (have to / don't have to)",
      intro: "نستخدم (who للأشخاص / where للأماكن) لوصل الجمل، و(have to) للتعبير عن الضرورة.",
      rules: [
        {
          heading: "1. ضمائر الوصل (who / where)",
          desc: "نستخدم (who) للعاقل، و(where) للمكان.",
          example: "It's the man who we saw earlier. / We're in the shop where my brother works."
        },
        {
          heading: "2. الضرورة (have to / don't have to)",
          desc: "يأتي بعدها الفعل مجرداً.",
          example: "I have to save some money."
        },
        {
          heading: "3. النطق واللاحقة (-ment)",
          desc: "تحويل الأفعال إلى أسماء بإضافة (-ment).",
          example: "pay → payment  |  encourage → encouragement"
        }
      ]
    },
    builder: [
      { ar: "يجب عليّ أن أدّخر بعض المال.", en: "I have to save some money.", words: ["I", "have", "to", "save", "some", "money."] },
      { ar: "نحن في المتجر الذي يعمل فيه أخي.", en: "We're in the shop where my brother works.", words: ["We're", "in", "the", "shop", "where", "my", "brother", "works."] }
    ],
    quiz: [
      { q: "اختر الضمير الصحيح: It's the man ______ we saw earlier.", options: ["where", "who", "when"], correct: 1, exp: "مع الأشخاص (the man) نستخدم ضمير الوصل (who)." },
      { q: "أين نشتري الدواء؟", options: ["butcher's", "pharmacy", "toy shop"], correct: 1, exp: "pharmacy تعني الصيدلية." }
    ],
    workbook: [
      { lesson: "Unit 4 – Pronunciation", task: "حوّل الأفعال التالية إلى أسماء بإضافة (-ment):", prompt: "pay • encourage", answer: "payment • encouragement", tip: "تساعدك هذه اللاحقة على زيادة حصيلتك اللغوية في الكتابة." }
    ],
    pages: [
      {
        num: "42",
        title: "Unit 4: Off to the shops – بداية الوحدة",
        explanation: "تتحدث الوحدة عن أسماء المتاجر، النقود والأسعار، وكيفية السؤال عن السعر بالدينار والقرش.",
        content: "السؤال عن السعر: How much is it? — It's fifteen dinars and fifty piastres.",
        qa: [
          { q: "كيف تسأل عن سعر شيء في المتجر؟", a: "How much is it?" }
        ]
      }
    ]
  }
];
