window.CURRICULUM.g5_s1 = [
    {
        id: "g5_s1_u1",
        title: "الوحدة 1: العادات والروتين اليومي",
        vocab: [
            { en: "Library", ar: "مكتبة", ph: "/ˈlaɪbrəri/", ex: "I read books in the school library." },
            { en: "Favourite", ar: "مفضّل (إملاء بريطاني بحرف u)", ph: "/ˈfeɪvərɪt/", ex: "My favourite subject is English." },
            { en: "Always", ar: "دائماً (100%)", ph: "/ˈɔːlweɪz/", ex: "I always brush my teeth before bed." },
            { en: "Usually", ar: "عادةً (80%)", ph: "/ˈjuːʒuəli/", ex: "He usually goes to school by bus." },
            { en: "Sometimes", ar: "أحياناً (50%)", ph: "/ˈsʌmtaɪmz/", ex: "We sometimes play football in the park." },
            { en: "Never", ar: "أبداً (0%)", ph: "/ˈnevə/", ex: "She never wakes up late." },
            { en: "Weekend", ar: "عطلة نهاية الأسبوع", ph: "/ˌwiːkˈend/", ex: "We visit our grandparents at the weekend." },
            { en: "Timetable", ar: "جدول الحصص", ph: "/ˈtaɪmteɪbəl/", ex: "Check your school timetable for Monday." }
        ],
        reading: [
            { en: "I always go to the school library on Monday.", ar: "أنا أذهب دائماً إلى مكتبة المدرسة يوم الإثنين." },
            { en: "My favourite subject is English.", ar: "مادتي المفضلة هي اللغة الإنجليزية." },
            { en: "She usually helps her mother in the kitchen.", ar: "هي عادةً تساعد والدتها في المطبخ." },
            { en: "He never forgets to do his homework.", ar: "هو لا ينسى أبداً أن يحل واجبه المنزلي." }
        ],
        grammar: {
            title: "المضارع البسيط (Present Simple) مع ظروف التكرار",
            intro: "نستخدم ظروف التكرار (always, usually, sometimes, never) لنخبر عن عدد مرات فعل الشيء. مكانها يكون قبل الفعل الأساسي.",
            rules: [
                {
                    heading: "1. مع المفرد (He / She / It):",
                    desc: "نضيف حرف <code>s</code> أو <code>es</code> إلى نهاية الفعل.",
                    example: "She always <b>reads</b> books. / He usually <b>goes</b> by bus."
                },
                {
                    heading: "2. مع الجمع والمتكلم (I / We / You / They):",
                    desc: "يبقى الفعل كما هو <b>بدون</b> أي إضافة.",
                    example: "I usually <b>read</b> books. / We sometimes <b>play</b> outside."
                }
            ]
        },
        builder: [
            {
                ar: "مادتي المفضلة هي اللغة الإنجليزية.",
                en: "My favourite subject is English.",
                words: ["My", "favourite", "subject", "is", "English."]
            },
            {
                ar: "هو يذهب عادةً إلى المدرسة بالحافلة.",
                en: "He usually goes to school by bus.",
                words: ["He", "usually", "goes", "to", "school", "by", "bus."]
            },
            {
                ar: "هي لا تنسى أبداً واجبها المنزلي.",
                en: "She never forgets her homework.",
                words: ["She", "never", "forgets", "her", "homework."]
            }
        ],
        quiz: [
            {
                q: "1. He usually ________ to school by bus.",
                options: ["go", "goes", "going"],
                correct: 1,
                exp: "لأن الفاعل (He) مفرد، نضيف (es) للفعل (go) في المضارع البسيط."
            },
            {
                q: "2. ما معنى كلمة Library؟",
                options: ["ملعب", "مكتبة", "جدول حصص"],
                correct: 1,
                exp: "Library تعني مكتبة نقرأ فيها الكتب."
            },
            {
                q: "3. صح أم خطأ: We always visits our grandmother on Friday.",
                options: ["صح", "خطأ"],
                correct: 1,
                exp: "خطأ! مع الضمير (We) لا نضيف (s) للفعل. الصحيح: We always visit."
            },
            {
                q: "4. أي كلمة مكتوبة بالإملاء البريطاني الصحيح؟",
                options: ["Favorite", "Favourite", "Faverit"],
                correct: 1,
                exp: "في المنهاج الأردني (الإنجليزية البريطانية) نكتب Favourite بحرف u."
            }
        ]
    },
    {
        id: "g5_s1_u2",
        title: "الوحدة 2: العمل والمهن (Jobs)",
        vocab: [
            { en: "Doctor", ar: "طبيب", ph: "/ˈdɒktə/", ex: "A doctor works in a hospital." },
            { en: "Teacher", ar: "معلم / معلمة", ph: "/ˈtiːtʃə/", ex: "Our teacher helps us learn English." },
            { en: "Pilot", ar: "طيار", ph: "/ˈpaɪlət/", ex: "A pilot flies a plane." },
            { en: "Chef", ar: "طاهٍ / شيف", ph: "/ʃef/", ex: "The chef cooks delicious food." },
            { en: "Hospital", ar: "مستشفى", ph: "/ˈhɒspɪtəl/", ex: "She works in a big hospital." },
            { en: "Help", ar: "يساعد", ph: "/help/", ex: "I help my parents at home." }
        ],
        reading: [
            { en: "My uncle is a pilot and he flies to many countries.", ar: "عمي طيار وهو يسافر بالطائرة إلى العديد من الدول." },
            { en: "A doctor helps sick people in the hospital.", ar: "الطبيب يساعد المرضى في المستشفى." },
            { en: "The teacher is explaining the lesson right now.", ar: "المعلم يشرح الدرس في هذه اللحظة." }
        ],
        grammar: {
            title: "المضارع المستمر (Present Continuous)",
            intro: "نستخدم المضارع المستمر للتحدث عن شيء يحدث <b>الآن</b> في لحظة الكلام (مع كلمات مثل now, right now, look).",
            rules: [
                {
                    heading: "1. التكوين:",
                    desc: "الفاعل + <code>am / is / are</code> + الفعل مضافاً إليه <code>ing</code>.",
                    example: "I <b>am reading</b>. / She <b>is cooking</b>. / They <b>are playing</b>."
                },
                {
                    heading: "2. التوزيع:",
                    desc: "<code>I → am</code> | <code>He, She, It → is</code> | <code>You, We, They → are</code>.",
                    example: "Look! The pilot <b>is flying</b> the plane."
                }
            ]
        },
        builder: [
            {
                ar: "الطبيب يعمل في المستشفى.",
                en: "A doctor works in a hospital.",
                words: ["A", "doctor", "works", "in", "a", "hospital."]
            },
            {
                ar: "المعلم يشرح الدرس الآن.",
                en: "The teacher is explaining the lesson now.",
                words: ["The", "teacher", "is", "explaining", "the", "lesson", "now."]
            }
        ],
        quiz: [
            {
                q: "1. Look! The chef ________ delicious food now.",
                options: ["cook", "is cooking", "cooks"],
                correct: 1,
                exp: "وجود كلمة Look و now يدل على المضارع المستمر (is + ing)."
            },
            {
                q: "2. من هو الشخص الذي يعمل في Hospital؟",
                options: ["Pilot", "Doctor", "Teacher"],
                correct: 1,
                exp: "Doctor (الطبيب) يعمل في Hospital (المستشفى)."
            },
            {
                q: "3. They ________ playing football right now.",
                options: ["is", "am", "are"],
                correct: 2,
                exp: "الضمير (They) جمع، لذلك نستخدم معه (are)."
            }
        ]
    },
    {
        id: "g5_s1_u3",
        title: "الوحدة 3: الحيوانات والطبيعة (Animals & Nature)",
        vocab: [
            { en: "Desert", ar: "صحراء", ph: "/ˈdezət/", ex: "Camels live in the desert." },
            { en: "Forest", ar: "غابة", ph: "/ˈfɒrɪst/", ex: "Many birds live in the forest." },
            { en: "Camel", ar: "جمل", ph: "/ˈkæməl/", ex: "The camel is strong and patient." },
            { en: "Fast", ar: "سريع", ph: "/fɑːst/", ex: "The cheetah is faster than the lion." },
            { en: "Strong", ar: "قوي", ph: "/strɒŋ/", ex: "Elephants are very strong animals." },
            { en: "Protect", ar: "يحمي", ph: "/prəˈtekt/", ex: "We must protect wild animals." }
        ],
        reading: [
            { en: "A camel is bigger than a fox.", ar: "الجمل أكبر من الثعلب." },
            { en: "We should protect the trees in the forest.", ar: "يجب أن نحمي الأشجار في الغابة." },
            { en: "The desert is hotter than the mountains.", ar: "الصحراء أشد حرارة من الجبال." }
        ],
        grammar: {
            title: "المقارنة (Comparatives)",
            intro: "نستخدم المقارنة لنقارن بين شيئين أو حيوانين اثنين.",
            rules: [
                {
                    heading: "1. الصفات القصيرة:",
                    desc: "نضيف <code>er</code> لنهاية الصفة ثم نضع كلمة <code>than</code>.",
                    example: "fast → <b>faster than</b> / big → <b>bigger than</b>."
                },
                {
                    heading: "2. الصفات الطويلة:",
                    desc: "نضع <code>more</code> قبل الصفة ثم <code>than</code> بعدها.",
                    example: "dangerous → <b>more dangerous than</b>."
                }
            ]
        },
        builder: [
            {
                ar: "الجمل أكبر من الثعلب.",
                en: "A camel is bigger than a fox.",
                words: ["A", "camel", "is", "bigger", "than", "a", "fox."]
            },
            {
                ar: "يجب أن نحمي الحيوانات البرية.",
                en: "We must protect wild animals.",
                words: ["We", "must", "protect", "wild", "animals."]
            }
        ],
        quiz: [
            {
                q: "1. The desert is ________ than the forest.",
                options: ["hot", "hotter", "hottest"],
                correct: 1,
                exp: "لأننا نقارن بين شيئين مع وجود than نستخدم الصفة + er."
            },
            {
                q: "2. ما معنى كلمة Protect؟",
                options: ["يدمر", "يحمي", "يسافر"],
                correct: 1,
                exp: "Protect تعني يحمي."
            }
        ]
    },
    {
        id: "g5_s1_u4",
        title: "الوحدة 4: في الماضي (In the Past)",
        vocab: [
            { en: "Museum", ar: "متحف", ph: "/mjuːˈziːəm/", ex: "We visited the museum yesterday." },
            { en: "Yesterday", ar: "أمس / البارحة", ph: "/ˈjestədeɪ/", ex: "It was rainy yesterday." },
            { en: "Ancient", ar: "قديم جداً / أثري", ph: "/ˈeɪnʃənt/", ex: "Petra is an ancient city in Jordan." },
            { en: "Bridge", ar: "جسر", ph: "/brɪdʒ/", ex: "They walked across the old bridge." },
            { en: "Visit", ar: "يزور", ph: "/ˈvɪzɪt/", ex: "We visited Jerash last week." },
            { en: "Enjoy", ar: "يستمتع", ph: "/ɪnˈdʒɔɪ/", ex: "I enjoyed the school trip." }
        ],
        reading: [
            { en: "Yesterday, we visited the museum in Amman.", ar: "أمس، زرنا المتحف في عمّان." },
            { en: "Petra is an ancient and beautiful city.", ar: "البتراء مدينة أثرية وجميلة." },
            { en: "The weather was sunny last Friday.", ar: "كان الطقس مشمساً يوم الجمعة الماضي." }
        ],
        grammar: {
            title: "الماضي البسيط (Past Simple) – الأفعال المنتظمة و Was/Were",
            intro: "نستخدم الماضي البسيط لحدث انتهى في الماضي (مع كلمات مثل yesterday, last week, ago).",
            rules: [
                {
                    heading: "1. الأفعال المنتظمة:",
                    desc: "نضيف <code>ed</code> لنهاية الفعل.",
                    example: "visit → <b>visited</b> / play → <b>played</b> / enjoy → <b>enjoyed</b>."
                },
                {
                    heading: "2. فعل الكينونة في الماضي (was / were):",
                    desc: "مع المفرد (<code>I, He, She, It</code>) نستخدم <code>was</code>، ومع الجمع (<code>You, We, They</code>) نستخدم <code>were</code>.",
                    example: "It <b>was</b> sunny. / We <b>were</b> happy."
                }
            ]
        },
        builder: [
            {
                ar: "البتراء مدينة أثرية وجميلة.",
                en: "Petra is an ancient and beautiful city.",
                words: ["Petra", "is", "an", "ancient", "and", "beautiful", "city."]
            },
            {
                ar: "أمس زرنا المتحف.",
                en: "Yesterday we visited the museum.",
                words: ["Yesterday", "we", "visited", "the", "museum."]
            }
        ],
        quiz: [
            {
                q: "1. Yesterday, I ________ my grandmother.",
                options: ["visit", "visited", "visiting"],
                correct: 1,
                exp: "كلمة Yesterday تدل على الماضي، لذلك نضيف (ed) للفعل."
            },
            {
                q: "2. We ________ very happy on the trip last week.",
                options: ["was", "were", "are"],
                correct: 1,
                exp: "الفاعل (We) جمع في الماضي، فنستخدم معه (were)."
            }
        ]
    }
];
