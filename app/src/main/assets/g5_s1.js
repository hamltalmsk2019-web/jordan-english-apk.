window.CURRICULUM.g5_s1 = [
    {
        id: "g5_s1_welcome",
        title: "Welcome back (الوحدة التمهيدية: العودة للمدرسة)",
        vocab: [
            { en: "Before", ar: "قبل", ph: "/bɪˈfɔː/", ex: "I have a shower before I go to school." },
            { en: "After", ar: "بعد", ph: "/ˈɑːftə/", ex: "After I do my homework, I watch TV." },
            { en: "When", ar: "عندما", ph: "/wen/", ex: "When Jameela gets home, she plays with her cat." },
            { en: "Brush", ar: "يمشط / يفرّش", ph: "/brʌʃ/", ex: "Before I go to school, I brush my hair." },
            { en: "Curly", ar: "مجعد (للشعر)", ph: "/ˈkɜːli/", ex: "She's got long, dark, curly hair." },
            { en: "Planner", ar: "مخطط / جدول أسبوعي", ph: "/ˈplænə/", ex: "Look at the weekly planner." }
        ],
        reading: [
            { en: "I have a shower before I go to school.", ar: "أستحم قبل أن أذهب إلى المدرسة." },
            { en: "When Jameela gets home, she plays with her cat.", ar: "عندما تصل جميلة إلى البيت، تلعب مع قطتها." },
            { en: "After Raed and his family have dinner, they watch TV.", ar: "بعد أن يتناول رائد وعائلته العشاء، يشاهدون التلفاز." },
            { en: "She's got long, dark, curly hair.", ar: "لديها شعر طويل، داكن، ومجعد." }
        ],
        grammar: {
            title: "روابط الوقت (before / after / when) ووصف الشعر",
            intro: "نستخدم <code>before</code> (قبل)، <code>after</code> (بعد)، و <code>when</code> (عندما) لربط حدثين في الجملة. وعند وصف الشعر، نبدأ دائماً بالطول (<code>long / short</code>) أولاً.",
            rules: [
                {
                    heading: "1. روابط الوقت:",
                    desc: "يمكن وضع الرابط في بداية الجملة (مع فاصلة في الوسط) أو في وسط الجملة.",
                    example: "<b>Before</b> I go swimming, I have a shower. / Dad makes dinner <b>when</b> Granny arrives."
                },
                {
                    heading: "2. ترتيب صفات الشعر:",
                    desc: "الطول (<code>long/short</code>) ← اللون (<code>dark</code>) ← الشكل (<code>curly</code>).",
                    example: "She's got <b>long, dark, curly</b> hair."
                }
            ]
        },
        builder: [
            {
                ar: "أستحم قبل أن أذهب إلى المدرسة.",
                en: "I have a shower before I go to school.",
                words: ["I", "have", "a", "shower", "before", "I", "go", "to", "school."]
            },
            {
                ar: "بعد أن أعمل واجبي أشاهد التلفاز.",
                en: "After I do my homework I watch TV.",
                words: ["After", "I", "do", "my", "homework", "I", "watch", "TV."]
            }
        ],
        quiz: [
            {
                q: "1. ________ I go to school, I brush my hair.",
                options: ["Before", "After", "Curly"],
                correct: 0,
                exp: "نمشط شعرنا (قبل) الذهاب إلى المدرسة، فنستخدم Before."
            },
            {
                q: "2. When you talk about hair, always say ________ first.",
                options: ["colour (اللون)", "long / short (الطول)", "curly (الشكل)"],
                correct: 1,
                exp: "القاعدة في الكتاب تؤكد أننا نبدأ دائماً بـ long/short عند وصف الشعر."
            }
        ]
    },
    {
        id: "g5_s1_u1",
        title: "Unit 1: Talent show (عرض المواهب)",
        vocab: [
            { en: "Shy", ar: "خجول", ph: "/ʃaɪ/", ex: "My little sister is a bit shy." },
            { en: "Confident", ar: "واثق من نفسه", ph: "/ˈkɒnfɪdənt/", ex: "She is very confident on stage." },
            { en: "Lazy", ar: "كسول", ph: "/ˈleɪzi/", ex: "Don't be lazy; do your homework!" },
            { en: "Hard-working", ar: "مجتهد / مثابر", ph: "/ˌhɑːdˈwɜːkɪŋ/", ex: "A doctor needs to be kind and hard-working." },
            { en: "Friendly", ar: "ودود", ph: "/ˈfrendli/", ex: "Our new neighbours are very friendly." },
            { en: "Cheerful", ar: "مبهج / بشوش", ph: "/ˈtʃɪəfəl/", ex: "He always has a cheerful smile." },
            { en: "Kind", ar: "لطيف / عطوف", ph: "/kaɪnd/", ex: "Be kind to your friends." },
            { en: "Quiet", ar: "هادئ", ph: "/ˈkwaɪət/", ex: "The classroom is very quiet today." },
            { en: "Polite", ar: "مهذب", ph: "/pəˈlaɪt/", ex: "It is important to be polite." },
            { en: "Rude", ar: "وقح / غير مهذب", ph: "/ruːd/", ex: "Never be rude to others." },
            { en: "Tidy", ar: "مرتب", ph: "/ˈtaɪdi/", ex: "Keep your desk tidy." },
            { en: "Untidy", ar: "غير مرتب", ph: "/ʌnˈtaɪdi/", ex: "His room is untidy." },
            { en: "Count", ar: "يعدّ", ph: "/kaʊnt/", ex: "I can count to 100 in English." },
            { en: "Spell", ar: "يتهجى", ph: "/spel/", ex: "Can you spell your name?" },
            { en: "Do experiments", ar: "يُجري تجارب علمية", ph: "/duː ɪkˈsperɪmənts/", ex: "We do experiments in Science Club." },
            { en: "Bake a cake", ar: "يخبز كعكة", ph: "/beɪk ə keɪk/", ex: "Mum can bake a delicious cake." },
            { en: "Throw a ball", ar: "يرمي الكرة", ph: "/θrəʊ ə bɔːl/", ex: "Throw the ball to me!" },
            { en: "Fix toys", ar: "يصلح الألعاب", ph: "/fɪks tɔɪz/", ex: "He is good at fixing toys." },
            { en: "Juggle", ar: "يتلاعب بالكرات في الهواء", ph: "/ˈdʒʌɡəl/", ex: "You're good at juggling." },
            { en: "Make a pizza", ar: "يصنع بيتزا", ph: "/meɪk ə ˈpiːtsə/", ex: "Let's make a pizza for dinner." }
        ],
        reading: [
            { en: "She's great at performing poems!", ar: "هي رائعة في إلقاء القصائد!" },
            { en: "She's very confident. She's more confident than I am!", ar: "هي واثقة جداً من نفسها. إنها أكثر ثقة مني!" },
            { en: "I need to be kind and hard-working.", ar: "أحتاج أن أكون لطيفاً ومجتهداً." },
            { en: "You're good at juggling!", ar: "أنت بارع في التلاعب بالكرات!" },
            { en: "Notice the prefix un- changes the meaning to the opposite: untidy, unfriendly, unhappy, unlucky, unwell, unsafe.", ar: "لاحظ أن البادئة (-un) تغير المعنى إلى العكس: غير مرتب، غير ودود، غير سعيد، سيء الحظ، غير بخير، غير آمن." }
        ],
        grammar: {
            title: "المقارنة والتفضيل (Comparative & Superlative) + البادئة un-",
            intro: "في هذه الوحدة نتعلم كيف نقارن بين الصفات القصيرة والطويلة (مثل <code>confident</code>)، وكذلك كيف نحول الصفة إلى عكسها بإضافة <code>un-</code>.",
            rules: [
                {
                    heading: "1. الصفات الطويلة (أكثر من مقطع):",
                    desc: "في المقارنة نضع <code>more</code> قبل الصفة و <code>than</code> بعدها.",
                    example: "She is <b>more confident than</b> I am."
                },
                {
                    heading: "2. البادئة (un-) للنفي (النطق والإملاء):",
                    desc: "تُضاف لبداية الصفة لتعطي المعنى العكسي.",
                    example: "tidy → <b>untidy</b> | friendly → <b>unfriendly</b> | happy → <b>unhappy</b> | lucky → <b>unlucky</b> | well → <b>unwell</b> | safe → <b>unsafe</b>"
                }
            ]
        },
        builder: [
            {
                ar: "هي أكثر ثقة مني.",
                en: "She is more confident than I am.",
                words: ["She", "is", "more", "confident", "than", "I", "am."]
            },
            {
                ar: "أنت بارع في التلاعب بالكرات.",
                en: "You are good at juggling.",
                words: ["You", "are", "good", "at", "juggling."]
            },
            {
                ar: "أحتاج أن أكون لطيفاً ومجتهداً.",
                en: "I need to be kind and hard-working.",
                words: ["I", "need", "to", "be", "kind", "and", "hard-working."]
            }
        ],
        quiz: [
            {
                q: "1. She is ________ confident than I am.",
                options: ["more", "most", "er"],
                correct: 0,
                exp: "كلمة confident صفة طويلة، وفي المقارنة مع than نستخدم (more)."
            },
            {
                q: "2. ما هو عكس كلمة Friendly؟",
                options: ["Tidy", "Unfriendly", "Cheerful"],
                correct: 1,
                exp: "إضافة البادئة (-un) إلى friendly تعطي عكس المعنى: unfriendly."
            },
            {
                q: "3. I need to be kind and ________ to be a doctor.",
                options: ["lazy", "rude", "hard-working"],
                correct: 2,
                exp: "الطبيب يحتاج أن يكون لطيفاً ومجتهداً (hard-working)."
            }
        ]
    },
    {
        id: "g5_s1_u2",
        title: "Unit 2: Then and now (قديماً وحديثاً)",
        vocab: [
            { en: "Computer", ar: "حاسوب", ph: "/kəmˈpjuːtə/", ex: "We use a computer to study." },
            { en: "Keyboard", ar: "لوحة مفاتيح", ph: "/ˈkiːbɔːd/", ex: "Type the words on the keyboard." },
            { en: "Mouse", ar: "فأرة الحاسوب", ph: "/maʊs/", ex: "Click the icon with the mouse." },
            { en: "Tablet", ar: "جهاز لوحي (تابلت)", ph: "/ˈtæblət/", ex: "She reads e-books on her tablet." },
            { en: "E-mail", ar: "بريد إلكتروني", ph: "/ˈiːmeɪl/", ex: "I sent an e-mail to my teacher." },
            { en: "Letter", ar: "رسالة ورقية", ph: "/ˈletə/", ex: "In the past, people wrote letters." },
            { en: "Telephone", ar: "هاتف أرضي", ph: "/ˈtelɪfəʊn/", ex: "They used an old telephone." },
            { en: "Mobile phone", ar: "هاتف محمول", ph: "/ˈməʊbaɪl fəʊn/", ex: "My dad has a new mobile phone." },
            { en: "Call a friend", ar: "يتصل بصديق", ph: "/kɔːl ə frend/", ex: "I can call a friend on the phone." },
            { en: "Hold a pen", ar: "يمسك قلماً", ph: "/həʊld ə pen/", ex: "When I was four, I couldn't hold a pen." },
            { en: "Ride a bike", ar: "يركب دراجة", ph: "/raɪd ə baɪk/", ex: "Now I can ride a bike easily." },
            { en: "Post a letter", ar: "يرسل رسالة بالبريد", ph: "/pəʊst ə ˈletə/", ex: "Grandpa used to post a letter." }
        ],
        reading: [
            { en: "In the past, people didn't have mobile phones or tablets.", ar: "في الماضي، لم يكن لدى الناس هواتف محمولة أو أجهزة لوحية." },
            { en: "When I was five, I couldn't send an e-mail.", ar: "عندما كنت في الخامسة، لم أكن أستطيع إرسال بريد إلكتروني." },
            { en: "My grandfather wrote letters and posted them.", ar: "جدي كان يكتب الرسائل الورقية ويرسلها بالبريد." },
            { en: "Now we can call a friend and use the internet easily.", ar: "الآن يمكننا الاتصال بصديق واستخدام الإنترنت بسهولة." }
        ],
        grammar: {
            title: "الماضي البسيط (Past Simple) و (could / couldn't)",
            intro: "نستخدم الماضي البسيط للحديث عن أحداث انتهت في الماضي، ونستخدم <code>could</code> (استطاع) و <code>couldn't</code> (لم يستطع) للحديث عن القدرة في الماضي.",
            rules: [
                {
                    heading: "1. الماضي البسيط (الأفعال المنتظمة وغير المنتظمة):",
                    desc: "للأفعال المنتظمة نضيف <code>ed</code>، بينما غير المنتظمة تتغير (مثل <code>write → wrote</code>، <code>send → sent</code>). وفي النفي نستخدم <code>didn't + الفعل المجرد</code>.",
                    example: "People <b>wrote</b> letters. / They <b>didn't have</b> computers."
                },
                {
                    heading: "2. القدرة في الماضي (could / couldn't):",
                    desc: "يتبعها دائماً الفعل <b>مجرداً</b> بدون أي إضافة.",
                    example: "When I was four, I <b>couldn't read</b>. / Now I <b>can read</b>."
                }
            ]
        },
        builder: [
            {
                ar: "في الماضي لم يكن لدى الناس هواتف محمولة.",
                en: "In the past people didn't have mobile phones.",
                words: ["In", "the", "past", "people", "didn't", "have", "mobile", "phones."]
            },
            {
                ar: "عندما كنت في الخامسة لم أكن أستطيع إرسال بريد إلكتروني.",
                en: "When I was five I couldn't send an e-mail.",
                words: ["When", "I", "was", "five", "I", "couldn't", "send", "an", "e-mail."]
            },
            {
                ar: "جدي كتب رسائل ورقية.",
                en: "My grandfather wrote letters.",
                words: ["My", "grandfather", "wrote", "letters."]
            }
        ],
        quiz: [
            {
                q: "1. When I was three, I ________ ride a bike.",
                options: ["can", "couldn't", "didn't"],
                correct: 1,
                exp: "للحديث عن عدم القدرة في الماضي نستخدم (couldn't + الفعل المجرد)."
            },
            {
                q: "2. In the past, people ________ have tablets.",
                options: ["didn't", "don't", "aren't"],
                correct: 0,
                exp: "نفي الفعل الأساسي (have) في الماضي البسيط يكون بـ (didn't + الفعل المجرد)."
            },
            {
                q: "3. ما هو الفعل الماضي الصحيح من (write)؟",
                options: ["writed", "wrote", "writing"],
                correct: 1,
                exp: "الفعل write غير منتظم وماضيه هو (wrote)."
            }
        ]
    },
    {
        id: "g5_s1_u3",
        title: "Unit 3: Let's explore! (هيا نستكشف!)",
        vocab: [
            { en: "Planet", ar: "كوكب", ph: "/ˈplænɪt/", ex: "Earth is our home planet." },
            { en: "Solar system", ar: "المجموعة الشمسية", ph: "/ˈsəʊlə ˈsɪstəm/", ex: "There are eight planets in the solar system." },
            { en: "Moon", ar: "قمر", ph: "/muːn/", ex: "The moon shines brightly at night." },
            { en: "Sun", ar: "الشمس", ph: "/sʌn/", ex: "The sun gives us light and heat." },
            { en: "Astronaut", ar: "رائد فضاء", ph: "/ˈæstrənɔːt/", ex: "The astronaut floated in space." },
            { en: "Space station", ar: "محطة فضاء", ph: "/speɪs ˈsteɪʃən/", ex: "Astronauts live on the space station." },
            { en: "Telescope", ar: "تلسكوب / مقراب", ph: "/ˈtelɪskəʊp/", ex: "I look at the stars with a telescope." },
            { en: "Rocket", ar: "صاروخ", ph: "/ˈrɒkɪt/", ex: "The rocket launched into space." },
            { en: "Comet", ar: "مذنب", ph: "/ˈkɒmɪt/", ex: "We saw a bright comet in the sky." },
            { en: "Star", ar: "نجم", ph: "/stɑː/", ex: "There are billions of stars." }
        ],
        reading: [
            { en: "Astronauts will travel to Mars in the future.", ar: "سيسافر رواد الفضاء إلى المريخ في المستقبل." },
            { en: "We won't live on the moon tomorrow, but maybe one day!", ar: "لن نعيش على القمر غداً، ولكن ربما يوماً ما!" },
            { en: "How far is the moon from Earth?", ar: "كم يبعد القمر عن الأرض؟" },
            { en: "We can see the planets clearly with a big telescope.", ar: "يمكننا رؤية الكواكب بوضوح باستخدام تلسكوب كبير." }
        ],
        grammar: {
            title: "المستقبل البسيط (will / won't) والسؤال بـ (How)",
            intro: "نستخدم <code>will</code> (سوف) و <code>won't</code> (لن) للتوقع والحديث عن المستقبل، ونستخدم <code>How + صفة</code> للسؤال عن المسافة أو الطول.",
            rules: [
                {
                    heading: "1. المستقبل (will / won't):",
                    desc: "الفاعل + <code>will / won't</code> + الفعل <b>المجرد</b> دائماً.",
                    example: "She <b>will travel</b> to space. / They <b>won't go</b> by car."
                },
                {
                    heading: "2. السؤال عن المسافة والقياس:",
                    desc: "<code>How far</code> (كم المسافة/البعد)، <code>How big</code> (كم الحجم)، <code>How fast</code> (كم السرعة).",
                    example: "<b>How far</b> is the Earth from the Sun?"
                }
            ]
        },
        builder: [
            {
                ar: "سيسافر رواد الفضاء إلى المريخ في المستقبل.",
                en: "Astronauts will travel to Mars in the future.",
                words: ["Astronauts", "will", "travel", "to", "Mars", "in", "the", "future."]
            },
            {
                ar: "كم يبعد القمر عن الأرض؟",
                en: "How far is the moon from Earth?",
                words: ["How", "far", "is", "the", "moon", "from", "Earth?"]
            },
            {
                ar: "يمكننا رؤية الكواكب باستخدام تلسكوب.",
                en: "We can see the planets with a telescope.",
                words: ["We", "can", "see", "the", "planets", "with", "a", "telescope."]
            }
        ],
        quiz: [
            {
                q: "1. In the future, people ________ travel to other planets.",
                options: ["will", "did", "were"],
                correct: 0,
                exp: "عبارة In the future تدل على المستقبل فنستخدم (will + الفعل المجرد)."
            },
            {
                q: "2. ________ far is the moon from Earth?",
                options: ["What", "How", "Where"],
                correct: 1,
                exp: "للسؤال عن المسافة والبعد نستخدم (How far)."
            },
            {
                q: "3. ما معنى كلمة Astronaut؟",
                options: ["مذنب", "رائد فضاء", "كوكب"],
                correct: 1,
                exp: "Astronaut تعني رائد فضاء."
            }
        ]
    },
    {
        id: "g5_s1_u4",
        title: "Unit 4: Off to the shops (ذاهبون إلى التسوق)",
        vocab: [
            { en: "Bakery", ar: "مخبز", ph: "/ˈbeɪkəri/", ex: "We buy fresh bread at the bakery." },
            { en: "Bookshop", ar: "مكتبة (لبيع الكتب)", ph: "/ˈbʊkʃɒp/", ex: "I bought a storybook at the bookshop." },
            { en: "Butcher's", ar: "محل جزارة", ph: "/ˈbʊtʃəz/", ex: "Mum went to the butcher's to buy meat." },
            { en: "Chemist's", ar: "صيدلية (إنجليزي بريطاني)", ph: "/ˈkemɪsts/", ex: "You can get medicine at the chemist's." },
            { en: "Greengrocer's", ar: "محل خضار وفواكه", ph: "/ˈɡriːnɡrəʊsəz/", ex: "We buy apples at the greengrocer's." },
            { en: "Newsagent's", ar: "كشك/محل صحف ومجلات", ph: "/ˈnjuːzeɪdʒənts/", ex: "Dad buys a newspaper at the newsagent's." },
            { en: "Toy shop", ar: "متجر ألعاب", ph: "/tɔɪ ʃɒp/", ex: "The children love the toy shop." },
            { en: "Supermarket", ar: "سوبرماركت / متجر كبير", ph: "/ˈsuːpəmɑːkɪt/", ex: "We buy food at the supermarket." },
            { en: "Money box", ar: "حصالة نقود", ph: "/ˈmʌni bɒks/", ex: "I save coins in my money box." },
            { en: "Customer", ar: "زبون", ph: "/ˈkʌstəmə/", ex: "The customer paid for the bread." }
        ],
        reading: [
            { en: "This is the bookshop where I bought my favourite story.", ar: "هذا هو متجر الكتب الذي اشتريتُ منه قصتي المفضلة." },
            { en: "A baker is the person who works in a bakery.", ar: "الخباز هو الشخص الذي يعمل في المخبز." },
            { en: "We have to buy some fruit at the greengrocer's.", ar: "علينا أن نشتري بعض الفاكهة من محل الخضار والفواكه." },
            { en: "You can get medicine from the chemist's.", ar: "يمكنك الحصول على الدواء من الصيدلية." }
        ],
        grammar: {
            title: "ضمائر الوصل (who / which / where) و (have to)",
            intro: "في هذه الوحدة نتعلم كيف نعرّف الأشخاص والأشياء والأماكن باستخدام ضمائر الوصل، بالإضافة إلى التعبير عن الضرورة.",
            rules: [
                {
                    heading: "1. ضمائر الوصل (Relative Pronouns):",
                    desc: "<code>who</code> (للأشخاص)، <code>which</code> (للأشياء)، و <code>where</code> (للأماكن).",
                    example: "The shop <b>where</b> we buy bread is the bakery. / The man <b>who</b> sells meat is the butcher."
                },
                {
                    heading: "2. الضرورة (have to / has to):",
                    desc: "الفاعل + <code>have to / has to</code> + الفعل <b>المجرد</b>.",
                    example: "I <b>have to go</b> to the chemist's. / She <b>has to save</b> money."
                }
            ]
        },
        builder: [
            {
                ar: "الخباز هو الشخص الذي يعمل في المخبز.",
                en: "A baker is the person who works in a bakery.",
                words: ["A", "baker", "is", "the", "person", "who", "works", "in", "a", "bakery."]
            },
            {
                ar: "هذا هو المتجر الذي نشتري منه الفاكهة.",
                en: "This is the shop where we buy fruit.",
                words: ["This", "is", "the", "shop", "where", "we", "buy", "fruit."]
            },
            {
                ar: "نحن نشتري الخبز الطازج من المخبز.",
                en: "We buy fresh bread at the bakery.",
                words: ["We", "buy", "fresh", "bread", "at", "the", "bakery."]
            }
        ],
        quiz: [
            {
                q: "1. A bakery is the place ________ you can buy bread.",
                options: ["who", "which", "where"],
                correct: 2,
                exp: "كلمة place / bakery تدل على مكان، لذلك نستخدم ضمير الوصل (where)."
            },
            {
                q: "2. Where do you go to buy medicine?",
                options: ["Butcher's", "Chemist's", "Toy shop"],
                correct: 1,
                exp: "نشتري الدواء (medicine) من الصيدلية (Chemist's)."
            },
            {
                q: "3. He ________ to go to the supermarket today.",
                options: ["have", "has", "is"],
                correct: 1,
                exp: "مع الضمير المفرد (He) نستخدم (has to)."
            }
        ]
    }
];
