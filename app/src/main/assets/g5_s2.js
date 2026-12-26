window.CURRICULUM.g5_s2 = [
    {
        id: "g5_s2_u1",
        title: "الوحدة 1: الأطعمة والصحة (Food & Health)",
        vocab: [
            { en: "Healthy", ar: "صحي", ph: "/ˈhelθi/", ex: "Fruit and vegetables are healthy foods." },
            { en: "Delicious", ar: "لذيذ", ph: "/dɪˈlɪʃəs/", ex: "My mother makes delicious soup." },
            { en: "Breakfast", ar: "وجبة الفطور", ph: "/ˈbrekfəst/", ex: "I eat eggs for breakfast every day." },
            { en: "Exercise", ar: "تمارين رياضية / يتمرن", ph: "/ˈeksəsaɪz/", ex: "We should do exercise every morning." },
            { en: "Energy", ar: "طاقة", ph: "/ˈenədʒi/", ex: "Healthy food gives us energy." },
            { en: "Water", ar: "ماء", ph: "/ˈwɔːtə/", ex: "Drink plenty of water every day." }
        ],
        reading: [
            { en: "You should eat fruit and vegetables to stay healthy.", ar: "يجب أن تأكل الفواكه والخضروات لتبقى بصحة جيدة." },
            { en: "There are some apples in the kitchen.", ar: "توجد بعض التفاحات في المطبخ." },
            { en: "Is there any milk in the fridge?", ar: "هل يوجد أي حليب في الثلاجة؟" }
        ],
        grammar: {
            title: "المعدود وغير المعدود (some / any)",
            intro: "نستخدم <code>some</code> و <code>any</code> للحديث عن الكميات مع الأسماء المعدودة (جمع) وغير المعدودة.",
            rules: [
                {
                    heading: "1. كلمة some (بعض):",
                    desc: "نستخدمها في <b>الجملة المثبتة</b>.",
                    example: "There are <b>some</b> oranges. / I have <b>some</b> water."
                },
                {
                    heading: "2. كلمة any (أي):",
                    desc: "نستخدمها في <b>السؤال</b> و<b>النفي</b>.",
                    example: "Do you have <b>any</b> milk? / There isn't <b>any</b> bread."
                }
            ]
        },
        builder: [
            {
                ar: "توجد بعض التفاحات في المطبخ.",
                en: "There are some apples in the kitchen.",
                words: ["There", "are", "some", "apples", "in", "the", "kitchen."]
            },
            {
                ar: "الطعام الصحي يعطينا الطاقة.",
                en: "Healthy food gives us energy.",
                words: ["Healthy", "food", "gives", "us", "energy."]
            }
        ],
        quiz: [
            {
                q: "1. There are ________ bananas on the table.",
                options: ["some", "any", "a"],
                correct: 0,
                exp: "الجملة مثبتة، لذلك نستخدم (some)."
            },
            {
                q: "2. Is there ________ juice in the bottle?",
                options: ["some", "any", "many"],
                correct: 1,
                exp: "هذا سؤال، لذلك نستخدم (any)."
            },
            {
                q: "3. ما معنى كلمة Healthy؟",
                options: ["لذيذ", "صحي", "سريع"],
                correct: 1,
                exp: "Healthy تعني صحي."
            }
        ]
    },
    {
        id: "g5_s2_u2",
        title: "الوحدة 2: الاتجاهات والأماكن في المدينة",
        vocab: [
            { en: "Street", ar: "شارع", ph: "/striːt/", ex: "The bakery is on the main street." },
            { en: "Left", ar: "يسار", ph: "/left/", ex: "Turn left at the corner." },
            { en: "Right", ar: "يمين", ph: "/raɪt/", ex: "The park is on your right." },
            { en: "Opposite", ar: "مقابل / قبالة", ph: "/ˈɒpəzɪt/", ex: "The mosque is opposite the school." },
            { en: "Between", ar: "بين", ph: "/bɪˈtwiːn/", ex: "The bank is between the shop and the cafe." },
            { en: "Straight", ar: "بشكل مستقيم", ph: "/streɪt/", ex: "Go straight ahead." }
        ],
        reading: [
            { en: "Go straight ahead and turn right.", ar: "امشِ بشكل مستقيم ثم انعطف يميناً." },
            { en: "The school is opposite the big park.", ar: "المدرسة تقع مقابل الحديقة الكبيرة." },
            { en: "The library is between the museum and the post office.", ar: "المكتبة بين المتحف ومكتب البريد." }
        ],
        grammar: {
            title: "حروف الجر للمكان والأمر (Prepositions & Imperatives)",
            intro: "لوصف مكان مبنى نستخدم حروف الجر (<code>next to, opposite, between</code>)، ولإعطاء الاتجاهات نبدأ الجملة بفعل الأمر.",
            rules: [
                {
                    heading: "1. فعل الأمر للاتجاهات:",
                    desc: "نبدأ بالفعل المجرد مباشرة بدون فاعل.",
                    example: "<b>Go</b> straight. / <b>Turn</b> left."
                },
                {
                    heading: "2. الفرق بين opposite و between:",
                    desc: "<code>opposite</code> (مقابل شيء واحد)، و <code>between</code> (بين شيئين مع <code>and</code>).",
                    example: "It is <b>between</b> the bank <b>and</b> the shop."
                }
            ]
        },
        builder: [
            {
                ar: "امشِ بشكل مستقيم ثم انعطف يميناً.",
                en: "Go straight and turn right.",
                words: ["Go", "straight", "and", "turn", "right."]
            },
            {
                ar: "المدرسة تقع مقابل الحديقة.",
                en: "The school is opposite the park.",
                words: ["The", "school", "is", "opposite", "the", "park."]
            }
        ],
        quiz: [
            {
                q: "1. The cafe is ________ the library and the bank.",
                options: ["opposite", "between", "left"],
                correct: 1,
                exp: "وجود شيئين مع كلمة (and) يتطلب استخدام (between)."
            },
            {
                q: "2. ________ left at the traffic lights.",
                options: ["Turn", "Turning", "Turned"],
                correct: 0,
                exp: "في جملة الأمر للاتجاهات نستخدم الفعل المجرد (Turn)."
            }
        ]
    },
    {
        id: "g5_s2_u3",
        title: "الوحدة 3: الطقس والفصول الأربعة (Weather & Seasons)",
        vocab: [
            { en: "Spring", ar: "الربيع", ph: "/sprɪŋ/", ex: "Flowers grow in spring." },
            { en: "Summer", ar: "الصيف", ph: "/ˈsʌmə/", ex: "Summer is hot and sunny in Jordan." },
            { en: "Autumn", ar: "الخريف (إنجليزي بريطاني)", ph: "/ˈɔːtəm/", ex: "Leaves fall in autumn." },
            { en: "Winter", ar: "الشتاء", ph: "/ˈwɪntə/", ex: "It sometimes snows in winter." },
            { en: "Cloudy", ar: "غائم", ph: "/ˈklaʊdi/", ex: "The sky is cloudy today." },
            { en: "Windy", ar: "عاصف / فيه رياح", ph: "/ˈwɪndi/", ex: "It is very windy outside." }
        ],
        reading: [
            { en: "In spring, the weather is warm and sunny.", ar: "في فصل الربيع، يكون الطقس دافئاً ومشمساً." },
            { en: "It will be cloudy tomorrow morning.", ar: "سيكون الطقس غائماً صباح الغد." },
            { en: "We wear coats in winter because it is cold.", ar: "نرتدي المعاطف في الشتاء لأنه بارد." }
        ],
        grammar: {
            title: "المستقبل البسيط باستخدام (will)",
            intro: "نستخدم <code>will</code> للتنبؤ بالطقس أو الحديث عن أحداث في المستقبل.",
            rules: [
                {
                    heading: "التكوين الثابت:",
                    desc: "الفاعل + <code>will</code> (أو النفي <code>won't</code>) + الفعل المجرد.",
                    example: "It <b>will be</b> sunny tomorrow. / It <b>won't rain</b> today."
                }
            ]
        },
        builder: [
            {
                ar: "سيكون الطقس غائماً غداً.",
                en: "It will be cloudy tomorrow.",
                words: ["It", "will", "be", "cloudy", "tomorrow."]
            },
            {
                ar: "في الربيع يكون الطقس دافئاً.",
                en: "In spring the weather is warm.",
                words: ["In", "spring", "the", "weather", "is", "warm."]
            }
        ],
        quiz: [
            {
                q: "1. Tomorrow it ________ be sunny and warm.",
                options: ["will", "was", "is"],
                correct: 0,
                exp: "كلمة Tomorrow تدل على المستقبل، فنستخدم (will + الفعل المجرد)."
            },
            {
                q: "2. ما هي الكلمة البريطانية لفصل الخريف؟",
                options: ["Spring", "Autumn", "Winter"],
                correct: 1,
                exp: "في الإنجليزية البريطانية نستخدم Autumn بمعنى الخريف."
            }
        ]
    },
    {
        id: "g5_s2_u4",
        title: "الوحدة 4: قواعد السلوك والبيئة (Rules & Environment)",
        vocab: [
            { en: "Rubbish", ar: "قمامة / نفايات (إنجليزي بريطاني)", ph: "/ˈrʌbɪʃ/", ex: "Put your rubbish in the bin." },
            { en: "Bin", ar: "سلة المهملات", ph: "/bɪn/", ex: "There is a green bin near the gate." },
            { en: "Clean", ar: "نظيف / ينظف", ph: "/kliːn/", ex: "Keep our classroom clean." },
            { en: "Quiet", ar: "هادئ", ph: "/ˈkwaɪət/", ex: "Be quiet in the library." },
            { en: "Safe", ar: "آمن", ph: "/seɪf/", ex: "Look left and right to cross safely." },
            { en: "Plant", ar: "يزرع / نبتة", ph: "/plɑːnt/", ex: "Let's plant trees in the garden." }
        ],
        reading: [
            { en: "You must put your rubbish in the bin.", ar: "يجب عليك أن تضع قمامتك في سلة المهملات." },
            { en: "You mustn't shout in the library.", ar: "يُمنع الصراخ في المكتبة." },
            { en: "We must keep our school clean and green.", ar: "يجب أن نحافظ على مدرستنا نظيفة وخضراء." }
        ],
        grammar: {
            title: "الإلزام والمنع (must / mustn't)",
            intro: "نستخدم <code>must</code> لقاعدة واجبة، و <code>mustn't</code> لشيء ممنوع فعله.",
            rules: [
                {
                    heading: "القاعدة الثابتة:",
                    desc: "الفاعل + <code>must / mustn't</code> + الفعل <b>المجرد</b> (بدون s أو ing أو ed).",
                    example: "You <b>must listen</b> to the teacher. / You <b>mustn't drop</b> rubbish."
                }
            ]
        },
        builder: [
            {
                ar: "يجب أن تضع القمامة في السلة.",
                en: "You must put rubbish in the bin.",
                words: ["You", "must", "put", "rubbish", "in", "the", "bin."]
            },
            {
                ar: "لا يجب أن تصرخ في المكتبة.",
                en: "You mustn't shout in the library.",
                words: ["You", "mustn't", "shout", "in", "the", "library."]
            }
        ],
        quiz: [
            {
                q: "1. You ________ be quiet in the library.",
                options: ["must", "mustn't", "don't"],
                correct: 0,
                exp: "الهدوء في المكتبة قاعدة واجبة، فنستخدم (must)."
            },
            {
                q: "2. You mustn't ________ rubbish on the ground.",
                options: ["throw", "throws", "throwing"],
                correct: 0,
                exp: "بعد mustn't يأتي الفعل مجرداً دائماً (throw)."
            }
        ]
    }
];
