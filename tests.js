const TESTS_DATA = {
  test1: {
    id: "test1",
    title: "الاختبار الأول: الوحدة 3 (السفر والمطار) + التوسعة",
    description: "40 سؤالاً تغطي قواعد ومفردات Unit 3 (ص 22–31) وأفكار Water for Life (ص 42–47).",
    questions: [
      {
        id: "t1-1",
        type: "single",
        tag: "Time Clauses",
        prompt: "When the bus _____, we will get on.",
        options: ["arrives", "will arrive", "arriving", "arrive"],
        correct: 0,
        explanation: "بعد (When) في جملة زمنية تتحدث عن المستقبل نستخدم المضارع البسيط، ولأن (the bus) مفرد نضيف (s) للفعل ليصبح (arrives)."
      },
      {
        id: "t1-2",
        type: "single",
        tag: "Time Clauses",
        prompt: "I will call you as soon as I _____ at the airport.",
        options: ["will arrive", "arrive", "arrived", "arriving"],
        correct: 1,
        explanation: "بعد أداة الزمن (as soon as) نستخدم المضارع البسيط مع المستقبل، ومع الفاعل (I) يكون الفعل في المصدر (arrive)."
      },
      {
        id: "t1-3",
        type: "single",
        tag: "Time Clauses",
        prompt: "Before Ali _____ to London, he will pack his suitcase.",
        options: ["travel", "will travel", "travels", "is travel"],
        correct: 2,
        explanation: "في الجملة الزمنية بعد (Before)، نستخدم المضارع البسيط، وبما أن الفاعل (Ali) مفرد نختار (travels)."
      },
      {
        id: "t1-4",
        type: "single",
        tag: "Time Clauses",
        prompt: "We will wait at the gate until the plane _____.",
        options: ["lands", "will land", "landed", "landing"],
        correct: 0,
        explanation: "بعد (until) عندما تشير الجملة للمستقبل نستخدم المضارع البسيط: (the plane) مفرد لذا نختار (lands)."
      },
      {
        id: "t1-5",
        type: "single",
        tag: "Time Clauses",
        prompt: "After they check in, they _____ through security.",
        options: ["go", "will go", "went", "going"],
        correct: 1,
        explanation: "الجملة الأولى بعد (After) مضارع بسيط، لذا جملة النتيجة الرئيسية تكون في المستقبل (will go)."
      },
      {
        id: "t1-6",
        type: "single",
        tag: "Present Progressive (Future)",
        prompt: "What _____ you doing tomorrow afternoon?",
        options: ["do", "will", "are", "is"],
        correct: 2,
        explanation: "للسؤال عن ترتيب مستقبلي مؤكد (tomorrow afternoon) بالمضارع المستمر مع (you) نستخدم (are + doing)."
      },
      {
        id: "t1-7",
        type: "single",
        tag: "Present Progressive (Future)",
        prompt: "My uncle _____ to Jeddah next Friday. He already bought the ticket.",
        options: ["is flying", "fly", "flew", "flying"],
        correct: 0,
        explanation: "بما أن الترتيب مؤكد (اشترى التذكرة بالفعل) ويوجد موعد محدد (next Friday)، نستخدم المضارع المستمر للمستقبل (is flying)."
      },
      {
        id: "t1-8",
        type: "single",
        tag: "Present Progressive (Future)",
        prompt: "We _____ staying at a hotel tonight; we're staying at my cousin's house.",
        options: ["don't", "aren't", "isn't", "won't to"],
        correct: 1,
        explanation: "نفي المضارع المستمر للمستقبل مع (We) هو (aren't + V-ing)."
      },
      {
        id: "t1-9",
        type: "single",
        tag: "Future (Will / Going to)",
        prompt: "Look at those dark clouds! It _____ rain soon.",
        options: ["is going to", "going to", "will to", "is go to"],
        correct: 0,
        explanation: "نستخدم (is going to) للتوقع المبني على دليل واضح أمامنا (الغيوم الداكنة)."
      },
      {
        id: "t1-10",
        type: "single",
        tag: "Future (Will / Going to)",
        prompt: "The suitcase looks heavy! Wait, I _____ help you carry it.",
        options: ["going to", "will", "am", "was"],
        correct: 1,
        explanation: "للعرض والقرار السريع لحظة الكلام نستخدم (will)."
      },
      {
        id: "t1-11",
        type: "single",
        tag: "Future (Will / Going to)",
        prompt: "Are you going _____ your grandparents during the vacation?",
        options: ["visit", "visiting", "to visit", "visited"],
        correct: 2,
        explanation: "التركيب الصحيح هو (be going to + الفعل في المصدر)، لذا ينقصنا (to visit)."
      },
      {
        id: "t1-12",
        type: "single",
        tag: "Future (Will / Going to)",
        prompt: "Probably, the flight _____ on time.",
        options: ["will arrive", "will arrives", "will arriving", "is arrive"],
        correct: 0,
        explanation: "بعد (will) يأتي الفعل في المصدر دائماً بدون أي إضافات (arrive)."
      },
      {
        id: "t1-13",
        type: "single",
        tag: "Infinitive of Purpose",
        prompt: "He went to the airport early _____ his flight.",
        options: ["catch", "for catch", "to catch", "catching"],
        correct: 2,
        explanation: "مصدر الغرض (Infinitive of Purpose) يتكون من (to + الفعل في المصدر) لبيان السبب."
      },
      {
        id: "t1-14",
        type: "single",
        tag: "Infinitive of Purpose",
        prompt: "Why did you call the airline? — _____ confirm my seat number.",
        options: ["To", "For", "Because", "So"],
        correct: 0,
        explanation: "عندما نجيب عن سؤال (Why?) بمصدر فعل (confirm) نستخدم (To + المصدر)."
      },
      {
        id: "t1-15",
        type: "single",
        tag: "Infinitive of Purpose",
        prompt: "She brought a small bottle in order to _____ liquids safely.",
        options: ["carries", "carrying", "carried", "carry"],
        correct: 3,
        explanation: "بعد (in order to) يأتي الفعل في المصدر دائماً (carry)."
      },
      {
        id: "t1-16",
        type: "single",
        tag: "Prepositions of Movement",
        prompt: "Passengers must walk _____ the security gate before boarding.",
        options: ["through", "between", "on", "under"],
        correct: 0,
        explanation: "حرف الجر (through) يعني المرور عبر/من خلال بوابة أو نقطة تفتيش أو نفق."
      },
      {
        id: "t1-17",
        type: "single",
        tag: "Prepositions of Movement",
        prompt: "When the taxi arrived, they got _____ the car and drove to the airport.",
        options: ["into", "across", "over", "between"],
        correct: 0,
        explanation: "(get into) تعني الدخول إلى داخل السيارة."
      },
      {
        id: "t1-18",
        type: "single",
        tag: "Prepositions of Movement",
        prompt: "Be careful when you walk _____ the busy street.",
        options: ["into", "across", "out of", "inside"],
        correct: 1,
        explanation: "(walk across) تعني عبور الشارع أو الجسر من جانب إلى آخر."
      },
      {
        id: "t1-19",
        type: "single",
        tag: "Prepositions of Movement",
        prompt: "The airplane flew high _____ the snowy mountains.",
        options: ["over", "into", "between", "down"],
        correct: 0,
        explanation: "(over) تعني فوق (تحلق الطائرة فوق الجبال)."
      },
      {
        id: "t1-20",
        type: "single",
        tag: "Prepositions of Movement",
        prompt: "Take your luggage and get _____ the bus at the next stop.",
        options: ["into", "out of", "through", "up"],
        correct: 1,
        explanation: "(out of) تعني الخروج من داخل المركبة."
      },
      {
        id: "t1-21",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "You need a _____ to get onto the airplane. It shows your seat and gate number.",
        options: ["boarding pass", "glacier", "parsley", "suitcase"],
        correct: 0,
        explanation: "(boarding pass) هي بطاقة صعود الطائرة التي توضح رقم المقعد والبوابة."
      },
      {
        id: "t1-22",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "Put a _____ on your suitcase so it doesn't get lost.",
        options: ["baggage tag", "vaccination", "desert", "recipe"],
        correct: 0,
        explanation: "(baggage tag) هي بطاقة تعريف الأمتعة التي يوضع عليها الاسم والمعلومات."
      },
      {
        id: "t1-23",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "Our flight is _____ for two hours because of the heavy fog.",
        options: ["delayed", "irrigated", "preserved", "cooked"],
        correct: 0,
        explanation: "(delayed) تعني متأخر عن موعده بسبب الضباب."
      },
      {
        id: "t1-24",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "Some countries require a _____ before you can enter them.",
        options: ["visa", "spoon", "glacier", "aisle"],
        correct: 0,
        explanation: "(visa) تعني تأشيرة الدخول الرسمية للدولة."
      },
      {
        id: "t1-25",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "A small bag that you take with you inside the airplane cabin is a _____.",
        options: ["carry-on bag", "departure board", "passport", "reservoir"],
        correct: 0,
        explanation: "(carry-on bag) هي حقيبة اليد التي يحملها المسافر معه داخل المقصورة."
      },
      {
        id: "t1-26",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "Adults must show valid _____ such as a passport or national ID at the airport.",
        options: ["photo identification", "ingredient", "drought", "onion"],
        correct: 0,
        explanation: "(photo identification) تعني بطاقة هوية رسمية تحمل صورة شخصية."
      },
      {
        id: "t1-27",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "Before traveling to certain tropical countries, doctors recommend getting a _____.",
        options: ["vaccination", "suitcase", "loaf", "glacier"],
        correct: 0,
        explanation: "(vaccination) تعني التطعيم أو اللقاح الطبي."
      },
      {
        id: "t1-28",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "All _____ like perfume and shampoo must be in small containers in carry-on bags.",
        options: ["liquids", "gates", "passports", "visas"],
        correct: 0,
        explanation: "(liquids) تعني السوائل، ويجب وضعها في عبوات صغيرة."
      },
      {
        id: "t1-29",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "The opposite of 'departure' (مغادرة) is _____.",
        options: ["arrival", "flight", "ticket", "luggage"],
        correct: 0,
        explanation: "(arrival) تعني الوصول، وهي عكس (departure) المغادرة."
      },
      {
        id: "t1-30",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "We have to _____ at the airline counter two hours before takeoff.",
        options: ["check in", "irrigate", "preserve", "bake"],
        correct: 0,
        explanation: "(check in) تعني تسجيل إجراءات السفر عند مكتب الطيران."
      },
      {
        id: "t1-31",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "The plane is scheduled to _____ at 10:00 a.m. and land at 1:00 p.m.",
        options: ["take off", "put off", "run out", "chop"],
        correct: 0,
        explanation: "(take off) تعني تُقلع الطائرة."
      },
      {
        id: "t1-32",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "I called the hotel to confirm my _____ for three nights.",
        options: ["reservation", "pollution", "parsley", "drought"],
        correct: 0,
        explanation: "(reservation) تعني حجز فندقي أو حجز طيران."
      },
      {
        id: "t1-33",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "A huge slow-moving mass of ice on land or mountains is called a _____.",
        options: ["glacier", "reservoir", "desert", "boarding pass"],
        correct: 0,
        explanation: "(glacier) تعني نهر جليدي."
      },
      {
        id: "t1-34",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "What does the verb 'preserve' mean?",
        options: ["يحافظ على / يصون", "يهدر / يضيع", "يقلي", "يلغي"],
        correct: 0,
        explanation: "(preserve) معناها يحافظ على الشيء ويحميه من التلف أو الضياع."
      },
      {
        id: "t1-35",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "Farmers use river water to _____ their crops during the dry season.",
        options: ["irrigate", "delay", "cancel", "pack"],
        correct: 0,
        explanation: "(irrigate) تعني يروي الأرض الزراعية بالماء."
      },
      {
        id: "t1-36",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "Most of the water on Earth is _____ in oceans and seas, not freshwater.",
        options: ["saltwater", "glacier", "parsley", "luggage"],
        correct: 0,
        explanation: "معظم مياه الأرض مياه مالحة (saltwater) في البحار والمحيطات."
      },
      {
        id: "t1-37",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "If people 'take clean water for granted', they _____.",
        options: [
          "don't realize how valuable it is",
          "always save every drop",
          "never drink water",
          "boil it before use"
        ],
        correct: 0,
        explanation: "التعبير (take for granted) يعني اعتبار الشيء أمراً مسلماً به دون تقدير قيمته."
      },
      {
        id: "t1-38",
        type: "multi",
        tag: "Time Clauses (اختر كل الصحيح)",
        prompt: "Choose ALL the time words that take Present Simple when talking about the future:",
        options: ["when", "as soon as", "tomorrow morning", "until"],
        correct: [0, 1, 3],
        explanation: "أدوات الجمل الزمنية مثل (when, as soon as, until, before, after) يتبعها مضارع بسيط للمستقبل، أما (tomorrow morning) فهي ظرف زمان وليست أداة ربط لجملة زمنية."
      },
      {
        id: "t1-39",
        type: "multi",
        tag: "Unit 3 Review (اختر كل الصحيح)",
        prompt: "Choose ALL the sentences that are grammatically CORRECT:",
        options: [
          "When she arrives, we will start the meeting.",
          "When she will arrive, we will start the meeting.",
          "I am flying to Riyadh tomorrow.",
          "He went to the bank for get money."
        ],
        correct: [0, 2],
        explanation: "الجملة الأولى صحيحة (مضارع بسيط بعد When)، والثالثة صحيحة (مضارع مستمر للمستقبل). الثانية خطأ لوجود will بعد When، والرابعة خطأ لأن مصدر الغرض يستخدم (to get) وليس (for get)."
      },
      {
        id: "t1-40",
        type: "single",
        tag: "Expansion Grammar Review",
        prompt: "People _____ carry water from wells in the past before modern pipes.",
        options: ["used to", "use to", "are used", "will used to"],
        correct: 0,
        explanation: "من مراجعة التوسعة (Units 1–4): نستخدم (used to + المصدر) للتعبير عن عادة في الماضي انتهت الآن."
      }
    ]
  },

  test2: {
    id: "test2",
    title: "الاختبار الثاني: الوحدة 4 (الطعام والتسوق) + التوسعة",
    description: "40 سؤالاً تغطي قواعد ومفردات Unit 4 (ص 32–41) وأفكار التوسعة (ص 42–47).",
    questions: [
      {
        id: "t2-1",
        type: "multi",
        tag: "Quantifiers (اختر كل الصحيح)",
        prompt: "Choose ALL the words that can be used with plural countable nouns:",
        options: ["A few", "A little", "Many", "Much"],
        correct: [0, 2],
        explanation: "(A few) و (Many) تستخدمان مع الأسماء المعدودة بصيغة الجمع، بينما (A little) و (Much) مع غير المعدود فقط."
      },
      {
        id: "t2-2",
        type: "multi",
        tag: "Quantifiers (اختر كل الصحيح)",
        prompt: "Choose ALL the words that can be used with uncountable nouns (like milk, sugar, parsley):",
        options: ["A little", "Many", "Much", "A few"],
        correct: [0, 2],
        explanation: "(A little) و (Much) تستخدمان مع الأسماء غير المعدودة."
      },
      {
        id: "t2-3",
        type: "multi",
        tag: "Quantifiers (اختر كل الصحيح)",
        prompt: "Choose ALL the words that work with BOTH countable plural AND uncountable nouns:",
        options: ["a lot of", "enough", "a few", "much"],
        correct: [0, 1],
        explanation: "(a lot of) و (enough) تستخدمان مع المعدود الجمع ومع غير المعدود على حد سواء."
      },
      {
        id: "t2-4",
        type: "single",
        tag: "Quantifiers",
        prompt: "There is only _____ milk left in the carton. We should buy more.",
        options: ["a few", "a little", "many", "several"],
        correct: 1,
        explanation: "كلمة (milk) اسم غير معدود، لذا نستخدم معها (a little)."
      },
      {
        id: "t2-5",
        type: "single",
        tag: "Quantifiers",
        prompt: "How _____ tomatoes do we need for the salad?",
        options: ["much", "little", "many", "lot"],
        correct: 2,
        explanation: "(tomatoes) اسم معدود بصيغة الجمع، لذا نسأل بـ (How many)."
      },
      {
        id: "t2-6",
        type: "single",
        tag: "Quantifiers",
        prompt: "How _____ olive oil should I pour into the pan?",
        options: ["many", "few", "much", "several"],
        correct: 2,
        explanation: "(olive oil) اسم غير معدود، لذا نسأل بـ (How much)."
      },
      {
        id: "t2-7",
        type: "single",
        tag: "Quantifiers",
        prompt: "We have _____ parsley and cucumbers for tabbouleh, so we don't need to buy any.",
        options: ["many", "a few", "enough", "any"],
        correct: 2,
        explanation: "(enough) تعني ما يكفي، وتصلح مع غير المعدود (parsley) والمعدود (cucumbers) في الجملة المثبتة."
      },
      {
        id: "t2-8",
        type: "single",
        tag: "Quantifiers (Some / Any)",
        prompt: "Do we need to buy _____ onions from the supermarket?",
        options: ["some", "any", "a little", "much"],
        correct: 1,
        explanation: "في السؤال العادي نستخدم (any) مع الأسماء المعدودة الجمع أو غير المعدودة."
      },
      {
        id: "t2-9",
        type: "single",
        tag: "Quantifiers (Some / Any)",
        prompt: "Would you like _____ orange juice with your breakfast?",
        options: ["any", "many", "some", "a few"],
        correct: 2,
        explanation: "في أسئلة العرض والطلب المهذب (Would you like...?) نستخدم (some) بدلاً من (any)."
      },
      {
        id: "t2-10",
        type: "single",
        tag: "Quantifiers",
        prompt: "I don't drink _____ coffee at night.",
        options: ["many", "a few", "much", "some"],
        correct: 2,
        explanation: "(coffee) غير معدود والجملة منفية، لذا نستخدم (much)."
      },
      {
        id: "t2-11",
        type: "single",
        tag: "Indefinite Pronouns",
        prompt: "I'm very hungry! Is there _____ to eat in the kitchen?",
        options: ["something", "anything", "nothing", "everything"],
        correct: 1,
        explanation: "في السؤال نستخدم (anything)."
      },
      {
        id: "t2-12",
        type: "single",
        tag: "Indefinite Pronouns",
        prompt: "I opened the fridge, and there was _____ inside—it was completely empty!",
        options: ["anything", "something", "nothing", "some"],
        correct: 2,
        explanation: "الجملة مثبتة (was) والمعنى أن الثلاجة فارغة تماماً، لذا نستخدم (nothing)."
      },
      {
        id: "t2-13",
        type: "single",
        tag: "Indefinite Pronouns",
        prompt: "I didn't buy _____ at the store because it was closed.",
        options: ["nothing", "something", "anything", "no"],
        correct: 2,
        explanation: "بما أن الجملة منفية بـ (didn't)، لا نستخدم (nothing) لمنع اجتماع نفيين؛ نستخدم (anything)."
      },
      {
        id: "t2-14",
        type: "single",
        tag: "Indefinite Pronouns",
        prompt: "Let's buy _____ sweet for dessert after dinner.",
        options: ["anything", "nothing", "something", "any"],
        correct: 2,
        explanation: "في الجملة المثبتة والاقتراح (Let's...) نستخدم (something)."
      },
      {
        id: "t2-15",
        type: "single",
        tag: "Reflexive Pronouns",
        prompt: "Nawaf cooked this traditional rice dish all by _____.",
        options: ["hisself", "himself", "herself", "yourself"],
        correct: 1,
        explanation: "الضمير الانعكاسي للمفرد المذكر (Nawaf / he) هو (himself). انتبه: لا توجد كلمة hisself!"
      },
      {
        id: "t2-16",
        type: "single",
        tag: "Reflexive Pronouns",
        prompt: "The children made the sandwiches by _____.",
        options: ["theirselves", "themselves", "ourselves", "himself"],
        correct: 1,
        explanation: "الضمير الانعكاسي للجمع الغائب (The children / they) هو (themselves)."
      },
      {
        id: "t2-17",
        type: "single",
        tag: "Reflexive Pronouns",
        prompt: "Be careful with that sharp knife or you'll hurt _____!",
        options: ["myself", "himself", "yourself", "itself"],
        correct: 2,
        explanation: "الفاعل هو (you) مفرد، لذا الضمير الانعكاسي هو (yourself)."
      },
      {
        id: "t2-18",
        type: "single",
        tag: "Reflexive Pronouns",
        prompt: "We really enjoyed _____ at the family dinner last night.",
        options: ["us", "ourself", "ourselves", "yourselves"],
        correct: 2,
        explanation: "الفاعل (We) يأخذ الضمير الانعكاسي الجمع (ourselves)."
      },
      {
        id: "t2-19",
        type: "single",
        tag: "Reflexive Pronouns",
        prompt: "My sister learned how to bake brownies by _____.",
        options: ["herself", "himself", "myself", "sheself"],
        correct: 0,
        explanation: "الفاعل (My sister / she) يأخذ (herself)."
      },
      {
        id: "t2-20",
        type: "single",
        tag: "Because vs. So",
        prompt: "I went to the supermarket _____ we ran out of bread and eggs.",
        options: ["so", "because", "but", "then"],
        correct: 1,
        explanation: "الجملة الثانية (نفد الخبز والبيض) هي السبب، لذا نستخدم (because)."
      },
      {
        id: "t2-21",
        type: "single",
        tag: "Because vs. So",
        prompt: "We ran out of olive oil, _____ I wrote it on the shopping list.",
        options: ["because", "so", "for", "until"],
        correct: 1,
        explanation: "الجملة الثانية (كتبتُه في قائمة التسوق) هي النتيجة، لذا نستخدم (so)."
      },
      {
        id: "t2-22",
        type: "single",
        tag: "Because vs. So",
        prompt: "He didn't eat the soup _____ it was too salty.",
        options: ["so", "because", "and", "or"],
        correct: 1,
        explanation: "الجملة الثانية (كان مالحاً جداً) توضح سبب عدم أكله للحساء، لذا نستخدم (because)."
      },
      {
        id: "t2-23",
        type: "single",
        tag: "Sequence Words",
        prompt: "_____, wash the vegetables. Then, chop them. Finally, mix them in a bowl.",
        options: ["Finally", "First", "After", "Last"],
        correct: 1,
        explanation: "لبداية خطوات الوصفة نستخدم (First)."
      },
      {
        id: "t2-24",
        type: "single",
        tag: "Sequence Words",
        prompt: "First, boil the water. Next, add the pasta. _____, serve it hot with sauce.",
        options: ["First", "Finally", "Before", "Because"],
        correct: 1,
        explanation: "للخطوة الأخيرة في الترتيب نستخدم (Finally)."
      },
      {
        id: "t2-25",
        type: "single",
        tag: "Prepositions of Place",
        prompt: "The bakery is _____ the dairy section and the seafood section.",
        options: ["across", "between", "next", "under"],
        correct: 1,
        explanation: "بما أن هناك مكانين بينهما (and)، نستخدم (between)."
      },
      {
        id: "t2-26",
        type: "single",
        tag: "Prepositions of Place",
        prompt: "Excuse me, where is the fruit section? — It's _____ from the entrance.",
        options: ["next", "between", "across", "corner"],
        correct: 2,
        explanation: "(across from) تعني في الجهة المقابلة لـ."
      },
      {
        id: "t2-27",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "What does 'ingredient' mean in Arabic?",
        options: ["مكوّن", "مطار", "نهر جليدي", "جفاف"],
        correct: 0,
        explanation: "(ingredient) معناها مكوّن من مكونات الطعام أو الوصفة."
      },
      {
        id: "t2-28",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "'Parsley' is a green herb often used in salads. Its meaning is _____.",
        options: ["ثوم", "بقدونس", "خيار", "روبيان"],
        correct: 1,
        explanation: "(parsley) تعني بقدونس."
      },
      {
        id: "t2-29",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "Please buy two _____ of bread from the bakery.",
        options: ["jars", "loaves", "cans", "bunches"],
        correct: 1,
        explanation: "وحدة قياس الخبز هي (loaf) وجمعها (loaves of bread)."
      },
      {
        id: "t2-30",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "We need a _____ of honey and a _____ of milk.",
        options: ["jar / carton", "loaf / bunch", "slice / loaf", "aisle / recipe"],
        correct: 0,
        explanation: "العسل يُباع في برطمان (jar of honey) والحليب في عبوة كرتونية (carton of milk)."
      },
      {
        id: "t2-31",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "Can you find the olive oil? Yes, it's in _____ 5.",
        options: ["Aisle", "Flight", "Glacier", "Gate"],
        correct: 0,
        explanation: "(Aisle) هو الممر بين الأرفف في السوبرماركت."
      },
      {
        id: "t2-32",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "Milk, cheese, and yogurt are all _____ products.",
        options: ["seafood", "dairy", "grain", "liquid"],
        correct: 1,
        explanation: "الحليب والجبن والزبادي تُصنف ضمن منتجات الألبان (dairy products)."
      },
      {
        id: "t2-33",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "_____ is the main green fruit used to make guacamole.",
        options: ["Avocado", "Garlic", "Wheat", "Shrimp"],
        correct: 0,
        explanation: "الأفوكادو (Avocado) هو المكون الرئيسي في صلصة الغواكامولي."
      },
      {
        id: "t2-34",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "To cut onions into very small pieces with a knife means to _____ them.",
        options: ["chop", "bake", "irrigate", "preserve"],
        correct: 0,
        explanation: "(chop) تعني يفرم أو يقطع إلى قطع صغيرة."
      },
      {
        id: "t2-35",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "Write a _____ before going to the grocery store so you don't forget anything.",
        options: ["shopping list", "boarding pass", "baggage tag", "drought"],
        correct: 0,
        explanation: "(shopping list) هي قائمة التسوق."
      },
      {
        id: "t2-36",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "We _____ sugar, so we can't make tea right now.",
        options: ["ran out of", "took off", "checked in", "went through"],
        correct: 0,
        explanation: "(ran out of) تعني نفد من / خلص."
      },
      {
        id: "t2-37",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "A long period of very dry weather with little or no rain is a _____.",
        options: ["drought", "glacier", "recipe", "aisle"],
        correct: 0,
        explanation: "(drought) تعني الجفاف."
      },
      {
        id: "t2-38",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "Fix leaking faucets so you don't _____ water.",
        options: ["waste", "irrigate", "chop", "fry"],
        correct: 0,
        explanation: "(waste) تعني يهدر أو يضيع الماء."
      },
      {
        id: "t2-39",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "_____ removes salt from seawater to produce fresh drinking water.",
        options: ["Desalination", "Reservation", "Departure", "Vaccination"],
        correct: 0,
        explanation: "(Desalination) تعني تحلية المياه المالحة."
      },
      {
        id: "t2-40",
        type: "single",
        tag: "Expansion Grammar Review",
        prompt: "How often _____ your family eat traditional food? — Every Friday.",
        options: ["does", "do", "is", "are"],
        correct: 0,
        explanation: "مراجعة المضارع البسيط من التوسعة: (your family) مفرد، لذا نسأل بـ (does)."
      }
    ]
  },

  test3: {
    id: "test3",
    title: "الاختبار التجريبي النهائي الشامل (ص 22–57)",
    description: "40 سؤالاً بمستوى الاختبار النهائي: تشمل مفردات وقواعد الوحدات 3 و4 و5 وقسم التوسعة Water for Life.",
    questions: [
      {
        id: "t3-1",
        type: "single",
        tag: "Time Clauses",
        prompt: "As soon as the plane _____, I will turn on my phone and text you.",
        options: ["land", "lands", "will land", "landed"],
        correct: 1,
        explanation: "بعد (As soon as) نستخدم المضارع البسيط، ومع (the plane) المفرد نختار (lands)."
      },
      {
        id: "t3-2",
        type: "single",
        tag: "Time Clauses",
        prompt: "Before you _____ the house, make sure you have your passport.",
        options: ["leave", "will leave", "leaving", "left"],
        correct: 0,
        explanation: "بعد (Before) في جملة زمنية مستقبلية نستخدم المضارع البسيط، ومع (you) نختار (leave)."
      },
      {
        id: "t3-3",
        type: "single",
        tag: "Time Clauses",
        prompt: "When my friends _____ tomorrow, we will have a big dinner.",
        options: ["arrives", "will arrive", "arrive", "arriving"],
        correct: 2,
        explanation: "الفاعل (my friends) جمع، وبعد (When) نستخدم المضارع البسيط بدون (s): (arrive)."
      },
      {
        id: "t3-4",
        type: "single",
        tag: "Quantifiers",
        prompt: "There aren't _____ eggs in the fridge. Let's buy a dozen.",
        options: ["much", "a little", "many", "some"],
        correct: 2,
        explanation: "(eggs) اسم معدود جمع، وفي النفي نستخدم (many)."
      },
      {
        id: "t3-5",
        type: "single",
        tag: "Quantifiers",
        prompt: "We only have _____ time before the flight leaves, so hurry up!",
        options: ["a few", "many", "a little", "several"],
        correct: 2,
        explanation: "(time) هنا بمعنى الوقت وهو اسم غير معدود، لذا نستخدم (a little)."
      },
      {
        id: "t3-6",
        type: "single",
        tag: "Present Perfect (Unit 5)",
        prompt: "My cousin _____ already _____ his passport for next week's trip.",
        options: ["has / renewed", "have / renewed", "has / renew", "did / renewed"],
        correct: 0,
        explanation: "(My cousin) مفرد غائب يأخذ (has)، ومع (already) نستخدم التصريف الثالث (renewed)."
      },
      {
        id: "t3-7",
        type: "single",
        tag: "Indefinite Pronouns",
        prompt: "Did you pack _____ warm to wear? It's very cold in Abha.",
        options: ["nothing", "anything", "something", "none"],
        correct: 1,
        explanation: "في السؤال نستخدم (anything)."
      },
      {
        id: "t3-8",
        type: "single",
        tag: "For vs. Since (Unit 5)",
        prompt: "People have used electric light bulbs _____ 1879.",
        options: ["for", "since", "ago", "during"],
        correct: 1,
        explanation: "(1879) سنة محددة تمثل نقطة البداية، لذا نستخدم (since)."
      },
      {
        id: "t3-9",
        type: "single",
        tag: "Future Arrangements",
        prompt: "What time _____ Khaled leaving for the airport tomorrow?",
        options: ["does", "is", "will to", "are"],
        correct: 1,
        explanation: "وجود (leaving) يوضح أنه مضارع مستمر للمستقبل، ومع (Khaled) نستخدم (is)."
      },
      {
        id: "t3-10",
        type: "single",
        tag: "Future (Will vs Going to)",
        prompt: "I forgot my umbrella! Don't worry, I _____ lend you mine.",
        options: ["am going", "will", "going to", "will to"],
        correct: 1,
        explanation: "عرض مساعدة فوري لحظة الكلام يستخدم (will)."
      },
      {
        id: "t3-11",
        type: "single",
        tag: "Infinitive of Purpose",
        prompt: "They traveled to Makkah _____ Umrah.",
        options: ["for perform", "performing", "to perform", "perform"],
        correct: 2,
        explanation: "لبيان الغرض من السفر نستخدم (to + المصدر): (to perform)."
      },
      {
        id: "t3-12",
        type: "single",
        tag: "Reflexive Pronouns",
        prompt: "Students, please prepare _____ well for Sunday's English exam.",
        options: ["yourself", "yourselves", "themselves", "ourselves"],
        correct: 1,
        explanation: "الخطاب موجه لجمع (Students)، لذا نستخدم صيغة الجمع للمخاطب (yourselves)."
      },
      {
        id: "t3-13",
        type: "single",
        tag: "Present Perfect vs. Simple Past (Unit 5)",
        prompt: "Percy Spencer _____ the microwave oven in 1946.",
        options: ["has invented", "invented", "invents", "was invent"],
        correct: 1,
        explanation: "وجود سنة منتهية مسبوقة بـ (in 1946) يوجب استخدام الماضي البسيط (invented)."
      },
      {
        id: "t3-14",
        type: "single",
        tag: "Because vs. So",
        prompt: "The flight was canceled, _____ we had to book another ticket.",
        options: ["because", "so", "until", "before"],
        correct: 1,
        explanation: "حجز تذكرة أخرى هو النتيجة لإلغاء الرحلة، لذا نستخدم (so)."
      },
      {
        id: "t3-15",
        type: "single",
        tag: "Because vs. So",
        prompt: "We must save water _____ freshwater is limited on Earth.",
        options: ["so", "because", "then", "finally"],
        correct: 1,
        explanation: "محدودية المياه العذبة هي السبب، لذا نستخدم (because)."
      },
      {
        id: "t3-16",
        type: "single",
        tag: "Prepositions of Movement",
        prompt: "Walk _____ the bridge to reach the train station on the other side.",
        options: ["across", "into", "out of", "between"],
        correct: 0,
        explanation: "لعبور الجسر من جانب إلى آخر نستخدم (across)."
      },
      {
        id: "t3-17",
        type: "single",
        tag: "Prepositions of Place",
        prompt: "The pharmacy is right _____ the bank; they share a wall.",
        options: ["between", "next to", "across", "through"],
        correct: 1,
        explanation: "(next to) تعني بجانب مباشرة (تشتركان في جدار)."
      },
      {
        id: "t3-18",
        type: "single",
        tag: "Sequence Words",
        prompt: "_____, chop the parsley and tomatoes. _____, add lemon juice and olive oil.",
        options: ["First / Then", "Finally / First", "Because / So", "Until / Before"],
        correct: 0,
        explanation: "الخطوة الأولى (First) ثم الخطوة التالية (Then)."
      },
      {
        id: "t3-19",
        type: "single",
        tag: "Vocabulary (Core 5)",
        prompt: "Match the word 'Glacier' with its Arabic meaning:",
        options: ["بقدونس", "نهر جليدي", "مكون", "يروي الأرض"],
        correct: 1,
        explanation: "(Glacier) تعني نهر جليدي."
      },
      {
        id: "t3-20",
        type: "single",
        tag: "Vocabulary (Core 5)",
        prompt: "Match the word 'Irrigate' with its Arabic meaning:",
        options: ["يحافظ على", "يروي الأرض بالماء", "يهدر", "يسافر"],
        correct: 1,
        explanation: "(Irrigate) تعني يروي الأرض بالماء."
      },
      {
        id: "t3-21",
        type: "single",
        tag: "Vocabulary (Core 5)",
        prompt: "Match the word 'Preserve' with its Arabic meaning:",
        options: ["يحافظ على", "يلوث", "يفرم", "يغادر"],
        correct: 0,
        explanation: "(Preserve) تعني يحافظ على."
      },
      {
        id: "t3-22",
        type: "single",
        tag: "Vocabulary (Core 5)",
        prompt: "Which word means 'مكوّن' in a food recipe?",
        options: ["Parsley", "Ingredient", "Suitcase", "Reservoir"],
        correct: 1,
        explanation: "(Ingredient) تعني مكوّن."
      },
      {
        id: "t3-23",
        type: "single",
        tag: "Vocabulary (Core 5)",
        prompt: "Which word means 'بقدونس'?",
        options: ["Garlic", "Cucumber", "Parsley", "Avocado"],
        correct: 2,
        explanation: "(Parsley) تعني بقدونس."
      },
      {
        id: "t3-24",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "Passengers are waiting at _____ 7 to board the plane to Cairo.",
        options: ["Gate", "Aisle", "Jar", "Reservoir"],
        correct: 0,
        explanation: "ركاب الطائرة ينتظرون عند البوابة (Gate)."
      },
      {
        id: "t3-25",
        type: "single",
        tag: "Vocabulary (Unit 3)",
        prompt: "Don't forget to _____ your toothbrush and clothes before tomorrow's trip.",
        options: ["pack", "irrigate", "fry", "boil"],
        correct: 0,
        explanation: "(pack) تعني يحزم أو يرتب أغراضه في الحقيبة."
      },
      {
        id: "t3-26",
        type: "single",
        tag: "How Long (Unit 5)",
        prompt: "_____ have you owned this digital camera? — Since last summer.",
        options: ["When", "How long", "How often", "How many"],
        correct: 1,
        explanation: "الإجابة فيها (Since last summer) لتحديد مدة استمرار الامتلاك، لذا نسأل بـ (How long)."
      },
      {
        id: "t3-27",
        type: "single",
        tag: "Passive Voice (Unit 5)",
        prompt: "The Internet _____ by millions of people every day.",
        options: ["uses", "is used", "was used", "has used"],
        correct: 1,
        explanation: "الفاعل (The Internet) يقع عليه الفعل (مبني للمجهول)، و(every day) تدل على المضارع البسيط المجهول: (is used)."
      },
      {
        id: "t3-28",
        type: "single",
        tag: "Vocabulary (Unit 4)",
        prompt: "I bought a _____ of parsley, a _____ of juice, and a _____ of jam.",
        options: [
          "bunch / carton / jar",
          "loaf / gate / visa",
          "jar / bunch / flight",
          "slice / glacier / can"
        ],
        correct: 0,
        explanation: "حزمة بقدونس (bunch)، علبة عصير كرتون (carton)، برطمان مربى (jar)."
      },
      {
        id: "t3-29",
        type: "single",
        tag: "Passive Voice (Unit 5)",
        prompt: "Many modern homes _____ by smart devices over the last decade.",
        options: ["have changed", "have been changed", "are changing", "were change"],
        correct: 1,
        explanation: "مبني للمجهول في زمن المضارع التام (have been + V3) لأن البيوت هي التي تغيّرت."
      },
      {
        id: "t3-30",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "In 1973, the first bulky portable cell phone was nicknamed _____.",
        options: ["the brick", "the glacier", "the loaf", "the suitcase"],
        correct: 0,
        explanation: "لُقّب أول هاتف خلوي ثقيل في السبعينيات باسم (the brick) أي الطوبة."
      },
      {
        id: "t3-31",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "The giant gorilla in the 1933 movie King Kong was actually a small _____ model.",
        options: ["miniature", "delayed", "prehistoric", "canceled"],
        correct: 0,
        explanation: "(miniature) تعني نموذج مصغّر أو مجسّم صغير الحجم."
      },
      {
        id: "t3-32",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "A large artificial or natural lake used to store water for a city is a _____.",
        options: ["reservoir", "suitcase", "boarding pass", "bunch"],
        correct: 0,
        explanation: "(reservoir) هو خزان المياه."
      },
      {
        id: "t3-33",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "The water we drink today has existed on Earth since _____ times.",
        options: ["prehistoric", "delayed", "delicious", "traditional"],
        correct: 0,
        explanation: "تذكر قراءة Water for Life أن الماء على الأرض موجود منذ عصور ما قبل التاريخ (prehistoric times)."
      },
      {
        id: "t3-34",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "The 'stop trick' in filmmaking was discovered _____ when a camera jammed.",
        options: ["by accident", "for granted", "in aisle 4", "on time"],
        correct: 0,
        explanation: "(by accident) تعني عن طريق الصدفة."
      },
      {
        id: "t3-35",
        type: "single",
        tag: "Water for Life (Expansion)",
        prompt: "Which action helps CONSERVE water at home?",
        options: [
          "Turning off the tap while brushing your teeth",
          "Leaving the hose running on the street",
          "Ignoring a leaking pipe",
          "Washing one shirt in a full washing machine"
        ],
        correct: 0,
        explanation: "إغلاق الصنبور أثناء تنظيف الأسنان يساعد على ترشيد المياه (conserve water)."
      },
      {
        id: "t3-36",
        type: "single",
        tag: "Situations (Airport)",
        prompt: "Check-in agent: 'How many bags are you checking in?' — Passenger: '_____'",
        options: [
          "Just one suitcase and this carry-on.",
          "A loaf of bread, please.",
          "It's across from the bakery.",
          "We ran out of sugar."
        ],
        correct: 0,
        explanation: "رد مناسب في المطار عند وزن الأمتعة."
      },
      {
        id: "t3-37",
        type: "single",
        tag: "Situations (Supermarket)",
        prompt: "Shopper: 'Excuse me, where can I find the olive oil?' — Clerk: '_____'",
        options: [
          "It's in Aisle 3, next to the vinegar.",
          "Your flight leaves from Gate 9.",
          "Show your photo ID at security.",
          "It's a large glacier in Alaska."
        ],
        correct: 0,
        explanation: "رد مناسب في السوبرماركت لتحديد مكان السلعة (الممر 3 بجانب الخل)."
      },
      {
        id: "t3-38",
        type: "single",
        tag: "Conversation (Unit 5)",
        prompt: "Adnan meets Fadi after five years. He greets him: 'Hi there! _____ What have you been up to?'",
        options: ["Long time no see.", "Get out of here.", "Have a safe flight.", "A carton of milk."],
        correct: 0,
        explanation: "تعبير (Long time no see) يُستخدم عند مقابلة شخص لم نره منذ فترة طويلة."
      },
      {
        id: "t3-39",
        type: "multi",
        tag: "Error Check Units 3–5 (اختر كل الصحيح)",
        prompt: "Choose ALL the sentences with NO grammar errors:",
        options: [
          "I have lived in Jeddah since five years.",
          "The telephone was invented by Alexander Graham Bell.",
          "How much apples do we need?",
          "When he gets here, we will eat."
        ],
        correct: [1, 3],
        explanation: "الجملة 2 صحيحة (مبني للمجهول في الماضي البسيط) والجملة 4 صحيحة (مضارع بسيط بعد When). الجملة 1 خطأ لأن five years تأخذ for، والجملة 3 خطأ لأن apples معدود يأخذ How many."
      },
      {
        id: "t3-40",
        type: "single",
        tag: "For vs. Since (Unit 5)",
        prompt: "Fadi has worked at the bank _____ he graduated from university.",
        options: ["for", "since", "ago", "until"],
        correct: 1,
        explanation: "الجملة (he graduated from university) تحدد نقطة البداية في الماضي، لذا نستخدم (since)."
      }
    ]
  },

  test4: {
    id: "test4",
    title: "الاختبار الرابع: الوحدة 5 — Since When? (ص 48–57)",
    description: "40 سؤالاً تغطي المضارع التام، الفرق مع الماضي البسيط، For / Since، How long، المبني للمجهول، ومفردات الوحدة الخامسة.",
    questions: [
      {
        id: "t4-1",
        type: "single",
        tag: "Present Perfect",
        prompt: "My uncle _____ in Riyadh since 2015, and he still works there.",
        options: ["lived", "has lived", "have lived", "is living"],
        correct: 1,
        explanation: "الحدث بدأ في 2015 وما زال مستمراً الآن، والفاعل (My uncle) مفرد فيأخذ (has lived)."
      },
      {
        id: "t4-2",
        type: "single",
        tag: "Present Perfect",
        prompt: "Have you _____ used a 3D printer before?",
        options: ["never", "yet", "ever", "since"],
        correct: 2,
        explanation: "في السؤال عن الخبرات والتجارب السابقة نستخدم (ever) قبل التصريف الثالث."
      },
      {
        id: "t4-3",
        type: "single",
        tag: "Present Perfect",
        prompt: "We haven't finished our science project on inventions _____.",
        options: ["already", "just", "yet", "ever"],
        correct: 2,
        explanation: "في نهاية الجملة المنفية في المضارع التام نستخدم (yet)."
      },
      {
        id: "t4-4",
        type: "single",
        tag: "Present Perfect",
        prompt: "Noura has _____ three amazing pictures with her digital camera today.",
        options: ["took", "takes", "taken", "taking"],
        correct: 2,
        explanation: "بعد (has) نضع التصريف الثالث (V3) من الفعل take وهو (taken)."
      },
      {
        id: "t4-5",
        type: "single",
        tag: "Present Perfect",
        prompt: "Has Adnan taken over his father's business? — Yes, he _____.",
        options: ["has", "have", "did", "is"],
        correct: 0,
        explanation: "السؤال بدأ بـ (Has)، لذا الإجابة القصيرة المثبتة تكون (Yes, he has)."
      },
      {
        id: "t4-6",
        type: "single",
        tag: "Present Perfect (Error Check)",
        prompt: "Which sentence is grammatically CORRECT?",
        options: [
          "They has never seen that movie.",
          "I haven't never bought a laptop.",
          "She has just recharged her smartphone.",
          "He have written a report about printers."
        ],
        correct: 2,
        explanation: "(She has just recharged her smartphone) صحيحة تماماً. الأولى خطأ (They تأخذ have)، والثانية لاجتماع نفيين (haven't never)، والرابعة (He تأخذ has)."
      },
      {
        id: "t4-7",
        type: "single",
        tag: "Present Perfect vs. Simple Past",
        prompt: "Martin Cooper _____ the first handheld cell phone in 1973.",
        options: ["has invented", "invented", "invents", "have invented"],
        correct: 1,
        explanation: "وجود سنة منتهية في الماضي (in 1973) يوجب الماضي البسيط (invented)."
      },
      {
        id: "t4-8",
        type: "single",
        tag: "Present Perfect vs. Simple Past",
        prompt: "People _____ cell phones since the 1970s.",
        options: ["used", "have used", "use", "are used"],
        correct: 1,
        explanation: "وجود (since the 1970s) يدل على استمرار الحدث للحاضر، فنستخدم المضارع التام (have used)."
      },
      {
        id: "t4-9",
        type: "single",
        tag: "Present Perfect vs. Simple Past",
        prompt: "When _____ your brother buy his new laptop? — Two weeks ago.",
        options: ["has", "have", "did", "was"],
        correct: 2,
        explanation: "السؤال بـ (When) عن وقت منتهٍ (Two weeks ago) يستخدم الماضي البسيط مع (did)."
      },
      {
        id: "t4-10",
        type: "single",
        tag: "Present Perfect vs. Simple Past",
        prompt: "I _____ the museum last Friday, and I _____ many old inventions there.",
        options: ["visited / saw", "have visited / have seen", "visited / have seen", "have visited / saw"],
        correct: 0,
        explanation: "وجود (last Friday) يحدد زمناً ماضياً منتهياً، لذا كلا الفعلين في الماضي البسيط (visited / saw)."
      },
      {
        id: "t4-11",
        type: "single",
        tag: "Present Perfect vs. Simple Past",
        prompt: "Special effects _____ a lot since the days of the Lumière brothers.",
        options: ["changed", "have changed", "change", "were change"],
        correct: 1,
        explanation: "وجود (since) يربط الماضي بالحاضر، لذا نستخدم المضارع التام (have changed)."
      },
      {
        id: "t4-12",
        type: "multi",
        tag: "Present Perfect vs. Simple Past (اختر كل الصحيح)",
        prompt: "Choose ALL the time expressions used with SIMPLE PAST (not Present Perfect):",
        options: ["yesterday", "since 2018", "three years ago", "for five months"],
        correct: [0, 2],
        explanation: "(yesterday) و(three years ago) تحددان وقتاً انتهى في الماضي البسيط، بينما (since) و(for) ترتبطان بالمضارع التام."
      },
      {
        id: "t4-13",
        type: "single",
        tag: "For vs. Since",
        prompt: "People have had credit cards _____ 1950.",
        options: ["for", "since", "ago", "from"],
        correct: 1,
        explanation: "(1950) نقطة بداية محددة (تاريخ)، لذا نستخدم (since)."
      },
      {
        id: "t4-14",
        type: "single",
        tag: "For vs. Since",
        prompt: "People have traveled by airplane _____ more than a century.",
        options: ["since", "for", "during", "ago"],
        correct: 1,
        explanation: "(more than a century) مقدار مدة زمنية (أكثر من قرن)، لذا نستخدم (for)."
      },
      {
        id: "t4-15",
        type: "single",
        tag: "For vs. Since",
        prompt: "I haven't seen my friend Tariq _____ high school.",
        options: ["for", "since", "in", "at"],
        correct: 1,
        explanation: "(high school) تمثل نقطة البداية التي بدأ عندها الغياب، فتأخذ (since)."
      },
      {
        id: "t4-16",
        type: "single",
        tag: "For vs. Since",
        prompt: "He has worked in the accounting department _____ six months.",
        options: ["since", "for", "ago", "by"],
        correct: 1,
        explanation: "(six months) مدة زمنية معدودة (6 أشهر)، لذا نستخدم (for)."
      },
      {
        id: "t4-17",
        type: "single",
        tag: "For vs. Since",
        prompt: "She has worn that wristwatch _____ she was twelve years old.",
        options: ["for", "since", "when", "until"],
        correct: 1,
        explanation: "الجملة الزمنية الماضية (she was twelve years old) تحدد نقطة البداية بعد (since)."
      },
      {
        id: "t4-18",
        type: "multi",
        tag: "For vs. Since (اختر كل الصحيح)",
        prompt: "Choose ALL phrases that correctly complete: 'We have waited here _____ ...'",
        options: ["for twenty minutes", "since twenty minutes", "since 8 o'clock", "for 8 o'clock"],
        correct: [0, 2],
        explanation: "(twenty minutes) مدة زمنية فتأخذ (for)، و(8 o'clock) نقطة بداية فتأخذ (since)."
      },
      {
        id: "t4-19",
        type: "single",
        tag: "Questions with How Long",
        prompt: "_____ have you had your laptop? — I've had it for two years.",
        options: ["How many", "How long", "When", "What time"],
        correct: 1,
        explanation: "الإجابة تذكر المدة (for two years)، لذا أداة السؤال المناسبة هي (How long)."
      },
      {
        id: "t4-20",
        type: "single",
        tag: "Questions with How Long",
        prompt: "How long _____ your family lived in this neighborhood?",
        options: ["do", "does", "has", "did"],
        correct: 2,
        explanation: "مع (lived) في المضارع التام و(your family) المفرد نستخدم الفعل المساعد (has)."
      },
      {
        id: "t4-21",
        type: "single",
        tag: "Questions with How Long",
        prompt: "_____ have people used the printing press? — Since the 1400s.",
        options: ["Since when", "How much", "Who", "Where"],
        correct: 0,
        explanation: "(Since when) تسأل عن نقطة بداية الفعل المستمر والإجابة بـ (Since...)."
      },
      {
        id: "t4-22",
        type: "single",
        tag: "Question Formation",
        prompt: "Choose the CORRECT question order:",
        options: [
          "How long you have known Ali?",
          "How long have you known Ali?",
          "How long did you known Ali?",
          "How long have you know Ali?"
        ],
        correct: 1,
        explanation: "ترتيب السؤال الصحيح في المضارع التام: How long + have + Subject + V3 (known)."
      },
      {
        id: "t4-23",
        type: "single",
        tag: "Passive Voice (Simple Present)",
        prompt: "Digital cameras _____ by photographers all over the world today.",
        options: ["use", "is used", "are used", "were used"],
        correct: 2,
        explanation: "(Digital cameras) جمع والمقصود حقيقة حاضرة، لذا نستخدم المضارع البسيط المجهول للجمع (are used)."
      },
      {
        id: "t4-24",
        type: "single",
        tag: "Passive Voice (Simple Past)",
        prompt: "The ballpoint pen _____ in 1888.",
        options: ["invented", "is invented", "was invented", "has been invented"],
        correct: 2,
        explanation: "اختراع وقع وانتهى في عام 1888، والقلم وقع عليه الفعل، لذا نستخدم الماضي البسيط المجهول (was invented)."
      },
      {
        id: "t4-25",
        type: "single",
        tag: "Passive Voice (Present Perfect)",
        prompt: "Special effects _____ completely _____ by digital technology over the last 30 years.",
        options: ["have / transformed", "have / been transformed", "are / transforming", "was / transformed"],
        correct: 1,
        explanation: "مبني للمجهول في المضارع التام لجمع (Special effects): (have been + V3)."
      },
      {
        id: "t4-26",
        type: "single",
        tag: "Passive Voice (Agent with 'by')",
        prompt: "Active: 'Johannes Gutenberg invented the printing press.' → Passive: 'The printing press _____.'",
        options: [
          "invented by Johannes Gutenberg",
          "was invented by Johannes Gutenberg",
          "has invented Johannes Gutenberg",
          "is invented from Johannes Gutenberg"
        ],
        correct: 1,
        explanation: "للتحويل من الماضي المعلوم إلى المجهول نضع (was + V3) ثم نذكر الفاعل مسبوقاً بـ (by)."
      },
      {
        id: "t4-27",
        type: "single",
        tag: "Passive Voice (Simple Past Plural)",
        prompt: "The first short films _____ in a Paris café in December 1895.",
        options: ["showed", "was shown", "were shown", "have shown"],
        correct: 2,
        explanation: "(The first short films) جمع وفي عام 1895، لذا نستخدم (were shown)."
      },
      {
        id: "t4-28",
        type: "single",
        tag: "Passive Voice (Error Check)",
        prompt: "Find the sentence with a PASSIVE VOICE error:",
        options: [
          "English is spoken in many countries.",
          "Our lives have been changed by technology.",
          "The microwave oven was invent by Percy Spencer.",
          "Millions of messages are sent every minute."
        ],
        correct: 2,
        explanation: "الخطأ في (was invent)؛ يجب استخدام التصريف الثالث (invented) ليصبح (was invented)."
      },
      {
        id: "t4-29",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "The first successful gas _____ appeared in 1826, long before microwave ovens.",
        options: ["stove", "credit card", "paper clip", "brick"],
        correct: 0,
        explanation: "(stove) هو موقد الطهي أو الفرن."
      },
      {
        id: "t4-30",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "My cell phone battery is at 2%; I need to _____ it right now.",
        options: ["amaze", "recharge", "interrupt", "vanish"],
        correct: 1,
        explanation: "(recharge) تعني إعادة شحن البطارية."
      },
      {
        id: "t4-31",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "A new smartphone model will _____ next month with a faster processor.",
        options: ["hit the market", "take over", "catch up", "scream"],
        correct: 0,
        explanation: "(hit the market) تعني يُطرح في الأسواق للبيع."
      },
      {
        id: "t4-32",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "The photo looks very clear because this camera has high _____.",
        options: ["resolution", "accounting", "audience", "brick"],
        correct: 0,
        explanation: "(resolution) تعني دقة ووضوح الصورة أو الشاشة."
      },
      {
        id: "t4-33",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "What does the verb 'vanish' mean in 'A History of Special Effects'?",
        options: ["يختفي فجأة", "يبني نموذجاً", "يصرخ بصوت عالٍ", "يشحن البطارية"],
        correct: 0,
        explanation: "(vanish) تعني يختفي فجأة عن الأنظار."
      },
      {
        id: "t4-34",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "Match the word 'technique' with its correct definition:",
        options: [
          "a way of doing things",
          "a period of 100 years",
          "a card used to pay at stores",
          "a large crowd at a cinema"
        ],
        correct: 0,
        explanation: "(technique) تعني تقنية أو أسلوب وطريقة عمل الشيء."
      },
      {
        id: "t4-35",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "Match the word 'accomplish' with its meaning:",
        options: [
          "stop in the middle",
          "succeed in doing something",
          "scream loudly in fear",
          "keep food cold"
        ],
        correct: 1,
        explanation: "(accomplish) معناها ينجز أو ينجح في تحقيق شيء."
      },
      {
        id: "t4-36",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "Match 'innovation' with its meaning:",
        options: [
          "a new way of doing things",
          "an old heavy telephone",
          "a sequence of numbers",
          "a type of canned food"
        ],
        correct: 0,
        explanation: "(innovation) تعني ابتكار أو طريقة جديدة."
      },
      {
        id: "t4-37",
        type: "single",
        tag: "Reading Comprehension (p. 54)",
        prompt: "Why did people in the Paris café scream in 1895?",
        options: [
          "The film showed a train moving straight toward them.",
          "The movie theater caught fire.",
          "Their cell phones stopped working.",
          "A giant gorilla climbed the building."
        ],
        correct: 0,
        explanation: "صرخ المشاهدون لأنهم رأوا في الفيلم الأول قطاراً يتحرك نحوهم وظنوه حقيقياً."
      },
      {
        id: "t4-38",
        type: "single",
        tag: "Reading Comprehension (p. 54)",
        prompt: "How did the Star Wars crew create realistic motion in space scenes?",
        options: [
          "By using a computer-controlled camera",
          "By filming real spaceships",
          "By jamming the film camera",
          "By painting on glass windows"
        ],
        correct: 0,
        explanation: "ابتكر فريق حرب النجوم كاميرا يتم التحكم في حركتها بالحاسوب لصنع حركة واقعية."
      },
      {
        id: "t4-39",
        type: "single",
        tag: "Conversation (Real Talk p. 53)",
        prompt: "When Adnan asks Fadi 'What have you been up to?', he wants to know _____.",
        options: [
          "what Fadi has been doing recently",
          "what time the train arrives",
          "how much the laptop costs",
          "where the accounting office is"
        ],
        correct: 0,
        explanation: "تعبير (What have you been up to?) يُستخدم للسؤال عما يفعله الشخص مؤخراً."
      },
      {
        id: "t4-40",
        type: "multi",
        tag: "Unit 5 Review (اختر كل الصحيح)",
        prompt: "Choose ALL the Unit 5 sentences (Since / For / Special Effects) that are grammatically CORRECT:",
        options: [
          "How long have you had your digital camera?",
          "People have eaten canned food for the early 1800s.",
          "Jurassic Park used computer-generated dinosaurs.",
          "The radio was invent more than a century ago."
        ],
        correct: [0, 2],
        explanation: "الجملة 1 صحيحة (How long + have + V3) والجملة 3 صحيحة (ماضي بسيط). الجملة 2 خطأ لأن (the early 1800s) نقطة بداية تأخذ since، والرابعة خطأ لأن الصحيح (was invented)."
      }
    ],
    extraQuestions: [
      {
        id: "t4-41",
        type: "single",
        tag: "Present Perfect",
        prompt: "We haven't seen each other _____ five long years!",
        options: ["since", "for", "ago", "in"],
        correct: 1,
        explanation: "(five long years) مدة زمنية محسوبة فتأخذ (for)."
      },
      {
        id: "t4-42",
        type: "single",
        tag: "Present Perfect vs. Simple Past",
        prompt: "Georges Méliès _____ the stop trick in 1896 when his camera jammed.",
        options: ["has discovered", "discovered", "discovers", "was discover"],
        correct: 1,
        explanation: "الحدث انتهى في سنة محددة (in 1896) لذا نستخدم الماضي البسيط (discovered)."
      },
      {
        id: "t4-43",
        type: "single",
        tag: "Passive Voice",
        prompt: "Today, millions of photos _____ with smartphones every single hour.",
        options: ["take", "are taken", "were taken", "has been taken"],
        correct: 1,
        explanation: "(millions of photos) جمع في الزمن الحاضر ومبني للمجهول: (are taken)."
      },
      {
        id: "t4-44",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "A period of ten years is called a _____.",
        options: ["century", "decade", "sequence", "device"],
        correct: 1,
        explanation: "(decade) تعني عقداً وهو عشر سنوات."
      },
      {
        id: "t4-45",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "Modern _____ devices are much smaller and faster than machines from the 1950s.",
        options: ["high-tech", "canned", "jammed", "interrupted"],
        correct: 0,
        explanation: "(high-tech) تعني متطور تقنياً."
      },
      {
        id: "t4-46",
        type: "single",
        tag: "Questions with How Long",
        prompt: "How long _____ your sister been a teacher? — Since 2020.",
        options: ["have", "has", "did", "was"],
        correct: 1,
        explanation: "(your sister) مفرد ومع (been) في المضارع التام نستخدم (has)."
      },
      {
        id: "t4-47",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "A loud phone call _____ the movie right in the middle of an exciting scene.",
        options: ["interrupted", "accomplished", "recharged", "invented"],
        correct: 0,
        explanation: "(interrupted) تعني قاطع أو أوقف الشيء في منتصفه."
      },
      {
        id: "t4-48",
        type: "single",
        tag: "Passive Voice",
        prompt: "A lot of new vaccines and medicines _____ by scientists recently.",
        options: ["have developed", "have been developed", "are develop", "were develop"],
        correct: 1,
        explanation: "مبني للمجهول في المضارع التام لجمع (vaccines and medicines): (have been developed)."
      },
      {
        id: "t4-49",
        type: "single",
        tag: "Vocabulary (Unit 5)",
        prompt: "Let's sit down at the café and _____ on everything that happened since school.",
        options: ["catch up", "take over", "hit the market", "vanish"],
        correct: 0,
        explanation: "(catch up) تعني تبادل الأخبار والمستجدات بعد غياب."
      },
      {
        id: "t4-50",
        type: "single",
        tag: "Present Perfect",
        prompt: "I have _____ had a smartphone before; this is my very first one.",
        options: ["ever", "never", "yet", "already"],
        correct: 1,
        explanation: "لنفي الخبرة في الجملة المثبتة نستخدم (never) بمعنى (أبداً)."
      }
    ]
  }
};
