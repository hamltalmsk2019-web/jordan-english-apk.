window.CURRICULUM = window.CURRICULUM || {};
window.CURRICULUM["g5_s1"] = [

  // ==========================================
  // Welcome back (Pages 4–7)
  // ==========================================
  {
    id: "g5_s1_w",
    title: "Welcome back (أهلاً بعودتكم – ص 4–7)",
    vocab: [
      { en: "blonde", ar: "أشقر", ex: "She has blonde hair." },
      { en: "curly", ar: "مجعد", ex: "He has short curly hair." },
      { en: "straight", ar: "ناعم / أملس", ex: "She has long straight hair." },
      { en: "dark", ar: "داكن", ex: "He has dark hair and brown eyes." },
      { en: "tall", ar: "طويل", ex: "My brother is tall." },
      { en: "short", ar: "قصير", ex: "She is short." },
      { en: "clever", ar: "ذكي", ex: "Bo is a clever robot." },
      { en: "kind", ar: "لطيف / طيب", ex: "Hamed is very kind." },
      { en: "friendly", ar: "ودود", ex: "Our new friends are friendly." },
      { en: "lazy", ar: "كسول", ex: "Don't be lazy, do your homework!" },
      { en: "shy", ar: "خجول", ex: "She is a little shy." },
      { en: "confident", ar: "واثق من نفسه", ex: "He is confident when he speaks." }
    ],
    reading: [
      { en: "What does he look like? He has short dark hair.", ar: "كيف يبدو شكله؟ لديه شعر داكن قصير." },
      { en: "What is she like? She is very kind and clever.", ar: "كيف هي شخصيتها؟ هي لطيفة جداً وذكية." },
      { en: "Welcome back to the Discovery Team!", ar: "أهلاً بعودتكم إلى فريق الاستكشاف!" }
    ],
    grammar: {
      title: "الوصف الجسدي والشخصية (Appearance & Personality)",
      intro: "نستخدم (What does ... look like?) للسؤال عن الشكل الخارجي، و(What is ... like?) للسؤال عن الشخصية والطباع.",
      rules: [
        {
          heading: "1. السؤال عن الشكل (look like)",
          desc: "نجيب باستخدام (has / have) مع الشعر والعيون، أو (is / are) مع الطول والبنية.",
          example: "What does Katy look like? She has long blonde hair and she's tall."
        },
        {
          heading: "2. السؤال عن الشخصية (be like)",
          desc: "نجيب باستخدام (is / are) مع صفة شخصية مثل kind, clever, friendly.",
          example: "What's Hamed like? He's friendly and clever."
        }
      ]
    },
    builder: [
      { ar: "لديها شعر أشقر طويل.", en: "She has long blonde hair.", words: ["She", "has", "long", "blonde", "hair."] },
      { ar: "هو لطيف جداً وذكي.", en: "He is very kind and clever.", words: ["He", "is", "very", "kind", "and", "clever."] }
    ],
    quiz: [
      { q: "للسؤال عن شخصية صديقك نستخدم:", options: ["What does he look like?", "What is he like?", "Where does he live?"], correct: 1, exp: "نستخدم (What is he like?) للسؤال عن الشخصية." },
      { q: "ما عكس كلمة (tall)؟", options: ["kind", "short", "clever"], correct: 1, exp: "عكس tall (طويل) هو short (قصير)." }
    ],
    workbook: [
      { lesson: "Welcome – Grammar", task: "اختر الإجابة الصحيحة:", prompt: "What ______ your teacher look like?", answer: "does", tip: "مع المفرد (your teacher) نستخدم does." }
    ],
    pages: [
      {
        num: "4–7",
        title: "Welcome back – Characters & Discovery Team",
        explanation: "مراجعة شخصيات الفريق (Hamed, Katy, Millie, Bo)، الصفات الجسدية والشخصية، وطرق السؤال عنها.",
        content: "صفات المظهر: blonde, curly, straight, dark, tall, short.\nصفات الشخصية: clever, kind, friendly, lazy, shy, confident.",
        qa: [
          { q: "Who is Bo?", a: "Bo is the Discovery Team's friendly robot!" }
        ]
      }
    ]
  },

  // ==========================================
  // Unit 1: Free time (Pages 8–17)
  // ==========================================
  {
    id: "g5_s1_u1",
    title: "Unit 1: Free time (وقت الفراغ – ص 8–17)",
    vocab: [
      { en: "play chess", ar: "يلعب الشطرنج", ex: "I play chess on Fridays." },
      { en: "play board games", ar: "يلعب ألعاب الطاولة", ex: "We love playing board games." },
      { en: "do gymnastics", ar: "يمارس الجمباز", ex: "She does gymnastics twice a week." },
      { en: "do karate", ar: "يمارس الكاراتيه", ex: "He does karate after school." },
      { en: "play basketball", ar: "يلعب كرة السلة", ex: "They play basketball at the club." },
      { en: "play table tennis", ar: "يلعب تنس الطاولة", ex: "Let's play table tennis!" },
      { en: "do archery", ar: "يمارس الرماية بالقوس", ex: "I want to try archery." },
      { en: "go swimming", ar: "يذهب للسباحة", ex: "We go swimming in summer." },
      { en: "go cycling", ar: "يذهب لركوب الدراجة", ex: "He goes cycling in the park." },
      { en: "go skating", ar: "يذهب للتزلج", ex: "She goes skating on Saturdays." },
      { en: "bake a cake", ar: "يخبز كعكة", ex: "Mum is baking a cake." },
      { en: "read comics", ar: "يقرأ القصص المصورة", ex: "I read comics in my free time." },
      { en: "watch films", ar: "يشاهد الأفلام", ex: "We watch films at the weekend." },
      { en: "always", ar: "دائماً (100%)", ex: "I always brush my teeth." },
      { en: "usually", ar: "عادةً (80%)", ex: "I usually walk to school." },
      { en: "often", ar: "غالباً (60%)", ex: "I often play football." },
      { en: "sometimes", ar: "أحياناً (40%)", ex: "I sometimes read comics." },
      { en: "never", ar: "أبداً (0%)", ex: "I never watch TV late." }
    ],
    reading: [
      { en: "What are you doing at the moment? I'm playing chess.", ar: "ماذا تفعل في هذه اللحظة؟ أنا ألعب الشطرنج." },
      { en: "How often do you go swimming? Twice a week.", ar: "كم مرة تذهب للسباحة؟ مرتين في الأسبوع." },
      { en: "I love playing board games with my family.", ar: "أحب لعب ألعاب الطاولة مع عائلتي." }
    ],
    grammar: {
      title: "المضارع البسيط والمستمر (Present Simple vs. Continuous)",
      intro: "نستخدم المضارع البسيط للعادات والروتين (مع always, usually, often, sometimes, never)، والمضارع المستمر للأفعال التي تحدث الآن (now, at the moment).",
      rules: [
        {
          heading: "1. المضارع البسيط (Present simple)",
          desc: "مع (he/she/it) نضيف للفعل (-s/-es). نستخدم معه ظروف التكرار قبل الفعل الرئيسي وبعد (be).",
          example: "She usually goes cycling on Saturdays."
        },
        {
          heading: "2. المضارع المستمر (Present continuous)",
          desc: "يتكون من (am / is / are + verb-ing) للتعبير عن فعل يحدث الآن.",
          example: "They are playing table tennis at the moment."
        },
        {
          heading: "3. السؤال بـ (How often...?)",
          desc: "نسأل عن عدد المرات بـ (How often) ونجيب بـ (once / twice / three times a week).",
          example: "How often do you do karate? Twice a week."
        }
      ]
    },
    builder: [
      { ar: "أنا ألعب الشطرنج عادةً يوم الجمعة.", en: "I usually play chess on Friday.", words: ["I", "usually", "play", "chess", "on", "Friday."] },
      { ar: "هي تمارس الجمباز مرتين في الأسبوع.", en: "She does gymnastics twice a week.", words: ["She", "does", "gymnastics", "twice", "a", "week."] }
    ],
    quiz: [
      { q: "Look! Hamed ______ basketball right now.", options: ["plays", "is playing", "play"], correct: 1, exp: "كلمة (Look! / right now) تدل على المضارع المستمر (is playing)." },
      { q: "I go swimming ______ a week (on Monday and Thursday).", options: ["once", "twice", "never"], correct: 1, exp: "مرتين في الأسبوع تعني (twice a week)." }
    ],
    workbook: [
      { lesson: "Unit 1 – Grammar", task: "أكمل بالشكل الصحيح للفعل:", prompt: "She always ______ (read) comics in her free time.", answer: "reads", tip: "مع (always) والفاعل المفرد (she) نضيف (-s)." }
    ],
    pages: [
      {
        num: "8–11",
        title: "Unit 1 Vocabulary & Story",
        explanation: "أنشطة وقت الفراغ والرياضات: play للألعاب بالكرة أو الطاولة، do للرياضات الفردية، go للأنشطة المنتهية بـ -ing.",
        content: "• play: chess, board games, basketball, table tennis.\n• do: gymnastics, karate, archery.\n• go: swimming, cycling, skating.",
        qa: [
          { q: "When do we use (do) vs (go)?", a: "Use (do) for gymnastics/karate/archery and (go) for activities ending in -ing." }
        ]
      },
      {
        num: "12–17",
        title: "Grammar, Culture & Free time around the world",
        explanation: "تمارين المضارع البسيط والمستمر، السؤال بـ How often، وكيف يقضي الأطفال وقت فراغهم حول العالم.",
        content: "ظروف التكرار: always (100%) • usually (80%) • often (60%) • sometimes (40%) • never (0%).",
        qa: [
          { q: "How do you say 'مرة واحدة في الأسبوع' in English?", a: "Once a week." }
        ]
      }
    ]
  },

  // ==========================================
  // Unit 2: Then and now (Pages 18–27)
  // ==========================================
  {
    id: "g5_s1_u2",
    title: "Unit 2: Then and now (الماضي والحاضر – ص 18–27)",
    vocab: [
      { en: "computer", ar: "حاسوب", ex: "That computer was really big!" },
      { en: "keyboard", ar: "لوحة مفاتيح", ex: "Type on the keyboard." },
      { en: "mouse", ar: "فأرة الحاسوب", ex: "Click with the mouse." },
      { en: "tablet", ar: "جهاز لوحي (تابلت)", ex: "She studies on her tablet." },
      { en: "email", ar: "بريد إلكتروني", ex: "I can send an email." },
      { en: "letter", ar: "رسالة ورقية", ex: "People still wrote letters." },
      { en: "telephone", ar: "هاتف أرضي", ex: "Everyone had a telephone." },
      { en: "mobile phone", ar: "هاتف محمول", ex: "Now everyone has mobile phones." },
      { en: "smartwatch", ar: "ساعة ذكية", ex: "He wears a smartwatch." },
      { en: "carry", ar: "يحمل", ex: "Carry the other end to Hamed's house!" },
      { en: "call", ar: "يتصل", ex: "We can call each other!" },
      { en: "study", ar: "يدرس", ex: "He studies at his desk." },
      { en: "send an email", ar: "يرسل بريداً إلكترونياً", ex: "I thought sending an email was better." },
      { en: "post a letter", ar: "يرسل رسالة بالبريد", ex: "When I was eight, I could post a letter." },
      { en: "make a face", ar: "يُقلّد تعابير وجه مضحكة", ex: "When I was four, I could make a face." },
      { en: "tell a story", ar: "يروي قصة", ex: "When I was six, I could tell a story." },
      { en: "hold a pen", ar: "يمسك قلماً", ex: "When I was two, I could hold a big pen." },
      { en: "win a race", ar: "يفوز بسباق", ex: "She wants to win a race." },
      { en: "make a sandwich", ar: "يصنع شطيرة", ex: "I can make a sandwich." },
      { en: "tie a shoelace", ar: "يربط رباط الحذاء", ex: "I really couldn't tie a shoelace!" }
    ],
    reading: [
      { en: "Mum and Dad didn't have a tablet, but they had a computer.", ar: "لم يكن لدى أمي وأبي جهاز لوحي، لكن كان لديهما حاسوب." },
      { en: "When I was one, I could walk but I couldn't talk.", ar: "عندما كنت في عمر سنة، كنت أستطيع المشي لكنني لم أكن أستطيع الكلام." },
      { en: "I'd like some information about the Science Museum, please.", ar: "أودّ بعض المعلومات عن متحف العلوم، من فضلك." },
      { en: "Inside each piece of cardboard, there are a lot of triangles.", ar: "داخل كل قطعة كرتون، يوجد الكثير من المثلثات." }
    ],
    grammar: {
      title: "الماضي البسيط (Past simple) + (could / couldn't)",
      intro: "نستخدم الماضي البسيط للحديث عن التكنولوجيا والأنشطة في الماضي، و(could / couldn't) للحديث عن القدرة في الماضي.",
      rules: [
        {
          heading: "1. الماضي البسيط (Past simple)",
          desc: "للأفعال المنتظمة نضيف (-ed)، أما الشاذة فلها شكل خاص مثل (have → had, find → found, go → went, come → came).",
          example: "Did you have a phone ten years ago? Yes, we did! We had a phone in the house, but we didn't have a mobile phone."
        },
        {
          heading: "2. القدرة في الماضي (could / couldn't)",
          desc: "يأتي بعدهما الفعل مجرداً بدون إضافات.",
          example: "Could you talk when you were two? Yes, I could. / No, I couldn't."
        },
        {
          heading: "3. النطق واللاحقة (-tion)",
          desc: "تحويل بعض الأفعال إلى أسماء بإضافة (-tion).",
          example: "inform → information | describe → description"
        }
      ]
    },
    builder: [
      { ar: "ذلك الحاسوب كان كبيراً جداً!", en: "That computer was really big!", words: ["That", "computer", "was", "really", "big!"] },
      { ar: "هل كان لديك هاتف قبل عشر سنوات؟", en: "Did you have a phone ten years ago?", words: ["Did", "you", "have", "a", "phone", "ten", "years", "ago?"] }
    ],
    quiz: [
      { q: "اختر الفعل الصحيح: Thirty years ago, Ali's dad ______ on holiday to Aqaba.", options: ["go", "goes", "went"], correct: 2, exp: "الفعل الماضي من (go) هو (went)." },
      { q: "ما الاسم من الفعل (describe)؟", options: ["describer", "description", "describely"], correct: 1, exp: "describe → description بإضافة اللاحقة (-tion)." }
    ],
    workbook: [
      { lesson: "Unit 2 – Grammar", task: "أكمل بـ (could) أو (couldn't):", prompt: "When I was two, I ______ hold a pen, but I ______ write the number ten.", answer: "could / couldn't", tip: "تذكّر أن الفعل بعدهما يبقى مجرداً." }
    ],
    pages: [
      {
        num: "18–19",
        title: "Unit 2: Then and now – Vocabulary",
        explanation: "مفردات التكنولوجيا قديماً وحديثاً: حاسوب، لوحة مفاتيح، فأرة، تابلت، إيميل، رسالة، هاتف أرضي، جوال، ساعة ذكية.",
        content: "1. computer • 2. keyboard • 3. mouse • 4. tablet • 5. email • 6. letter • 7. telephone • 8. mobile phone • 9. smartwatch • 10. carry • 11. call • 12. study.",
        qa: [
          { q: "Activity 5 (Guessing game): I do homework on it. My mum works on it.", a: "A computer! (حاسوب)." }
        ]
      },
      {
        num: "20–21",
        title: "Story: The secret phone (الهاتف السري)",
        explanation: "يرى الأصدقاء صور والدي حامد في جرش قديماً ويقرأون عن أنبوب التحدث (speaking tube) فيخترعون هاتفاً سرياً بشيفرة خاصة.",
        content:
          "ترجمة القصة:\n" +
          "1–2. Look at these photos! Your mum and dad look so young! Were they in Jerash in those photos? — انظر إلى هذه الصور! والداك يبدوان صغيرين جداً! هل كانا في جرش؟\n" +
          "3. Mum and Dad didn't have a tablet, but they had a computer. You could send emails, but people still wrote letters. — لم يكن لديهما تابلت لكن كان لديهما حاسوب. كنت تستطيع إرسال إيميلات لكن الناس كانوا لا يزالون يكتبون الرسائل.\n" +
          "4–5. One hundred years ago, people in big houses used a speaking tube like a phone. — قبل مئة عام، استخدم الناس في البيوت الكبيرة أنبوب التحدث مثل الهاتف.\n" +
          "6–8. The children make a speaking tube with two cans and a hose (or string). — يصنع الأطفال أنبوب تحدث باستخدام علبتين وخرطوم (أو خيط).\n" +
          "9–10. Secret code: Ellohay atykay! Ellohay obay! Ellohay amedhay! = Hello Katy! Hello Bo! Hello Hamed!",
        qa: [
          { q: "Activity 4.1: Hamed's project is about...", a: "b — how things were different ten years ago." },
          { q: "Activity 4.2: Ten years ago, people sent...", a: "e — emails and letters." },
          { q: "Activity 4.3: 100 years ago, people in big houses...", a: "a — used speaking tubes to talk to each other." },
          { q: "Activity 4.4: Millie has an idea...", a: "c — for a secret Discovery Team code." },
          { q: "Activity 4.5: The children make a speaking tube...", a: "d — to go between their two houses." }
        ]
      },
      {
        num: "22–23",
        title: "Lesson 5 & 7 – Past simple & could/couldn't",
        explanation: "حل قصة والد علي في العقبة (ص 22) مع أغنية القدرة في الماضي (ص 23).",
        content:
          "تصريفات الأفعال في قصة علي (ص 22):\n" +
          "(1) was • (2) went • (3) went • (4) played • (5) ate • (6) went • (7) didn't go • (8) started • (9) was • (10) came.\n\n" +
          "أمثلة (could / couldn't – ص 23):\n" +
          "• When I was two, I could hold a big pen, but I couldn't write the number ten.\n" +
          "• When I was four, I could make a face, but I couldn't tie a shoelace!",
        qa: [
          { q: "Activity 1 (p.22): Tick (✓) the sentence in this picture.", a: "2. Mum and Dad didn't have a tablet, but they had a computer." }
        ]
      },
      {
        num: "24–25",
        title: "Lesson 9 & 10 – Culture (World Museums) & Asking for information",
        explanation: "نتعرف على متحف الأردن في عمّان، ومتحف شنغهاي للعلوم، ومتحف التاريخ الطبيعي في لندن، وكيفية طلب المعلومات بأدب.",
        content:
          "• The Jordan Museum (متحف الأردن): يقع في عمّان وهو أكبر متحف في الأردن، ويضم تماثيل أثرية يعود عمرها لنحو 9,000 عام!\n" +
          "• Shanghai Museum (متحف شنغهاي): يعرض التكنولوجيا الحديثة والاختراعات الصينية القديمة.\n" +
          "• Natural History Museum (متحف التاريخ الطبيعي في لندن): يضم ديناصور T-Rex وحوتاً أزرق وغرفة محاكاة للزلازل.\n\n" +
          "عبارات طلب المعلومات (p.25):\n" +
          "• I'd like some information about the Science Museum, please.\n" +
          "• What can you see and do there?\n" +
          "• What time does it open and close? It's open every day from 10 am until 6 pm.",
        qa: [
          { q: "Pronunciation (p.25): What suffix turns inform/describe into nouns?", a: "-tion (inform → information, describe → description)." }
        ]
      },
      {
        num: "26–27",
        title: "Lesson 11 & 12 – Reading (Cardboard) & Writing (Museum Report)",
        explanation: "مدونة مصطفى العلمية عن قوة الكرتون والمثلثات (ص 26) وتقرير كمال عن المتحف الوطني الأردني للفنون الجميلة (ص 27).",
        content:
          "حل مطابقة العناوين مع الفقرات (ص 26):\n" +
          "• a. Triangles everywhere → الفقرة 5\n" +
          "• b. Introduction → الفقرة 1\n" +
          "• c. Why cardboard is strong → الفقرة 4\n" +
          "• d. History of cardboard → الفقرة 2\n" +
          "• e. Cardboard today → الفقرة 3",
        qa: [
          { q: "Activity 3 (p.27): Where did Kamal go?", a: "He visited the Jordanian National Museum of Fine Arts in Amman." }
        ]
      }
    ]
  },

  // ==========================================
  // Bo's Learning Club 1 (Pages 28–31)
  // ==========================================
  {
    id: "g5_s1_lc1",
    title: "Learning Club 1: Hobbies & Planets (ص 28–31)",
    vocab: [
      { en: "build a robot", ar: "يبني روبوتاً", ex: "What about building a robot?" },
      { en: "make a rocket", ar: "يصنع صاروخاً", ex: "Let's make a rocket." },
      { en: "surface", ar: "سطح", ex: "Rocky planets have a hard surface." },
      { en: "core", ar: "لب / نواة الكوكب", ex: "The core is made of metal." },
      { en: "crater", ar: "فوهة بركانية أو نيزكية", ex: "There are craters on the surface." },
      { en: "gas", ar: "غاز", ex: "Jupiter is a gas giant." }
    ],
    reading: [
      { en: "Mercury, Venus, Earth and Mars are the four rocky planets.", ar: "عطارد والزهرة والأرض والمريخ هي الكواكب الصخرية الأربعة." },
      { en: "Jupiter, Saturn, Uranus and Neptune are gas giants.", ar: "المشتري وزحل وأورانوس ونبتون هي عمالقة غازية." }
    ],
    grammar: {
      title: "تقديم الاقتراحات (Making suggestions)",
      intro: "طرق اقتراح نشاط على صديقك:",
      rules: [
        { heading: "1. What about / How about + verb-ing?", desc: "يأتي بعدهما الفعل مضافاً إليه (ing).", example: "How about playing board games? / What about watching a film?" },
        { heading: "2. Shall we / Let's + verb?", desc: "يأتي بعدهما الفعل مجرداً.", example: "Shall we visit my granny? / Let's juggle!" }
      ]
    },
    builder: [
      { ar: "ماذا عن بناء روبوت؟", en: "What about building a robot?", words: ["What", "about", "building", "a", "robot?"] }
    ],
    quiz: [
      { q: "Are all the planets in our solar system rocky?", options: ["Yes, all 8", "No, only 4", "None of them"], correct: 1, exp: "فقط 4 كواكب صخرية: عطارد والزهرة والأرض والمريخ." }
    ],
    workbook: [],
    pages: [
      {
        num: "28–31",
        title: "Language booster 1 & Social Studies (Planets)",
        explanation: "حل تمارين الاقتراحات (ص 29) وأسئلة الكواكب الصخرية والغازية (ص 30–31).",
        content:
          "حل ص 29 (Activity 5): 1. b (playing) • 2. a (watching) • 3. b (visit) • 4. a (juggle).\n" +
          "حل ص 29 (Activity 6): 1. making • 2. How • 3. building • 4. that's • 5. Let's.\n" +
          "حل ص 30 (Activity 3): 1 → d • 2 → e • 3 → a • 4 → b • 5 → c.",
        qa: [
          { q: "Which planets are bigger, rocky planets or gas/ice giants?", a: "The gas and ice giants (Jupiter, Saturn, Uranus, Neptune) are bigger." }
        ]
      }
    ]
  },

  // ==========================================
  // Unit 3: Let's explore! (Pages 32–41)
  // ==========================================
  {
    id: "g5_s1_u3",
    title: "Unit 3: Let's explore! (هيا نستكشف! – ص 32–41)",
    vocab: [
      { en: "Sun", ar: "الشمس", ex: "The Sun is a big star." },
      { en: "Moon", ar: "القمر", ex: "The Moon goes round the Earth." },
      { en: "Earth", ar: "كوكب الأرض", ex: "We live on Earth." },
      { en: "planet", ar: "كوكب", ex: "Mars is a planet." },
      { en: "star", ar: "نجم", ex: "Stars shine at night." },
      { en: "solar system", ar: "النظام الشمسي", ex: "We made a model of the solar system." },
      { en: "telescope", ar: "تلسكوب", ex: "Look through the telescope." },
      { en: "comet", ar: "مذنب", ex: "It flies quickly and has a tail." },
      { en: "rocket", ar: "صاروخ", ex: "The rocket was very tall." },
      { en: "space station", ar: "محطة فضائية", ex: "Astronauts live on the ISS." },
      { en: "spacesuit", ar: "بدلة فضاء", ex: "They wear spacesuits for a spacewalk." },
      { en: "satellite", ar: "قمر صناعي", ex: "The ISS is a satellite." },
      { en: "a hundred", ar: "مئة (100)", ex: "One hundred." },
      { en: "five hundred", ar: "خمسمئة (500)", ex: "Five hundred." },
      { en: "a thousand", ar: "ألف (1,000)", ex: "One thousand." },
      { en: "ten thousand", ar: "عشرة آلاف (10,000)", ex: "Ten thousand." },
      { en: "a million", ar: "مليون (1,000,000)", ex: "One million." }
    ],
    reading: [
      { en: "I'll get him a present. I won't get him a book.", ar: "سأحضر له هدية. لن أحضر له كتاباً." },
      { en: "How deep is the Grand Canyon? It's 1,800 metres deep.", ar: "كم يبلغ عمق الأخدود العظيم؟ 1,800 متر." },
      { en: "The International Space Station (ISS) orbits the Earth once every 90 minutes.", ar: "تدور محطة الفضاء الدولية حول الأرض مرة كل 90 دقيقة." }
    ],
    grammar: {
      title: "المستقبل (will / won't) + السؤال بـ (How...?)",
      intro: "نستخدم (will / won't) للقرارات السريعة والخطط المستقبلية، و(How + صفة) للسؤال عن القياس.",
      rules: [
        { heading: "1. المستقبل بـ (will / won't)", desc: "يأتي بعدهما الفعل مجرداً. الكلمات الدالة: soon, later, tomorrow, this afternoon.", example: "I'll bake a rocket cake! / I won't buy the drinks." },
        { heading: "2. السؤال بـ (How...?)", desc: "نضع الصفة (deep / high / tall / long / far) بعد How.", example: "How far is the Moon from the Earth? About 384,400 kilometres." }
      ]
    },
    builder: [
      { ar: "سأحضر له هدية.", en: "I'll get him a present.", words: ["I'll", "get", "him", "a", "present."] },
      { ar: "لن أحضر له كتاباً.", en: "I won't get him a book.", words: ["I", "won't", "get", "him", "a", "book."] }
    ],
    quiz: [
      { q: "The ISS orbits the Earth once every ______ minutes.", options: ["30", "60", "90"], correct: 2, exp: "تدور المحطة حول الأرض مرة كل 90 دقيقة." },
      { q: "Astronauts need to exercise for ______ hours a day.", options: ["two", "five", "ten"], correct: 0, exp: "يحتاج رواد الفضاء للتمرن ساعتين يومياً." }
    ],
    workbook: [],
    pages: [
      {
        num: "32–35",
        title: "Unit 3 Vocabulary & Story: The science fair",
        explanation: "مفردات الفضاء وقصة معرض العلوم: ينكسر نموذج المجموعة الشمسية فيبتكر الفريق فكرة لتوضيح كيف ينظف رواد الفضاء أسنانهم في الفضاء.",
        content:
          "تصحيح الجمل الخاطئة (ص 35 – Activity 4):\n" +
          "1. There are two challenges for the Science Fair.\n" +
          "2. The children are making a model of the solar system.\n" +
          "3. The Moon is about 380,000 kilometres from the Earth.\n" +
          "4. Brushing your teeth in space is different from on Earth because everything floats away.\n" +
          "5. They use a bottle of water and a straw to get water, and hold the toothbrush.\n" +
          "6. The children work hard for the Science Fair.",
        qa: [
          { q: "Activity 5 (p.33): It flies very quickly. It's got a tail.", a: "A comet! (مذنب)." }
        ]
      },
      {
        num: "36–41",
        title: "Grammar, Big numbers, Stone circles & ISS",
        explanation: "الأرقام الكبيرة، دوائر الحجارة (Stonehenge)، طلب الانضمام للنادي، والحياة في محطة الفضاء الدولية (ص 40).",
        content:
          "حل ص 40 (Activity 3 – ISS):\n" +
          "1. The International Space Station is a satellite with astronauts on it.\n" +
          "2. The astronauts do experiments every day to find out more about space.\n" +
          "3. For a spacewalk they need to wear spacesuits.\n" +
          "4. Exercise is very important for astronauts because their muscles get weak in space.",
        qa: [
          { q: "What is the blog post on page 41 about?", a: "Food in space (طعام رواد الفضاء في أكياس بدون فتات)." }
        ]
      }
    ]
  },

  // ==========================================
  // Unit 4: Off to the shops (Pages 42–51)
  // ==========================================
  {
    id: "g5_s1_u4",
    title: "Unit 4: Off to the shops (إلى المتاجر – ص 42–51)",
    vocab: [
      { en: "butcher's", ar: "محل الجزارة", ex: "Buy meat at the butcher's." },
      { en: "greengrocer's", ar: "محل الخضار والفواكه", ex: "I love the apples from the greengrocer's!" },
      { en: "fishmonger's", ar: "محل الأسماك", ex: "Buy fresh fish at the fishmonger's." },
      { en: "pharmacy", ar: "صيدلية", ex: "It's a shop where you can buy medicine." },
      { en: "newsagent's", ar: "محل الصحف", ex: "Buy magazines at the newsagent's." },
      { en: "jeweller's", ar: "محل مجوهرات", ex: "Buy a necklace at the jeweller's." },
      { en: "sports shop", ar: "محل رياضة", ex: "Buy trainers at the sports shop." },
      { en: "gift shop", ar: "محل هدايا", ex: "Buy a present at the gift shop." },
      { en: "phone shop", ar: "محل هواتف", ex: "Buy a phone case at the phone shop." },
      { en: "corner shop", ar: "بقالة الحي", ex: "Corner shops sell food and drinks." },
      { en: "shoe shop", ar: "محل أحذية", ex: "Buy shoes at the shoe shop." },
      { en: "toy shop", ar: "محل ألعاب", ex: "Buy toys at the toy shop." },
      { en: "money box", ar: "حصّالة", ex: "Put coins in your money box." },
      { en: "save", ar: "يدّخر", ex: "I have to save some money." },
      { en: "spend", ar: "ينفق", ex: "I have to spend my birthday money." },
      { en: "purse", ar: "محفظة نسائية", ex: "She took out her purse." },
      { en: "wallet", ar: "محفظة رجالية", ex: "He keeps money in his wallet." }
    ],
    reading: [
      { en: "It's the man who we saw earlier.", ar: "إنه الرجل الذي رأيناه سابقاً." },
      { en: "That's the phone case which my mum wants.", ar: "هذا غطاء الهاتف الذي تريده أمي." },
      { en: "We're in the shop where my brother works.", ar: "نحن في المتجر الذي يعمل فيه أخي." },
      { en: "How much is it? It's fifteen dinars and fifty piastres.", ar: "كم سعره؟ إنه 15 ديناراً و50 قرشاً." }
    ],
    grammar: {
      title: "ضمائر الوصل (who / which / where) + (have to)",
      intro: "نربط الجمل باستخدام (who للعاقل، which للأشياء، where للمكان)، ونعبر عن الضرورة بـ (have to / has to).",
      rules: [
        { heading: "1. ضمائر الوصل (Relative clauses)", desc: "who للأشخاص | which للأشياء | where للأماكن.", example: "That's the shop where I buy all my shoes." },
        { heading: "2. الضرورة (have to / don't have to)", desc: "يأتي بعدها الفعل مجرداً.", example: "He has to save money. / I don't have to buy it now." },
        { heading: "3. النطق واللاحقة (-ment)", desc: "pay → payment | encourage → encouragement.", example: "I have coins for the payment." }
      ]
    },
    builder: [
      { ar: "إنه الرجل الذي رأيناه سابقاً.", en: "It's the man who we saw earlier.", words: ["It's", "the", "man", "who", "we", "saw", "earlier."] }
    ],
    quiz: [
      { q: "This is Sharp's Shoes. It's the shop ______ I buy all my shoes.", options: ["who", "which", "where"], correct: 2, exp: "مع الأماكن (the shop) نستخدم (where)." },
      { q: "Amer likes magazines ______ are about space.", options: ["who", "which", "where"], correct: 1, exp: "مع الأشياء (magazines) نستخدم (which)." }
    ],
    workbook: [],
    pages: [
      {
        num: "42–46",
        title: "Shops, Story (Stop, thief!) & Relative clauses",
        explanation: "أسماء المتاجر وقصة إيقاف اللص في متجر الهواتف وحل تمرين ضمائر الوصل (ص 46).",
        content:
          "ترتيب أحداث القصة (ص 45 – Activity 4): e → a → b → f → d → c.\n" +
          "حل تمرين ضمائر الوصل (ص 46 – Activity 3): 1. who • 2. where • 3. who • 4. which • 5. where.",
        qa: [
          { q: "What is an escalator?", a: "It's a machine which carries you upstairs and downstairs." }
        ]
      },
      {
        num: "47–51",
        title: "Money, Corner shops, Asking for a price & Summary",
        explanation: "المصطلحات المالية، أسماء بقالات الحي حول العالم، السؤال عن السعر، وملخص قصة طارق.",
        content:
          "• Asking for a price (p.49): How much is it? It's fifteen dinars and fifty piastres (15.50).\n" +
          "• Best summary (p.50 – Activity 3): الإجابة الصحيحة هي (a) لأنها تذكر المحققة التي أمسكت باللصوص.\n" +
          "• What does Mariam like to buy from the greengrocer's (p.51)? Apples and pears.",
        qa: [
          { q: "What is a corner shop called in Australia and New Zealand?", a: "A milk bar (Australia) and a dairy (New Zealand)." }
        ]
      }
    ]
  },

  // ==========================================
  // Bo's Learning Club 2 & Festivals (Pages 52–57)
  // ==========================================
  {
    id: "g5_s1_lc2",
    title: "Learning Club 2 & Festivals (ص 52–57)",
    vocab: [
      { en: "carbohydrates", ar: "كربوهيدرات (تعطي طاقة)", ex: "Potatoes and bread have carbohydrates." },
      { en: "proteins", ar: "بروتينات (للنمو)", ex: "Beans and peas have proteins." },
      { en: "vitamins and minerals", ar: "فيتامينات ومعادن", ex: "Spinach gives us vitamins and minerals." },
      { en: "fats", ar: "دهون (تبقينا دافئين)", ex: "Olive oil and nuts are fats." }
    ],
    reading: [
      { en: "Eating food from plants keeps us healthy!", ar: "تناول الطعام من النباتات يبقينا بصحة جيدة!" },
      { en: "World Water Day is on 22nd March.", ar: "يصادف اليوم العالمي للمياه في 22 آذار/مارس." }
    ],
    grammar: {
      title: "المقارنة بالظروف (Adverbs comparison)",
      intro: "نستخدم (more + ظرف + than) للمقارنة بين حركة الحيوانات.",
      rules: [
        { heading: "مثال", desc: "A rabbit hops more easily than a panda.", example: "A turtle swims more slowly than a dolphin." }
      ]
    },
    builder: [],
    quiz: [
      { q: "When is Harvest Festival?", options: ["September", "March", "January"], correct: 0, exp: "يُحتفل بعيد الحصاد في شهر أيلول (September)." }
    ],
    workbook: [],
    pages: [
      {
        num: "52–57",
        title: "Animals, Healthy Plants, Harvest Festival & World Water Day",
        explanation: "حل تمارين ص 53 و54 و56 و57 بالكامل.",
        content:
          "• حل ص 53 (True/False): 1. False (a turtle swims more slowly) • 2. True • 3. False.\n" +
          "• حل ص 54 (Check 3): 1. vitamins and minerals • 2. carbohydrates • 3. wheat • 4. proteins • 5. spinach.\n" +
          "• حل ص 55 (fats): nuts, olive oil.\n" +
          "• حل ص 56 (Harvest Festival): September — share food with the community.\n" +
          "• حل ص 57 (World Water Day): 22nd March — clean running water — raised over 200 dinars.",
        qa: [
          { q: "What did Farid's school sell on World Water Day?", a: "Blue cakes and reusable water bottles." }
        ]
      }
    ]
  }
];
