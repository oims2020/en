const VOCAB_DATA = [
  // ==================== UNIT 3: WHEN ARE YOU TRAVELING? (pp. 22-31) ====================
  {
    word: "Airport",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "مطار",
    example: "We arrived at the airport two hours before our flight.",
    exampleAr: "وصلنا إلى المطار قبل رحلتنا بساعتين."
  },
  {
    word: "Flight",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "رحلة جوية",
    example: "Our flight to Riyadh leaves at 8:30 a.m.",
    exampleAr: "تغادر رحلتنا الجوية إلى الرياض الساعة 8:30 صباحًا."
  },
  {
    word: "Boarding pass",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "بطاقة صعود الطائرة",
    example: "Please show your passport and boarding pass at the gate.",
    exampleAr: "يرجى إبراز جواز سفرك وبطاقة صعود الطائرة عند البوابة."
  },
  {
    word: "Passport",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "جواز سفر",
    example: "Check that your passport is valid before you travel abroad.",
    exampleAr: "تأكد من صلاحية جواز سفرك قبل السفر إلى الخارج."
  },
  {
    word: "Visa",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "تأشيرة دخول",
    example: "You need a visa to enter some foreign countries.",
    exampleAr: "تحتاج إلى تأشيرة دخول لزيارة بعض الدول الأجنبية."
  },
  {
    word: "Suitcase",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "حقيبة سفر",
    example: "He packed his clothes and shoes into a large suitcase.",
    exampleAr: "حزم ملابسه وأحذيته في حقيبة سفر كبيرة."
  },
  {
    word: "Luggage / Baggage",
    pos: "noun (اسم غير معدود)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "أمتعة السفر",
    example: "How much luggage are you checking in today?",
    exampleAr: "كم عدد الأمتعة التي ستشحنها اليوم؟"
  },
  {
    word: "Carry-on bag",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "حقيبة يد (تُحمل داخل الطائرة)",
    example: "Keep your laptop and medicine in your carry-on bag.",
    exampleAr: "احتفظ بحاسوبك المحمول ودوائك في حقيبة اليد."
  },
  {
    word: "Baggage tag",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "بطاقة تعريف الأمتعة",
    example: "Put a baggage tag with your name and phone number on your bag.",
    exampleAr: "ضع بطاقة تعريف تحمل اسمك ورقم هاتفك على حقيبتك."
  },
  {
    word: "Gate",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "بوابة الصعود",
    example: "Passengers for Flight 204 should go to Gate 12.",
    exampleAr: "على ركاب الرحلة 204 التوجه إلى البوابة رقم 12."
  },
  {
    word: "Check in",
    pos: "verb (فعل)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "يسجل إجراءات السفر / الوصول",
    example: "You should check in online to save time at the airport.",
    exampleAr: "ينبغي أن تسجل إجراءات السفر عبر الإنترنت لتوفير الوقت."
  },
  {
    word: "Take off",
    pos: "verb (فعل)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "تُقلع (الطائرة)",
    example: "The plane will take off on time despite the wind.",
    exampleAr: "ستُقلع الطائرة في موعدها رغم الرياح."
  },
  {
    word: "Land",
    pos: "verb (فعل)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "تهبط (الطائرة)",
    example: "Our plane is going to land in Jeddah at midnight.",
    exampleAr: "ستهبط طائرتنا في جدة عند منتصف الليل."
  },
  {
    word: "Departure",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "المغادرة / الإقلاع",
    example: "Check the departure board to see your flight status.",
    exampleAr: "تحقق من لوحة المغادرة لمعرفة حالة رحلتك."
  },
  {
    word: "Arrival",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "الوصول",
    example: "His arrival time is 6:15 in the evening.",
    exampleAr: "موعد وصوله هو الساعة 6:15 مساءً."
  },
  {
    word: "Delayed",
    pos: "adjective (صفة)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "متأخر (عن الموعد)",
    example: "The flight was delayed because of heavy fog.",
    exampleAr: "تأخرت الرحلة بسبب الضباب الكثيف."
  },
  {
    word: "Canceled",
    pos: "adjective (صفة)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "ملغى",
    example: "Two flights were canceled due to the storm.",
    exampleAr: "أُلغيت رحلتان بسبب العاصفة."
  },
  {
    word: "Photo identification (ID)",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "بطاقة هوية بصورة",
    example: "Adults must present valid photo identification at security.",
    exampleAr: "يجب على البالغين تقديم هوية صالحة بصورة عند الأمن."
  },
  {
    word: "Vaccination",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "تطعيم / لقاح",
    example: "Some destinations require a vaccination before you travel.",
    exampleAr: "تتطلب بعض الوجهات الحصول على تطعيم قبل السفر."
  },
  {
    word: "Liquid / Container",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "سائل / عبوة (حاوية)",
    example: "Liquids in carry-on bags must be in small containers.",
    exampleAr: "يجب أن تكون السوائل في حقيبة اليد داخل عبوات صغيرة."
  },
  {
    word: "Pack",
    pos: "verb (فعل)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "يحزم / يرتب الحقيبة",
    example: "Don't forget to pack your charger and sunglasses.",
    exampleAr: "لا تنسَ أن تحزم شاحنك ونظارتك الشمسية."
  },
  {
    word: "Reservation",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "حجز (طيران أو فندق)",
    example: "I made a hotel reservation for three nights.",
    exampleAr: "قمت بحجز فندق لمدة ثلاث ليالٍ."
  },
  {
    word: "Destination",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "وجهة السفر",
    example: "London is a popular tourist destination in summer.",
    exampleAr: "لندن وجهة سياحية مشهورة في الصيف."
  },
  {
    word: "Security check",
    pos: "noun (اسم)",
    unit: "unit3",
    unitLabel: "Unit 3",
    meaning: "نقطة التفتيش الأمني",
    example: "Take off your watch before walking through the security check.",
    exampleAr: "انزع ساعتك قبل المرور عبر التفتيش الأمني."
  },

  // ==================== UNIT 4: WHAT DO I NEED TO BUY? (pp. 32-41) ====================
  {
    word: "Ingredient",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "مكوّن (من مكونات الطعام)",
    example: "Flour, eggs, and sugar are the main ingredients of a cake.",
    exampleAr: "الدقيق والبيض والسكر هي المكونات الأساسية للكعكة."
  },
  {
    word: "Parsley",
    pos: "noun (اسم غير معدود)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "بقدونس",
    example: "We have enough parsley and tomatoes to make a fresh salad.",
    exampleAr: "لدينا ما يكفي من البقدونس والطماطم لصنع سلطة طازجة."
  },
  {
    word: "Recipe",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "وصفة طعام",
    example: "Follow this easy recipe to cook delicious pasta.",
    exampleAr: "اتبع هذه الوصفة السهلة لطهي معكرونة لذيذة."
  },
  {
    word: "Supermarket / Grocery store",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "سوبرماركت / بقالة",
    example: "I need to go to the supermarket to buy fruit and milk.",
    exampleAr: "أحتاج للذهاب إلى السوبرماركت لشراء الفواكه والحليب."
  },
  {
    word: "Shopping list",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "قائمة التسوق",
    example: "Write a shopping list so you don't forget anything.",
    exampleAr: "اكتب قائمة تسوق حتى لا تنسى أي شيء."
  },
  {
    word: "Aisle",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "ممر (بين أرفف المتجر)",
    example: "You can find olive oil and pasta in Aisle 4.",
    exampleAr: "يمكنك إيجاد زيت الزيتون والمعكرونة في الممر رقم 4."
  },
  {
    word: "Carton",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "عبوة كرتونية (للحليب/العصير/البيض)",
    example: "Please buy a carton of milk and a dozen eggs.",
    exampleAr: "من فضلك اشترِ علبة حليب وطبق بيض."
  },
  {
    word: "Loaf (pl. loaves)",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "رغيف (خبز)",
    example: "We need two loaves of bread for breakfast.",
    exampleAr: "نحتاج إلى رغيفين من الخبز للإفطار."
  },
  {
    word: "Jar",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "برطمان / وعاء زجاجي",
    example: "There is a jar of honey in the cupboard.",
    exampleAr: "يوجد برطمان عسل في خزانة المطبخ."
  },
  {
    word: "Can / Tin",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "علبة معدنية",
    example: "Add a can of tomato paste to the sauce.",
    exampleAr: "أضف علبة معجون طماطم إلى الصلصة."
  },
  {
    word: "Bunch",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "حزمة / عنقود (بقدونس، موز، عنب)",
    example: "Buy a bunch of parsley and a bunch of bananas.",
    exampleAr: "اشترِ حزمة بقدونس وعنقود موز."
  },
  {
    word: "Slice",
    pos: "noun / verb",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "شريحة / يقطع شرائح",
    example: "Would you like a slice of cheese on your sandwich?",
    exampleAr: "هل تريد شريحة جبن في شطيرتك؟"
  },
  {
    word: "Olive oil",
    pos: "noun (اسم غير معدود)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "زيت زيتون",
    example: "Pour a little olive oil over the salad.",
    exampleAr: "اسكب القليل من زيت الزيتون فوق السلطة."
  },
  {
    word: "Garlic & Onion",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "ثوم وبصل",
    example: "Chop one onion and two cloves of garlic.",
    exampleAr: "افرم بصلة واحدة وفصين من الثوم."
  },
  {
    word: "Cucumber",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "خيار",
    example: "Slice two cucumbers for the Greek salad.",
    exampleAr: "قطّع خيارتين للسلطة اليونانية."
  },
  {
    word: "Avocado",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "أفوكادو",
    example: "Avocado is the main ingredient in guacamole.",
    exampleAr: "الأفوكادو هو المكون الرئيسي في الغواكامولي."
  },
  {
    word: "Seafood / Shrimp",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "مأكولات بحرية / روبيان",
    example: "This restaurant is famous for grilled seafood and shrimp.",
    exampleAr: "هذا المطعم مشهور بالمأكولات البحرية والروبيان المشوي."
  },
  {
    word: "Dairy products",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "منتجات الألبان",
    example: "Milk, yogurt, and cheese are dairy products.",
    exampleAr: "الحليب والزبادي والجبن من منتجات الألبان."
  },
  {
    word: "Grains",
    pos: "noun (اسم)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "حبوب (مثل الأرز والقمح)",
    example: "Rice, oats, and wheat are healthy grains.",
    exampleAr: "الأرز والشوفان والقمح من الحبوب الصحية."
  },
  {
    word: "Chop / Mix / Fry / Bake",
    pos: "verbs (أفعال الطبخ)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "يفرم / يخلط / يقلي / يخبز",
    example: "First chop the vegetables, then mix them in a bowl.",
    exampleAr: "أولاً افرم الخضروات، ثم اخلطها في وعاء."
  },
  {
    word: "Run out of",
    pos: "phrasal verb (فعل مركب)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "ينفد من / يخلص",
    example: "We ran out of sugar, so I have to buy some.",
    exampleAr: "نفد منا السكر، لذا عليّ شراء بعض منه."
  },
  {
    word: "Traditional",
    pos: "adjective (صفة)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "تقليدي / شعبي",
    example: "Kabsa is a famous traditional dish in Saudi Arabia.",
    exampleAr: "الكبسة طبق تقليدي مشهور في المملكة العربية السعودية."
  },
  {
    word: "Delicious",
    pos: "adjective (صفة)",
    unit: "unit4",
    unitLabel: "Unit 4",
    meaning: "لذيذ",
    example: "My mother made a delicious meal for dinner.",
    exampleAr: "أعدّت أمي وجبة لذيذة للعشاء."
  },

  // ==================== EXPANSION UNITS 1-4: WATER FOR LIFE (pp. 42-47) ====================
  {
    word: "Glacier",
    pos: "noun (اسم)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "نهر جليدي",
    example: "A large percentage of Earth's freshwater is frozen in glaciers.",
    exampleAr: "نسبة كبيرة من المياه العذبة على الأرض متجمدة في الأنهار الجليدية."
  },
  {
    word: "Preserve",
    pos: "verb (فعل)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "يحافظ على / يصون",
    example: "We must preserve clean water for future generations.",
    exampleAr: "يجب أن نحافظ على المياه النظيفة للأجيال القادمة."
  },
  {
    word: "Irrigate",
    pos: "verb (فعل)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "يروي الأرض بالماء (الزراعة)",
    example: "Farmers use river water to irrigate their crops.",
    exampleAr: "يستخدم المزارعون مياه الأنهار لري محاصيلهم."
  },
  {
    word: "Freshwater",
    pos: "noun (اسم غير معدود)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "مياه عذبة",
    example: "Only a small amount of the world's water is drinkable freshwater.",
    exampleAr: "كمية صغيرة فقط من مياه العالم صالحة للشرب كمياه عذبة."
  },
  {
    word: "Saltwater",
    pos: "noun (اسم غير معدود)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "مياه مالحة",
    example: "Most of the water in oceans and seas is saltwater.",
    exampleAr: "معظم المياه في المحيطات والبحار مياه مالحة."
  },
  {
    word: "Take for granted",
    pos: "idiom (تعبير)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "يعتبر الشيء مسلّماً به (لا يقدّر قيمته)",
    example: "Many people take clean water for granted until there is a shortage.",
    exampleAr: "يعتبر كثير من الناس الماء النظيف أمراً مسلماً به حتى يحدث نقص."
  },
  {
    word: "Reservoir",
    pos: "noun (اسم)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "خزان مياه (طبيعي أو صناعي)",
    example: "The city stores drinking water in a large reservoir.",
    exampleAr: "تخزن المدينة مياه الشرب في خزان كبير."
  },
  {
    word: "Drought",
    pos: "noun (اسم)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "جفاف",
    example: "A long drought destroyed most of the crops in the valley.",
    exampleAr: "دمّر جفاف طويل معظم المحاصيل في الوادي."
  },
  {
    word: "Pollution",
    pos: "noun (اسم غير معدود)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "تلوث",
    example: "Water pollution makes rivers unsafe for drinking and fishing.",
    exampleAr: "تلوث المياه يجعل الأنهار غير آمنة للشرب والصيد."
  },
  {
    word: "Conserve / Save",
    pos: "verb (فعل)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "يوفر / يرشد الاستهلاك",
    example: "Turn off the tap while brushing your teeth to conserve water.",
    exampleAr: "أغلق الصنبور أثناء تنظيف أسنانك لتوفير المياه."
  },
  {
    word: "Waste",
    pos: "verb / noun",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "يهدر / يضيع — هدر",
    example: "A leaking faucet can waste hundreds of liters of water every month.",
    exampleAr: "الصنبور المتسرب قد يهدر مئات اللترات من الماء شهرياً."
  },
  {
    word: "Recycle",
    pos: "verb (فعل)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "يعيد تدوير",
    example: "Modern plants recycle wastewater to irrigate parks and farms.",
    exampleAr: "تعيد المحطات الحديثة تدوير المياه العادمة لري الحدائق والمزارع."
  },
  {
    word: "Desalination",
    pos: "noun (اسم)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "تحلية المياه",
    example: "Desalination turns seawater into fresh drinking water.",
    exampleAr: "تحلية المياه تحوّل مياه البحر إلى مياه عذبة صالحة للشرب."
  },
  {
    word: "Prehistoric",
    pos: "adjective (صفة)",
    unit: "expansion",
    unitLabel: "Expansion",
    meaning: "من عصور ما قبل التاريخ",
    example: "The water we drink today has existed since prehistoric times.",
    exampleAr: "الماء الذي نشربه اليوم موجود منذ عصور ما قبل التاريخ."
  },

  // ==================== UNIT 5: SINCE WHEN? (pp. 48-57) ====================
  {
    word: "Invention",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "إنْـڤِـنْـشَـن",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "اختراع",
    example: "The printing press was a major invention in human history.",
    exampleAr: "كانت المطبعة اختراعاً رئيسياً في تاريخ البشرية."
  },
  {
    word: "Invent",
    pos: "verb (فعل)",
    posCategory: "verb",
    pronunciation: "إنْـڤِـنْـت",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يخترع",
    example: "Percy Spencer invented the microwave oven by accident in 1946.",
    exampleAr: "اخترع بيرسي سبنسر فرن الميكروويف بالصدفة عام 1946."
  },
  {
    word: "Printing press",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "بْـرِنْـتِـنْـغ بْـرِس",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "المطبعة (آلة الطباعة)",
    example: "People have used the printing press to publish books since the 1400s.",
    exampleAr: "استخدم الناس المطبعة لنشر الكتب منذ القرن الخامس عشر."
  },
  {
    word: "Printer",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "بْـرِنْـتَـر",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "طابعة",
    example: "I have had this laser printer in my room for two years.",
    exampleAr: "أمتلك هذه الطابعة الليزرية في غرفتي منذ سنتين."
  },
  {
    word: "Light bulb",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "لايْـت بَـلْـب",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "مصباح كهربائي",
    example: "People have used the electric light bulb since 1879.",
    exampleAr: "استخدم الناس المصباح الكهربائي منذ عام 1879."
  },
  {
    word: "Stove",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "سْـتُـوڤ",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "موقد الطهي / الفرن",
    example: "The first successful gas stove appeared in 1826.",
    exampleAr: "ظهر أول موقد غاز ناجح في عام 1826."
  },
  {
    word: "Microwave oven",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "مَـايْـكْـرُو وِيْـڤ أَڤِـن",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "فرن الميكروويف",
    example: "Home models of the microwave oven have been sold since 1967.",
    exampleAr: "تُباع النماذج المنزلية لفرن الميكروويف منذ عام 1967."
  },
  {
    word: "Refrigerator",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "رِفْـرِجِـرَيْـتَـر",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "ثلاجة",
    example: "Almost every modern home has had a refrigerator for decades.",
    exampleAr: "امتلك كل منزل حديث تقريباً ثلاجة لعقود من الزمن."
  },
  {
    word: "Cell phone / Smartphone",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "سِـل فُـون / سْـمَـارْت فُـون",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "هاتف خلوي / هاتف ذكي",
    example: "How long have people used portable cell phones?",
    exampleAr: "منذ متى والناس يستخدمون الهواتف الخلوية المحمولة؟"
  },
  {
    word: "Brick",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "بْـرِك",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "طوبة (لقب أول هاتف خلوي ثقيل)",
    example: "The early 1970s cell phone was so heavy that people called it 'the brick'.",
    exampleAr: "كان الهاتف الخلوي في السبعينيات ثقيلاً جداً لدرجة أن الناس لقبوه بالطوبة."
  },
  {
    word: "Laptop",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "لَابْـتُـوب",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "حاسوب محمول (لابتوب)",
    example: "My brother has used his laptop for school projects since September.",
    exampleAr: "استخدم أخي حاسوبه المحمول لمشاريع المدرسة منذ شهر سبتمبر."
  },
  {
    word: "Digital camera",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "دِجِـتَـل كَـامِـرَا",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "كاميرا رقمية",
    example: "She has taken hundreds of photos with her digital camera.",
    exampleAr: "التقطت مئات الصور بكاميرتها الرقمية."
  },
  {
    word: "Credit card",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "كْـرِدِت كَـارْد",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "بطاقة ائتمان",
    example: "People have used credit cards for shopping since 1950.",
    exampleAr: "استخدم الناس بطاقات الائتمان للتسوق منذ عام 1950."
  },
  {
    word: "Ballpoint pen",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "بُـولْـبُـوْيْـنْـت بِـن",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "قلم حبر جاف",
    example: "The ballpoint pen was invented in 1888 and is still used worldwide.",
    exampleAr: "اخترع قلم الحبر الجاف عام 1888 ولا يزال يُستخدم حول العالم."
  },
  {
    word: "Canned food",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "كَـانْـد فُـود",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "طعام معلّب",
    example: "People have eaten canned food since the early 1800s.",
    exampleAr: "تغذى الناس على الطعام المعلب منذ أوائل القرن التاسع عشر."
  },
  {
    word: "Wristwatch",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "رِسْـتْـوَاتْـش",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "ساعة يد",
    example: "He has worn the same wristwatch since he graduated.",
    exampleAr: "ارتدى نفس ساعة اليد منذ تخرجه."
  },
  {
    word: "Paper clip",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "بَـيْـبَـر كْـلِـب",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "مشبك ورق",
    example: "A paper clip is a simple invention that keeps papers together.",
    exampleAr: "مشبك الورق اختراع بسيط يجمع الأوراق معاً."
  },
  {
    word: "Airplane",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "إيْـرْبْـلَـيْـن",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "طائرة",
    example: "People have traveled by airplane since 1903.",
    exampleAr: "سافر الناس بالطائرة منذ عام 1903."
  },
  {
    word: "Radio",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "رَيْـدِيُـو",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "مذياع / راديو",
    example: "News has been broadcast by radio for over a century.",
    exampleAr: "تُبث الأخبار عبر المذياع منذ أكثر من قرن."
  },
  {
    word: "Television (TV set)",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "تِـلِـڤِـجَـن",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "تلفاز",
    example: "Families have watched television together for many decades.",
    exampleAr: "شاهدت العائلات التلفاز معاً لعقود عديدة."
  },
  {
    word: "High-tech",
    pos: "adjective (صفة)",
    posCategory: "adjective",
    pronunciation: "هَـاي تِـك",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "عالي التقنية / متطور تقنياً",
    example: "Today's smartphones are high-tech devices compared to old phones.",
    exampleAr: "الهواتف الذكية اليوم أجهزة عالية التقنية مقارنة بالهواتف القديمة."
  },
  {
    word: "Device",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "دِيـڤَـايْـس",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "جهاز / أداة",
    example: "A tablet is a useful electronic device for studying.",
    exampleAr: "الجهاز اللوحي أداة إلكترونية مفيدة للدراسة."
  },
  {
    word: "Resolution",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "رِزُولُـوشَـن",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "دقة الشاشة / وضوح الصورة",
    example: "This digital camera takes photos with very high resolution.",
    exampleAr: "تلتقط هذه الكاميرا الرقمية صوراً بدقة عالية جداً."
  },
  {
    word: "Recharge",
    pos: "verb (فعل)",
    posCategory: "verb",
    pronunciation: "رِيـتْـشَـارْج",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يعيد شحن (البطارية)",
    example: "I haven't recharged my cell phone battery since this morning.",
    exampleAr: "لم أعد شحن بطارية هاتفي منذ صباح اليوم."
  },
  {
    word: "Hit the market",
    pos: "idiom (تعبير)",
    posCategory: "expression",
    pronunciation: "هِـت ذَا مَـارْكِـت",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يُنزل إلى الأسواق / يُطرح للبيع",
    example: "The new laptop model hit the market last month.",
    exampleAr: "نزل الطراز الجديد من الحاسوب المحمول إلى الأسواق الشهر الماضي."
  },
  {
    word: "By accident",
    pos: "phrase (عبارة)",
    posCategory: "expression",
    pronunciation: "بَـاي أَكْـسِـدَنْت",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "عن طريق الصدفة",
    example: "The stop trick in early movies was discovered by accident.",
    exampleAr: "اكتُشفت خدعة التوقف في الأفلام المبكرة عن طريق الصدفة."
  },
  {
    word: "Long time no see",
    pos: "expression (تعبير محادثة)",
    posCategory: "expression",
    pronunciation: "لُـونْـغ تَـايْـم نُـو سِـي",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "لم أرك منذ وقت طويل",
    example: "Hi, Adnan! Long time no see. How have you been?",
    exampleAr: "مرحباً يا عدنان! لم أرك منذ وقت طويل. كيف حالك؟"
  },
  {
    word: "What have you been up to?",
    pos: "expression (تعبير محادثة)",
    posCategory: "expression",
    pronunciation: "وَات هَـاڤ يُـو بِـيْـن أَب تُـو",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "ماذا كنت تفعل مؤخراً؟ / ما أخبارك؟",
    example: "We haven't met for five years. What have you been up to?",
    exampleAr: "لم نلتقِ منذ خمس سنوات. ماذا كنت تفعل مؤخراً؟"
  },
  {
    word: "Catch up",
    pos: "phrasal verb (فعل مركب)",
    posCategory: "verb",
    pronunciation: "كَـاتْـش أَب",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يتبادل الأخبار بعد غياب",
    example: "Let's have a cup of coffee and catch up on old times.",
    exampleAr: "دعنا نشرب كوباً من القهوة ونتبادل الأخبار بعد الغياب."
  },
  {
    word: "Take over",
    pos: "phrasal verb (فعل مركب)",
    posCategory: "verb",
    pronunciation: "تَـيْـك أُوڤَـر",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يتولى إدارة / يستلم مسؤولية",
    example: "Adnan has taken over his father's restaurant.",
    exampleAr: "تولّى عدنان إدارة مطعم والده."
  },
  {
    word: "Accounting",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "أَكْـاوْنْـتِـنْـغ",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "المحاسبة",
    example: "Fadi has worked in the bank's accounting department for a year.",
    exampleAr: "يعمل فادي في قسم المحاسبة بالبنك منذ سنة."
  },
  {
    word: "Special effects",
    pos: "noun (اسم جمع)",
    posCategory: "noun",
    pronunciation: "سْـبِـشَـل إِفِـكْـتْـس",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "المؤثرات الخاصة (البصرية في الأفلام)",
    example: "Modern movies use digital special effects to create amazing scenes.",
    exampleAr: "تستخدم الأفلام الحديثة المؤثرات الخاصة الرقمية لصنع مشاهد مدهشة."
  },
  {
    word: "Visual illusion",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "ڤِـجُـوَال إِلُـوجَـن",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "خداع بصري",
    example: "Filmmakers use visual illusions to make impossible scenes look real.",
    exampleAr: "يستخدم صناع الأفلام الخداع البصري لجعل المشاهد المستحيلة تبدو حقيقية."
  },
  {
    word: "Audience",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "أُودِيَـنْـس",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "الجمهور / المشاهدون",
    example: "The audience screamed when the train moved toward the screen in 1895.",
    exampleAr: "صرخ الجمهور عندما تحرك القطار نحو الشاشة عام 1895."
  },
  {
    word: "Amaze",
    pos: "verb (فعل)",
    posCategory: "verb",
    pronunciation: "أَمَـيْـز",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يبهر / يدهش",
    example: "Special effects have amazed movie fans for over a hundred years.",
    exampleAr: "أبهرت المؤثرات الخاصة عشاق السينما لأكثر من مئة عام."
  },
  {
    word: "Scream",
    pos: "verb (فعل)",
    posCategory: "verb",
    pronunciation: "سْـكْـرِيـم",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يصرخ",
    example: "People in the café screamed because they thought the train was real.",
    exampleAr: "صرخ الناس في المقهى لأنهم ظنوا أن القطار حقيقي."
  },
  {
    word: "Technique",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "تِـكْـنِـيـك",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "أسلوب / تقنية (طريقة عمل)",
    example: "Animation is a popular technique used in modern films.",
    exampleAr: "الرسوم المتحركة تقنية مشهورة تُستخدم في الأفلام الحديثة."
  },
  {
    word: "Sequence",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "سِـيـكْـوَنْـس",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "تسلسل (تتابع أحداث أو مشاهد)",
    example: "The film features an exciting action sequence in space.",
    exampleAr: "يتضمن الفيلم تسلسلاً حماسياً لمشاهد الحركة في الفضاء."
  },
  {
    word: "Interrupt",
    pos: "verb (فعل)",
    posCategory: "verb",
    pronunciation: "إِنْـتَـرَبْـت",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يقاطع / يتوقف في المنتصف",
    example: "A jammed camera interrupted the filming in the street.",
    exampleAr: "أدى تعطل الكاميرا إلى توقف التصوير في منتصفه في الشارع."
  },
  {
    word: "Miniature",
    pos: "noun / adjective (اسم / صفة)",
    posCategory: "noun",
    pronunciation: "مِـنِـيَـتْـشَـر",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "نموذج مصغّر / مجسّم صغير",
    example: "The giant gorilla in King Kong was actually a small miniature model.",
    exampleAr: "كانت الغوريلا العملاقة في فيلم كينغ كونغ في الواقع نموذجاً مصغراً."
  },
  {
    word: "Innovation",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "إِنُـوڤَـيْـشَـن",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "ابتكار / طريقة جديدة",
    example: "Computer-controlled cameras were a major innovation in Star Wars.",
    exampleAr: "كانت الكاميرات المتحكم بها بالحاسوب ابتكاراً كبيراً في فيلم حرب النجوم."
  },
  {
    word: "Accomplish",
    pos: "verb (فعل)",
    posCategory: "verb",
    pronunciation: "أَكُـومْـبْـلِـش",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "ينجز / ينجح في تحقيق",
    example: "Scientists have accomplished great progress in medical technology.",
    exampleAr: "أنجز العلماء تقدماً كبيراً في التكنولوجيا الطبية."
  },
  {
    word: "Transform",
    pos: "verb (فعل)",
    posCategory: "verb",
    pronunciation: "تْـرَانْـسْـفُـورْم",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يحوّل / يغيّر الشكل",
    example: "Digital technology has transformed how movies are made.",
    exampleAr: "حوّلت التكنولوجيا الرقمية طريقة صناعة الأفلام."
  },
  {
    word: "Vanish",
    pos: "verb (فعل)",
    posCategory: "verb",
    pronunciation: "ڤَـانِـش",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "يختفي",
    example: "The stop trick made cars and people seem to vanish on screen.",
    exampleAr: "جعلت خدعة التوقف السيارات والأشخاص يبدون وكأنهم يختفون على الشاشة."
  },
  {
    word: "Computer-generated",
    pos: "adjective (صفة)",
    posCategory: "adjective",
    pronunciation: "كُـمْـبْـيُـوتَـر جِـنَـرَيْـتِـد",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "مولّد بالحاسوب",
    example: "Jurassic Park used computer-generated dinosaurs that looked alive.",
    exampleAr: "استخدم فيلم الحديقة الجوراسية ديناصورات مولّدة بالحاسوب بدت حية."
  },
  {
    word: "Digital",
    pos: "adjective (صفة)",
    posCategory: "adjective",
    pronunciation: "دِجِـتَـل",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "رقمي",
    example: "Digital images are sharper and easier to edit than old film.",
    exampleAr: "الصور الرقمية أكثر حدة وأسهل في التعديل من الأفلام القديمة."
  },
  {
    word: "Realistic",
    pos: "adjective (صفة)",
    posCategory: "adjective",
    pronunciation: "رِيَـلِـسْـتِـك",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "واقعي",
    example: "Special effects make imaginary worlds look realistic.",
    exampleAr: "تجعل المؤثرات الخاصة العوالم الخيالية تبدو واقعية."
  },
  {
    word: "Reference",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "رِفْـرَنـس",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "مرجع / مثال يُحتذى به",
    example: "Toy Story has become a classic reference in computer animation.",
    exampleAr: "أصبح فيلم حكاية لعبة مرجعاً كلاسيكياً في الرسوم المتحركة بالحاسوب."
  },
  {
    word: "Decade",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "دِكِـيْـد",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "عقد (10 سنوات)",
    example: "Smartphones have changed daily life over the last two decades.",
    exampleAr: "غيّرت الهواتف الذكية الحياة اليومية خلال العقدين الماضيين."
  },
  {
    word: "Century",
    pos: "noun (اسم)",
    posCategory: "noun",
    pronunciation: "سِـنْـتْـشَـرِي",
    unit: "unit5",
    unitLabel: "Unit 5",
    meaning: "قرن (100 سنة)",
    example: "Airplanes have carried passengers for more than a century.",
    exampleAr: "تنقل الطائرات المسافرين منذ أكثر من قرن."
  }
];

const GRAMMAR_DATA = [
  {
    id: "u3-present-prog",
    unit: "unit3",
    unitLabel: "Unit 3 (ص 24–25)",
    title: "1. المضارع المستمر للمستقبل (Present Progressive for Future)",
    description: "نستخدم المضارع المستمر للتحدث عن خطط وترتيبات مستقبلية مؤكدة ومحددة الموعد (مثل موعد سفر، حجز، اجتماع).",
    formula: "Subject + am / is / are + Verb(-ing) + Future Time (tomorrow, tonight, next week)",
    points: [
      "I → am | He / She / It → is | You / We / They → are",
      "في النفي: نضع not بعد (am / is / are)، مثل: I'm not traveling tomorrow.",
      "في السؤال: نقدم (Am / Is / Are) على الفاعل، مثل: When are you leaving?"
    ],
    examples: [
      { en: "I am flying to Dubai tomorrow morning.", ar: "أنا مسافر بالطائرة إلى دبي صباح الغد. (تذكرة محجوزة/خطة مؤكدة)" },
      { en: "What are you doing tonight?", ar: "ماذا ستفعل الليلة؟" },
      { en: "They aren't staying at a hotel next weekend.", ar: "لن يقيموا في فندق عطلة نهاية الأسبوع القادمة." }
    ],
    tip: "إذا رأيت كلمات مثل (tomorrow, tonight, next Friday, this weekend) مع فعل يدل على ترتيب مسبق، فاستخدم am/is/are + V-ing أو be going to."
  },
  {
    id: "u3-will-going-to",
    unit: "unit3",
    unitLabel: "Unit 3 (ص 24–25)",
    title: "2. المستقبل باستخدام (Going to) و (Will)",
    description: "يُستخدم كلاهما للمستقبل ولكن لكل منهما استخدام رئيسي يظهر في الاختبارات:",
    formula: "Going to: am/is/are + going to + V(base)  |  Will: will + V(base)",
    points: [
      "Going to: للخطط والنوايا المسبقة أو توقع مبني على دليل واضح (Look at those clouds! It's going to rain).",
      "Will: للقرارات السريعة لحظة الكلام، الوعود، العروض، أو التوقعات العامة (probably / I think).",
      "كلاهما يتبعه الفعل في المصدر (بدون s أو ing أو ed)!"
    ],
    examples: [
      { en: "I'm going to visit my uncle in Abha next month.", ar: "أنوي زيارة عمي في أبها الشهر القادم. (خطة مسبقة)" },
      { en: "The phone is ringing. I will answer it!", ar: "الهاتف يرن. سأرد عليه! (قرار سريع لحظة الكلام)" },
      { en: "She'll probably arrive around 9 p.m.", ar: "من المحتمل أن تصل حوالي التاسعة مساءً." }
    ],
    tip: "انتبه: بعد (will) أو (going to) يأتي الفعل مجرداً دائماً (base form): will arrive وليس will arrives."
  },
  {
    id: "u3-infinitive-purpose",
    unit: "unit3",
    unitLabel: "Unit 3 (ص 25)",
    title: "3. مصدر الغرض (Infinitive of Purpose)",
    description: "نستخدم (to + الفعل في المصدر) لبيان السبب أو الغرض من القيام بالفعل (يجيب على سؤال: لماذا Why?).",
    formula: "Action + to + Verb (base form)   /   in order to + Verb (base form)",
    points: [
      "يأتي بعد (to) الفعل مجرداً بدون أي إضافات.",
      "لا نستخدم (for + V-ing) هنا؛ الصحيح هو (to + مصدر)."
    ],
    examples: [
      { en: "He went to the airport to catch his flight.", ar: "ذهب إلى المطار لكي يلحق برحلته." },
      { en: "I'm calling to confirm my hotel reservation.", ar: "أتصل لتأكيد حجز الفندق الخاص بي." },
      { en: "She woke up early in order to pack her suitcase.", ar: "استيقظت باكراً لكي تحزم حقيبتها." }
    ],
    tip: "في الاختيار المتعدد: إذا كانت الجملة تجيب عن (لماذا ذهب/اتصل/اشترى؟)، اختر (to + المصدر) وليس (for + المصدر)."
  },
  {
    id: "u3-time-clauses",
    unit: "unit3",
    unitLabel: "Unit 3 (ص 30 — مهمة جداً)",
    title: "4. الجمل الزمنية في المستقبل (Time Clauses)",
    description: "تبدأ الجملة الزمنية بأدوات ربط زمنية مثل: (when, after, before, as soon as, until, while). وهذه من أكثر القواعد وروداً في الاختبار!",
    formula: "Main Clause (Future: will / going to) + Time Marker + Time Clause (Present Simple!)",
    points: [
      "القاعدة الذهبية: حتى لو كان المعنى في المستقبل، الفعل بعد (when / after / before / as soon as / until) يكون في المضارع البسيط (Present Simple) ولا نستخدم (will) أبداً داخل الجملة الزمنية!",
      "مع المفرد الغائب (he, she, it, the bus, Ali) نضيف (s / es) للفعل في المضارع البسيط.",
      "مع الجمع و (I, you, we, they) يبقى الفعل بدون (s).",
      "إذا بدأت الجملة بالأداة الزمنية نضع فاصلة (,) بين الجملتين."
    ],
    examples: [
      { en: "When the bus arrives, we will get on.", ar: "عندما تصل الحافلة، سنركب فيها. (لاحظ arrives مضارع بسيط وليست will arrive!)" },
      { en: "I will call you as soon as I land in Riyadh.", ar: "سأتصل بك حالما أهبط في الرياض." },
      { en: "Before you travel, check your passport.", ar: "قبل أن تسافر، تفقد جواز سفرك." },
      { en: "We will wait here until the rain stops.", ar: "سننتظر هنا حتى يتوقف المطر." }
    ],
    tip: "فخ الاختبار الشهير: When the bus _____, we will get on. الإجابة الصحيحة (arrives) لأن (the bus) مفرد ولأن جملة When لا تأخذ will!"
  },
  {
    id: "u3-prep-movement",
    unit: "unit3",
    unitLabel: "Unit 3 (ص 30–31)",
    title: "5. حروف الجر الدالة على الحركة (Prepositions of Movement)",
    description: "تصف اتجاه الحركة من مكان إلى آخر، وخاصة في المطار أو الشارع:",
    formula: "across (عبر سطح) | through (خلال/عبر نفق أو بوابة) | into (إلى داخل) | out of (إلى خارج) | toward (نحو)",
    points: [
      "into: الدخول إلى داخل مكان مغلق (walk into the terminal).",
      "out of: الخروج من مكان (get out of the taxi).",
      "through: المرور من خلال شيء محاط من الجوانب مثل الأمن أو النفق (go through security).",
      "across: العبور من جانب لآخر على سطح مثل الشارع أو الجسر (walk across the street).",
      "over / under: فوق / تحت (fly over the mountains).",
      "up / down: صعوداً / نزولاً (go up the escalator)."
    ],
    examples: [
      { en: "Passengers must walk through the security check.", ar: "يجب على المسافرين المرور عبر نقطة التفتيش الأمني." },
      { en: "Get into the car; we are leaving now.", ar: "اركب داخل السيارة؛ سنغادر الآن." },
      { en: "The plane flew over the ocean.", ar: "حلّقت الطائرة فوق المحيط." }
    ],
    tip: "تذكر الفرق: (through) مع الأمن/الباب/النفق، و(across) مع الشارع/الجسر، و(into) للدخول إلى غرفة أو سيارة."
  },
  {
    id: "u4-quantifiers",
    unit: "unit4",
    unitLabel: "Unit 4 (ص 34–35 — مهمة جداً)",
    title: "6. تعبيرات الكمية والمعدود وغير المعدود (Quantifiers)",
    description: "التمييز بين الأسماء المعدودة (تُجمع بـ s) وغير المعدودة (لا تُجمع وتُعامل معاملة المفرد) يحدد الكلمة الصحيحة:",
    formula: "Countable (plural): many, a few, how many  |  Uncountable: much, a little, how much  |  Both: a lot of, lots of, enough, some, any",
    points: [
      "A few (قليل للمعدود) و Many (كثير للمعدود): تأتي مع الأسماء المعدودة بصيغة الجمع فقط (apples, eggs, onions, books, bottles).",
      "A little (قليل لغير المعدود) و Much (كثير لغير المعدود): تأتي مع الأسماء غير المعدودة فقط (milk, water, sugar, salt, rice, money, time, parsley).",
      "A lot of / Lots of / Enough: تأتي مع الاثنين (المعدود الجمع وغير المعدود)!",
      "Some: في الجمل المثبتة والعرض والطلب (Would you like some tea?).",
      "Any: في الجمل المنفية والأسئلة (Do we have any milk? / We don't have any eggs.).",
      "How many (للمعدود الجمع) vs How much (لغير المعدود وللسؤال عن السعر)."
    ],
    examples: [
      { en: "We have a few apples and many oranges.", ar: "لدينا بضع تفاحات والكثير من البرتقال. (معدود جمع)" },
      { en: "There is only a little milk left, and not much sugar.", ar: "بقي القليل من الحليب فقط، وليس هناك الكثير من السكر. (غير معدود)" },
      { en: "Do we have enough parsley and olive oil?", ar: "هل لدينا ما يكفي من البقدونس وزيت الزيتون؟" },
      { en: "How much rice do we need? / How many tomatoes do we need?", ar: "كم نحتاج من الأرز؟ / كم نحتاج من الطماطم؟" }
    ],
    tip: "انتبه لسؤال الاختبار: Choose ALL the words used with plural countable nouns → الإجابة هي (a few) و (many) و (a lot of) و (enough)، بينما (a little) و (much) لغير المعدود فقط!"
  },
  {
    id: "u4-indefinite",
    unit: "unit4",
    unitLabel: "Unit 4 (ص 34–35)",
    title: "7. الضمائر غير المحددة (Something / Anything / Nothing)",
    description: "تُستخدم للإشارة إلى أشياء غير محددة، وتُعامل دائماً معاملة المفرد:",
    formula: "Something (مثبت/عرض)  |  Anything (سؤال/نفي)  |  Nothing (جملة مثبتة بمعنى النفي)",
    points: [
      "Something (شيء ما): في الجملة المثبتة، وأسئلة العرض والطلب المهذب.",
      "Anything (أي شيء): في السؤال العادي وفي الجملة المنفية التي تحتوي على (not / don't / isn't).",
      "Nothing (لا شيء): تحمل معنى النفي بذاتها، لذا لا تأتي أبداً مع (not) في نفس الجملة! (There is nothing = There isn't anything)."
    ],
    examples: [
      { en: "I'm hungry. I want something to eat.", ar: "أنا جائع. أريد شيئاً لآكله. (جملة مثبتة)" },
      { en: "Is there anything in the fridge? No, there isn't anything.", ar: "هل يوجد أي شيء في الثلاجة؟ لا، لا يوجد أي شيء." },
      { en: "There is nothing in the fridge.", ar: "لا يوجد شيء في الثلاجة. (لاحظ عدم وجود not مع nothing)" }
    ],
    tip: "ممنوع اجتماع نفيين! لا تقل أبداً (I don't have nothing)؛ الصحيح إما (I don't have anything) أو (I have nothing)."
  },
  {
    id: "u4-sequence",
    unit: "unit4",
    unitLabel: "Unit 4 (ص 35)",
    title: "8. كلمات الترتيب والتسلسل (Sequence Words)",
    description: "نستخدمها لترتيب خطوات الوصفة أو الأحداث بالترتيب الزمني:",
    formula: "First, ... → Then, ... → Next, ... → After that, ... → Finally, ...",
    points: [
      "First: تبدأ بها الخطوة الأولى دائماً.",
      "Then / Next / After that: للخطوات الوسطى (متبادلة الترتيب).",
      "Finally: للخطوة الأخيرة دائماً."
    ],
    examples: [
      { en: "First, wash the parsley. Then, chop it finely. Next, add tomatoes. Finally, pour olive oil.", ar: "أولاً، اغسل البقدونس. ثم، افرمه ناعماً. بعد ذلك، أضف الطماطم. أخيراً، اسكب زيت الزيتون." }
    ],
    tip: "في أسئلة ترتيب الجمل أو الفراغات: (First) للأولى و(Finally) للأخيرة."
  },
  {
    id: "u4-reflexive",
    unit: "unit4",
    unitLabel: "Unit 4 (ص 40)",
    title: "9. الضمائر الانعكاسية (Reflexive Pronouns)",
    description: "نستخدمها عندما يكون الفاعل والمفعول به نفس الشخص، أو للتأكيد أن الشخص قام بالعمل بنفسه (by + reflexive pronoun).",
    formula: "I→myself | you→yourself/yourselves | he→himself | she→herself | it→itself | we→ourselves | they→themselves",
    points: [
      "المفرد ينتهي بـ (-self): myself, yourself, himself, herself, itself.",
      "الجمع ينتهي بـ (-selves): ourselves, yourselves, themselves.",
      "احذر الأخطاء الشائعة: لا يوجد في الإنجليزية (hisself) أو (theirselves)! الصحيح (himself) و (themselves)."
    ],
    examples: [
      { en: "Omar cooked the dinner all by himself.", ar: "طبخ عمر العشاء كله بنفسه." },
      { en: "Be careful with that knife or you'll cut yourself.", ar: "احذر من تلك السكين وإلا ستجرح نفسك." },
      { en: "We enjoyed ourselves at the party.", ar: "استمتعنا بأنفسنا في الحفلة." }
    ],
    tip: "انتبه لـ (you): إذا كان الخطاب لشخص واحد فاستخدم (yourself)، وإذا كان لجمع (مثل: students / boys) فاستخدم (yourselves)."
  },
  {
    id: "u4-because-so",
    unit: "unit4",
    unitLabel: "Unit 4 (ص 40)",
    title: "10. أدوات الربط للسبب والنتيجة (Because vs. So)",
    description: "نربط بين جملتين لإظهار السبب والنتيجة:",
    formula: "Result + because + Reason (السبب)   |   Reason + , so + Result (النتيجة)",
    points: [
      "Because (لأن): يأتي بعدها السبب دائماً.",
      "So (لذلك): يأتي بعدها النتيجة دائماً، وغالباً يسبقها فاصلة (,)."
    ],
    examples: [
      { en: "I went to the supermarket because we ran out of milk.", ar: "ذهبت إلى السوبرماركت لأن الحليب نفد لدينا. (السبب بعد because)" },
      { en: "We ran out of milk, so I went to the supermarket.", ar: "نفد الحليب لدينا، لذلك ذهبت إلى السوبرماركت. (النتيجة بعد so)" }
    ],
    tip: "اسأل نفسك: هل الجملة الثانية هي السبب (لماذا؟) → اختر because. هل هي النتيجة (ما الذي ترتب على ذلك؟) → اختر so."
  },
  {
    id: "u4-directions",
    unit: "unit4",
    unitLabel: "Unit 4 (ص 40–41)",
    title: "11. حروف جر المكان وطلب الاتجاهات (Prepositions of Place & Directions)",
    description: "تُستخدم لوصف موقع المتاجر والأقسام في السوق أو المدينة:",
    formula: "next to (بجانب) | between ... and ... (بين) | across from (مقابل) | on the corner (على الزاوية) | near / far from",
    points: [
      "between دائماً تربط بين شيئين بـ (and): between the bank and the bakery.",
      "across from تعني في الجهة المقابلة من الشارع أو الممر.",
      "للسؤال عن المكان: Excuse me, where is the dairy section? / Can you tell me where...?"
    ],
    examples: [
      { en: "The bakery is across from the seafood section.", ar: "المخبز في الجهة المقابلة لقسم المأكولات البحرية." },
      { en: "The pharmacy is between the supermarket and the bank.", ar: "الصيدلية تقع بين السوبرماركت والبنك." }
    ],
    tip: "إذا وجدت كلمتين بينهما (and) بعد الفراغ، فالجواب غالباً (between)."
  },
  {
    id: "exp-summary",
    unit: "expansion",
    unitLabel: "Expansion Units 1–4 (ص 42–47)",
    title: "12. ملخص قسم التوسعة: الماء للحياة ومراجعة الوحدات 1–4",
    description: "يضم قسم التوسعة (صفحة 42 إلى 47) مراجعة شاملة لقواعد الوحدات 1–4 بالإضافة إلى نص القراءة المهم (Water for Life).",
    formula: "Water for Life: Freshwater (3%) vs Saltwater (97%) | Glaciers | Irrigation | Conservation",
    points: [
      "أهم أفكار نص Water for Life: معظم مياه الأرض مالحة (saltwater)، ونسبة المياه العذبة (freshwater) صغيرة جداً ومعظمها متجمد في الأنهار الجليدية (glaciers).",
      "نفس المياه موجودة على الأرض منذ عصور ما قبل التاريخ (prehistoric times) وتدور في دورة الماء.",
      "تُستخدم المياه في الشرب، وري المحاصيل الزراعية (irrigate crops)، والصناعة.",
      "يجب الحفاظ على المياه (preserve / conserve water) وعدم هدرها (waste) وحمايتها من التلوث (pollution).",
      "مراجعة سريعة لقواعد الوحدتين 1 و2 في ص 42–43: المضارع البسيط مع ظروف التكرار (always, usually, often, sometimes, never) + الماضي البسيط (V2 / didn't + V1) و(used to + V1 للعادة في الماضي)."
    ],
    examples: [
      { en: "Farmers irrigate their fields with water from rivers and reservoirs.", ar: "يروي المزارعون حقولهم بمياه الأنهار والخزانات." },
      { en: "We need to preserve glaciers and freshwater sources.", ar: "نحتاج إلى الحفاظ على الأنهار الجليدية ومصادر المياه العذبة." },
      { en: "People used to carry water from wells in the past.", ar: "اعتاد الناس في الماضي على حمل الماء من الآبار." }
    ],
    tip: "ركز على معاني الكلمات الخمس التي وردت في ملفك الأساسي: Glacier (نهر جليدي)، Preserve (يحافظ على)، Irrigate (يروي الأرض)، Ingredient (مكوّن)، Parsley (بقدونس)!"
  },

  // ==================== UNIT 5: SINCE WHEN? (pp. 48-57) ====================
  {
    id: "u5-present-perfect",
    unit: "unit5",
    unitLabel: "Unit 5 (ص 50–51)",
    title: "13. زمن المضارع التام (Present Perfect Tense)",
    description: "يُستخدم المضارع التام للتعبير عن حدث وقع في وقت غير محدد في الماضي وله أثر في الحاضر، أو حدث بدأ في الماضي وما زال مستمراً حتى الآن، أو للتعبير عن الخبرات والإنجازات.",
    usage: "1) حدث بدأ في الماضي وما زال مستمراً حتى الآن (مع for / since). 2) حدث وقع حديثاً أو انتهى للتو ونتيجته واضحة الآن (just / already / recently). 3) السؤال والنفي عن الخبرات والتجارب (ever / never / yet).",
    formula: "Subject + have / has + Past Participle (V3)",
    forms: {
      affirmative: "I / You / We / They + have ('ve) + V3  |  He / She / It + has ('s) + V3  —  مثال: She has invented a new app. (اخترعت تطبيقاً جديداً)",
      negative: "Subject + have not (haven't) / has not (hasn't) + V3  —  مثال: We haven't seen each other yet. (لم نرَ بعضنا بعد)",
      question: "Have / Has + Subject + (ever) + V3 ...?  —  مثال: Have you ever used a digital camera? (هل سبق لك استخدام كاميرا رقمية؟)",
      shortAnswers: "Yes, I/we/they have. / No, I/we/they haven't.  |  Yes, he/she/it has. / No, he/she/it hasn't."
    },
    points: [
      "الأفعال المنتظمة تأخذ (-ed) في التصريف الثالث مثل: invented, used, watched, discovered.",
      "الأفعال الشاذة لها تصريف ثالث (V3) يُحفظ مثل: be→been, have→had, see→seen, make→made, buy→bought, write→written, take→taken.",
      "كلمات دالة شائعة: since, for, already (في الإثبات), just (للتو), yet (في نهاية النفي والسؤال), ever (في السؤال), never (للنفي بدون not)."
    ],
    comparisonTable: {
      title: "أهم الأفعال الشاذة في الوحدة الخامسة (V1 → V2 → V3)",
      headers: ["المصدر (V1)", "الماضي (V2)", "التصريف الثالث (V3)", "المعنى"],
      rows: [
        ["be", "was / were", "been", "يكون"],
        ["have", "had", "had", "يمتلك"],
        ["see", "saw", "seen", "يرى"],
        ["make", "made", "made", "يصنع"],
        ["buy", "bought", "bought", "يشتري"],
        ["write", "wrote", "written", "يكتب"],
        ["take", "took", "taken", "يأخذ / يلتقط"],
        ["know", "knew", "known", "يعرف"]
      ]
    },
    commonMistakes: [
      { wrong: "He have lived here since 2020.", right: "He has lived here since 2020.", reasonAr: "المفرد الغائب (He / She / It) يأخذ has وليس have." },
      { wrong: "Have you ever saw Star Wars?", right: "Have you ever seen Star Wars?", reasonAr: "بعد have / has نستخدم التصريف الثالث (seen) وليس الماضي البسيط (saw)." },
      { wrong: "I haven't never used a typewriter.", right: "I have never used a typewriter.", reasonAr: "كلمة never تفيد النفي بنفسها، فلا نجمعها مع haven't." }
    ],
    examples: [
      { en: "Technology has changed our lives in many ways.", ar: "لقد غيّرت التكنولوجيا حياتنا بطرق عديدة." },
      { en: "I haven't recharged my phone yet.", ar: "لم أعد شحن هاتفي بعد." },
      { en: "Has Adnan taken over his father's restaurant? — Yes, he has.", ar: "هل تولّى عدنان إدارة مطعم والده؟ — نعم، فعل." }
    ],
    tip: "انتبه دائماً للفاعل (have للجمع و I/you — و has للمفرد) وللتصريف الثالث V3! ولا تنسَ أن yet تأتي في آخر النفي والسؤال فقط.",
    practice: [
      {
        id: "gp-u5-pp-1",
        type: "mcq",
        label: "اختيار من متعدد",
        prompt: "She _____ already _____ three photos with her new digital camera.",
        options: ["have / took", "has / taken", "has / took", "is / taken"],
        correct: 1,
        explanation: "الفاعل (She) مفرد فيأخذ (has)، وبعدها التصريف الثالث من take وهو (taken)."
      },
      {
        id: "gp-u5-pp-2",
        type: "fill",
        label: "أكمل الفراغ (Fill in the blank)",
        prompt: "Fadi and Adnan _____ (not / see) each other yet today.",
        accepted: ["haven't seen", "have not seen"],
        placeholder: "اكتب النفي في المضارع التام...",
        explanation: "الفاعل (Fadi and Adnan) جمع، وفي النفي نستخدم (haven't + V3) من الفعل see ليصبح (haven't seen)."
      },
      {
        id: "gp-u5-pp-3",
        type: "error",
        label: "تصحيح الخطأ (Error Correction)",
        prompt: "صحح الفعل الخطأ في الجملة: 'My brother have bought a new laptop recently.'",
        accepted: ["has bought", "has"],
        placeholder: "اكتب التصحيح (مثل: has bought)...",
        explanation: "(My brother) مفرد غائب، لذا الخطأ هو (have) والصحيح (has bought)."
      },
      {
        id: "gp-u5-pp-4",
        type: "build",
        label: "تكوين سؤال (Question Formation)",
        prompt: "رتّب الكلمات لتكوين سؤال صحيح وإجابة قصيرة تبدأ بـ Have:",
        words: ["you", "Have", "visited", "ever", "a science museum", "?"],
        accepted: ["Have you ever visited a science museum?", "Have you ever visited a science museum"],
        explanation: "الترتيب الصحيح للسؤال في المضارع التام هو: Have + Subject + ever + V3 + Object?"
      }
    ]
  },
  {
    id: "u5-pp-vs-past",
    unit: "unit5",
    unitLabel: "Unit 5 (ص 50–51)",
    title: "14. الفرق بين المضارع التام والماضي البسيط (Present Perfect vs. Simple Past)",
    description: "من أهم نقاط الاختبار في الوحدة الخامسة! الفرق الأساسي يعتمد على: هل الحدث انتهى في وقت محدد في الماضي (Simple Past) أم ما زال مستمراً أو وقته غير محدد (Present Perfect)؟",
    usage: "الماضي البسيط (Simple Past) لحدث بدأ وانتهى في الماضي مع وقت محدد (yesterday, last year, in 1973, ago). المضارع التام (Present Perfect) لحدث بدأ في الماضي وما زال مستمراً للحاضر (since, for) أو وقع دون ذكر وقت محدد.",
    formula: "Simple Past: S + V2 (in 1950 / last week / ago)   VS   Present Perfect: S + have/has + V3 (since 1950 / for years)",
    forms: {
      affirmative: "Past: Martin Cooper invented the cell phone in 1973. (انتهى عام 1973)  |  Perfect: People have used cell phones since 1973. (ما زالوا يستخدمونها للآن)",
      negative: "Past: He didn't buy a printer yesterday.  |  Perfect: He hasn't bought a printer yet.",
      question: "Past: When did you buy your laptop? (تحديد وقت في الماضي)  |  Perfect: How long have you had your laptop? (مدة مستمرة للآن)",
      shortAnswers: "Past: Yes, I did. / No, I didn't.  |  Perfect: Yes, I have. / No, I haven't."
    },
    points: [
      "سؤال (When...?) يسأل عن وقت محدد انتهى في الماضي، لذا يأتي دائماً مع الماضي البسيط (did + V1)!",
      "سؤال (How long...?) أو (Since when...?) يسأل عن مدة مستمرة حتى الآن، لذا يأتي مع المضارع التام!",
      "انتبه لوجود سنة مسبوقة بـ (in) → ماضي بسيط (in 1903)، أما سنة مسبوقة بـ (since) → مضارع تام (since 1903)."
    ],
    comparisonTable: {
      title: "مقارنة سريعة: Present Perfect مقابل Simple Past",
      headers: ["وجه المقارنة", "Present Perfect (المضارع التام)", "Simple Past (الماضي البسيط)"],
      rows: [
        ["التركيب", "have / has + V3", "V2 (التصريف الثاني) / didn't + V1"],
        ["الحالة الزمنية", "بدأ في الماضي ومستمر الآن، أو وقته غير محدد", "بدأ وانتهى تماماً في وقت محدد بالماضي"],
        ["الكلمات المفتاحية", "since, for, already, just, yet, ever, never", "yesterday, last..., ...ago, in 1995, when"],
        ["أداة السؤال الشائعة", "How long / Since when ...?", "When / What year ...?"],
        ["مثال تطبيقي", "I have lived in Riyadh for 6 years. (ما زلت أعيش)", "I lived in Jeddah in 2018. (انتهى)"]
      ]
    },
    commonMistakes: [
      { wrong: "I have bought this camera last week.", right: "I bought this camera last week.", reasonAr: "وجود وقت محدد منتهٍ (last week) يمنع المضارع التام ويوجب الماضي البسيط." },
      { wrong: "The Wright brothers have invented the airplane in 1903.", right: "The Wright brothers invented the airplane in 1903.", reasonAr: "حرف الجر (in + سنة ماضية) يدل على حدث منتهٍ، فيُستخدم الماضي البسيط." },
      { wrong: "How long did you know Ali? (وهما ما زالا صديقين)", right: "How long have you known Ali?", reasonAr: "الصداقة ما زالت مستمرة للآن، لذا نستخدم المضارع التام." }
    ],
    examples: [
      { en: "Percy Spencer invented the microwave in 1946.", ar: "اخترع بيرسي سبنسر الميكروويف عام 1946. (حدث ماضٍ بسنة محددة: in 1946)" },
      { en: "People have used microwave ovens since 1967.", ar: "يستخدم الناس أفران الميكروويف منذ عام 1967. (مستمر حتى الآن: since 1967)" },
      { en: "When did you get your smartphone? — I got it two months ago.", ar: "متى حصلت على هاتفك الذكي؟ — حصلت عليه قبل شهرين." }
    ],
    tip: "مفتاح الحل في الاختبار: ابحث عن (in + سنة / yesterday / last / ago / When) ← اختر ماضي بسيط. ابحث عن (since / for / yet / already / How long) ← اختر مضارع تام.",
    practice: [
      {
        id: "gp-u5-pvp-1",
        type: "mcq",
        label: "اختيار من متعدد",
        prompt: "George Lucas _____ Star Wars in 1977, and fans _____ it ever since.",
        options: ["has made / loved", "made / have loved", "makes / love", "has made / have loved"],
        correct: 1,
        explanation: "الجزء الأول فيه سنة محددة (in 1977) فيأخذ الماضي البسيط (made)، والجزء الثاني فيه (ever since) فيأخذ المضارع التام (have loved)."
      },
      {
        id: "gp-u5-pvp-2",
        type: "fill",
        label: "أكمل الفراغ (Fill in the blank)",
        prompt: "I _____ (buy) this smartphone yesterday at the mall.",
        accepted: ["bought"],
        placeholder: "اكتب صيغة الفعل الصحيحة...",
        explanation: "وجود كلمة (yesterday) يحدد وقتاً منتهياً في الماضي، لذا نستخدم الماضي البسيط (bought)."
      },
      {
        id: "gp-u5-pvp-3",
        type: "error",
        label: "تصحيح الخطأ (Error Correction)",
        prompt: "صحح الخطأ في الجملة: 'We have visited the museum two weeks ago.'",
        accepted: ["visited"],
        placeholder: "اكتب الفعل المصحح بدلاً من have visited...",
        explanation: "كلمة (ago) تدل على ماضٍ منتهٍ، لذا الصحيح هو الماضي البسيط (visited) بدون have."
      },
      {
        id: "gp-u5-pvp-4",
        type: "build",
        label: "تكوين جملة (Sentence Formation)",
        prompt: "رتّب الكلمات لتكوين سؤال صحيح بالماضي البسيط:",
        words: ["you", "did", "When", "your", "printer", "buy", "?"],
        accepted: ["When did you buy your printer?", "When did you buy your printer"],
        explanation: "السؤال بـ (When) عن وقت منتهٍ يستخدم الماضي البسيط: When + did + Subject + V1?"
      }
    ]
  },
  {
    id: "u5-for-since",
    unit: "unit5",
    unitLabel: "Unit 5 (ص 50–51)",
    title: "15. المضارع التام مع (For) و (Since)",
    description: "نستخدم كلا من (for) و(since) مع المضارع التام لبيان استمرار الحدث، لكن الفرق جوهري بين (طول المدة) و(نقطة البداية).",
    usage: "For (لمدة) = يأتي بعدها مقدار/طول المدة الزمنية المحسوبة. Since (منذ) = يأتي بعدها نقطة البداية التي انطلق منها الحدث (سنة، شهر، يوم، ساعة، جملة في الماضي البسيط).",
    formula: "for + length of time (2 hours, 5 years, a long time)   |   since + starting point (1999, Monday, May, I was young)",
    forms: {
      affirmative: "People have had credit cards since 1950.  /  People have had credit cards for over 70 years.",
      negative: "We haven't seen each other for five years.  /  We haven't seen each other since high school.",
      question: "Have you worked at this bank for a long time?  /  Have you lived here since 2018?",
      shortAnswers: "Yes, I have (worked here for 5 years). / No, I haven't."
    },
    points: [
      "استخدم (for) مع: a minute, two hours, three days, five weeks, six months, 10 years, a decade, a century, a long time, ages.",
      "استخدم (since) مع: 8 o'clock, Monday, yesterday, last week, January, 2015, high school, childhood, وجملة ماضي بسيط مثل (since I moved here).",
      "قاعدة ذهبية: إذا كانت المدة تحتوي على رقم + وحدة زمنية جمع (3 years / 4 days) أو أداة (a / an) مثل (a month / a long time) ← غالباً (for)! أما إذا كانت اسماً محدداً لبداية الوقت (2020 / Friday / yesterday) ← (since)!"
    ],
    comparisonTable: {
      title: "جدول مقارنة شامل: For مقابل Since",
      headers: ["أداة الربط", "المعنى والقاعدة", "أمثلة صحيحة", "جملة مثال"],
      rows: [
        ["For", "لمدة — يليها طول الفترة الزمنية (كم استمر؟)", "for 10 minutes, for 3 days, for 5 years, for a long time, for ages", "He has worked here for 5 years."],
        ["Since", "منذ — يليها وقت بداية الحدث (متى بدأ؟)", "since 9 a.m., since Tuesday, since April, since 2019, since I was 10", "He has worked here since 2019."]
      ]
    },
    commonMistakes: [
      { wrong: "I have studied English since three years.", right: "I have studied English for three years.", reasonAr: "(three years) مقدار مدة زمنية وليس نقطة بداية، فتأخذ for." },
      { wrong: "She has had this laptop for last September.", right: "She has had this laptop since last September.", reasonAr: "(last September) نقطة بداية محددة (الشهر الماضي)، فتأخذ since." },
      { wrong: "They have lived here since I have been a child.", right: "They have lived here since I was a child.", reasonAr: "الجملة التي تأتي بعد since تكون في الماضي البسيط (was) وليس المضارع التام." }
    ],
    examples: [
      { en: "People have flown on airplanes since 1903.", ar: "يسافر الناس بالطائرات منذ عام 1903." },
      { en: "Audiences have watched movies for more than a century.", ar: "يشاهد الجمهور الأفلام منذ أكثر من قرن." },
      { en: "I haven't eaten anything since breakfast.", ar: "لم آكل أي شيء منذ الإفطار." }
    ],
    tip: "انتبه لكلمة (last): مثلاً (since last year / since last Monday) لأنها نقطة بداية، بينما (for the last two years) تأخذ for لوجود عدد (two years)!",
    practice: [
      {
        id: "gp-u5-fs-1",
        type: "mcq",
        label: "اختيار من متعدد",
        prompt: "Fadi has worked in the accounting department _____ about a year.",
        options: ["since", "for", "ago", "in"],
        correct: 1,
        explanation: "(about a year) تعبر عن طول المدة الزمنية (سنة تقريباً)، لذا نستخدم (for)."
      },
      {
        id: "gp-u5-fs-2",
        type: "fill",
        label: "أكمل الفراغ (Fill in the blank)",
        prompt: "People have had ballpoint pens _____ 1888.",
        accepted: ["since"],
        placeholder: "اكتب for أو since...",
        explanation: "(1888) سنة محددة تمثل نقطة البداية، لذا نستخدم (since)."
      },
      {
        id: "gp-u5-fs-3",
        type: "error",
        label: "تصحيح الخطأ (Error Correction)",
        prompt: "صحح الكلمة الخطأ في الجملة: 'He has owned this wristwatch since six months.'",
        accepted: ["for"],
        placeholder: "اكتب الكلمة الصحيحة بدلاً من since...",
        explanation: "(six months) مدة زمنية محسوبة فتأخذ (for) وليس (since)."
      },
      {
        id: "gp-u5-fs-4",
        type: "build",
        label: "تكوين جملة (Sentence Formation)",
        prompt: "رتّب الكلمات لتكوين جملة صحيحة مع since:",
        words: ["since", "known", "I", "elementary school", "have", "him", "."],
        accepted: ["I have known him since elementary school.", "I have known him since elementary school"],
        explanation: "الترتيب الصحيح: Subject + have + V3 + Object + since + starting point."
      }
    ]
  },
  {
    id: "u5-how-long",
    unit: "unit5",
    unitLabel: "Unit 5 (ص 50–51)",
    title: "16. تكوين الأسئلة باستخدام (How long ...?)",
    description: "نستخدم أداة الاستفهام (How long) ومعناها (كم المدة / منذ متى) للسؤال عن طول الفترة التي استمر فيها الحدث من الماضي وحتى الآن، ويُجاب عنها بـ (for) أو (since).",
    usage: "للسؤال عن مدة امتلاك شيء، أو مدة العيش في مكان، أو مدة استخدام اختراع أو القيام بعمل ما زال مستمراً.",
    formula: "How long + have / has + Subject + Past Participle (V3) + ... ?",
    forms: {
      affirmative: "الإجابة بـ for: I've had my cell phone for two years.  |  الإجابة بـ since: I've had it since 2024.",
      negative: "يمكن نفي الإجابة بمدة لم يحدث فيها الشيء: I haven't used it for weeks.",
      question: "How long have you studied English?  |  How long has IBM produced computers?  |  Since when have people used credit cards?",
      shortAnswers: "For three years.  /  Since 1950.  /  Since last month."
    },
    points: [
      "احذر من الخطأ الشائع: لا تستخدم (How long do/does you have...?) للسؤال عن مدة بدأت في الماضي! الصحيح (How long have you had...?).",
      "تذكر أن الفعل الرئيسي في السؤال يكون في التصريف الثالث (V3): مثل (had, lived, worked, used, known).",
      "أداة السؤال (Since when...?) تسأل أيضاً عن نقطة البداية ويُجاب عنها بـ (Since...)."
    ],
    comparisonTable: {
      title: "مقارنة صيغ الأسئلة الزمنية في الوحدة 5",
      headers: ["أداة السؤال", "الزمن المستخدم", "الغرض من السؤال", "مثال وإجابة"],
      rows: [
        ["How long...?", "Present Perfect (have/has + V3)", "السؤال عن مدة مستمرة حتى الآن", "How long have you had it? — For 3 years."],
        ["Since when...?", "Present Perfect (have/has + V3)", "السؤال عن نقطة بداية الحدث المستمر", "Since when have they lived here? — Since 2021."],
        ["When...?", "Simple Past (did + V1)", "السؤال عن وقت محدد انتهى في الماضي", "When did you buy it? — Last year."]
      ]
    },
    commonMistakes: [
      { wrong: "How long do you live in Riyadh?", right: "How long have you lived in Riyadh?", reasonAr: "السؤال عن مدة بدأت في الماضي وما زالت مستمرة يتطلب المضارع التام (have lived) وليس المضارع البسيط." },
      { wrong: "How long has he have that laptop?", right: "How long has he had that laptop?", reasonAr: "بعد (has) نضع التصريف الثالث (had) وليس المصدر (have)." }
    ],
    examples: [
      { en: "How long have you had a digital camera? — I've had it for a year.", ar: "منذ متى وأنت تمتلك كاميرا رقمية؟ — أمتلكها منذ سنة." },
      { en: "How long has your uncle worked at the hospital? — Since 2016.", ar: "كم المدة التي عمل فيها عمك في المستشفى؟ — منذ عام 2016." },
      { en: "Since when have people used the printing press? — Since the 1400s.", ar: "منذ متى يستخدم الناس المطبعة؟ — منذ القرن الخامس عشر." }
    ],
    tip: "إذا رأيت في الإجابة (For + مدة) أو (Since + بداية وقت)، فأداة السؤال الصحيحة هي (How long + have/has + S + V3)!",
    practice: [
      {
        id: "gp-u5-hl-1",
        type: "mcq",
        label: "اختيار من متعدد",
        prompt: "_____ has Sara studied French? — For four years.",
        options: ["When", "How long", "How many", "Why"],
        correct: 1,
        explanation: "الإجابة فيها (For four years) وهي مدة زمنية، لذا نسأل بـ (How long)."
      },
      {
        id: "gp-u5-hl-2",
        type: "fill",
        label: "أكمل الفراغ (Fill in the blank)",
        prompt: "How long _____ you _____ (have) this wristwatch? — Since last Eid.",
        accepted: ["have / had", "have had", "have, had"],
        placeholder: "اكتب الكلمتين مثل: have / had...",
        explanation: "الفاعل (you) يأخذ (have)، والتصريف الثالث من الفعل have هو (had): How long have you had...?"
      },
      {
        id: "gp-u5-hl-3",
        type: "error",
        label: "تصحيح الخطأ (Error Correction)",
        prompt: "صحح الخطأ في السؤال: 'How long are you knowing your best friend?'",
        accepted: ["have you known"],
        placeholder: "اكتب التصحيح بدلاً من are you knowing...",
        explanation: "للسؤال بـ How long عن معرفة مستمرة من الماضي للحاضر نستخدم المضارع التام: (have you known)."
      },
      {
        id: "gp-u5-hl-4",
        type: "build",
        label: "تكوين سؤال (Question Formation)",
        prompt: "رتّب الكلمات لتكوين سؤال صحيح بـ How long:",
        words: ["lived", "How long", "in Dammam", "has", "Omar", "?"],
        accepted: ["How long has Omar lived in Dammam?", "How long has Omar lived in Dammam"],
        explanation: "الترتيب الصحيح: How long + has + Omar + lived + in Dammam?"
      }
    ]
  },
  {
    id: "u5-passive-voice",
    unit: "unit5",
    unitLabel: "Unit 5 (ص 57 — مهم جداً)",
    title: "17. المبني للمجهول (Passive Voice: Simple Present, Present Perfect & Simple Past)",
    description: "نستخدم المبني للمجهول عندما يكون التركيز على الحدث أو الشيء الذي وقع عليه الفعل (المفعول به) أكثر من الفاعل، أو عندما يكون الفاعل غير معروف أو غير مهم. وإذا أردنا ذكر الفاعل نضع قبله (by).",
    usage: "1) المضارع البسيط المجهول: للحقائق العامة والعادات. 2) الماضي البسيط المجهول: للاختراعات والأحداث المكتملة في الماضي. 3) المضارع التام المجهول: لأحداث بدأت أو تغيّرت وما زال أثرها قائماً حتى الآن.",
    formula: "Object (نائب الفاعل) + [am/is/are | was/were | have/has been] + V3 + (by + Agent)",
    forms: {
      affirmative: "Present: English is spoken worldwide.  |  Past: The telephone was invented in 1876.  |  Perfect: Our lives have been changed by technology.",
      negative: "Present: Paper isn't made from plastic.  |  Past: The film wasn't filmed in Paris.  |  Perfect: The device hasn't been tested yet.",
      question: "Present: Is the Internet used everywhere?  |  Past: When was the light bulb invented?  |  Perfect: Have the printers been fixed?",
      shortAnswers: "Yes, it is. / No, it isn't.  |  Yes, it was. / No, it wasn't.  |  Yes, they have. / No, they haven't."
    },
    points: [
      "خطوات التحويل من المعلوم (Active) إلى المجهول (Passive): 1) اجعل المفعول به في أول الجملة كفاعل جديد. 2) اختر فعل (be) المناسب لزمن الجملة ومفرد/جمع المفعول به. 3) حوّل الفعل الأساسي إلى التصريف الثالث (V3). 4) أضف (by + الفاعل الأصلي) عند الحاجة.",
      "انتبه للمفرد والجمع الجديد! مثلاً: Active: Technology has changed our lives. ← (our lives) جمع، فتأخذ (have been changed) وليس has!",
      "في المضارع التام المجهول لا تنسَ كلمة (been) بين (have/has) والتصريف الثالث (V3)."
    ],
    comparisonTable: {
      title: "جدول تحويل المبني للمعلوم إلى المبني للمجهول في الأزمنة الثلاثة",
      headers: ["الزمن (Tense)", "صيغة المعلوم (Active)", "صيغة المجهول (Passive)", "مثال تطبيقي (Passive)"],
      rows: [
        ["Simple Present (المضارع البسيط)", "V1 / V1+s", "am / is / are + V3", "The Internet is used by millions of people."],
        ["Simple Past (الماضي البسيط)", "V2 / did + V1", "was / were + V3", "The microwave was invented by Percy Spencer."],
        ["Present Perfect (المضارع التام)", "have / has + V3", "have / has + been + V3", "New techniques have been developed recently."]
      ]
    },
    commonMistakes: [
      { wrong: "The cell phone was invent in 1973.", right: "The cell phone was invented in 1973.", reasonAr: "في المبني للمجهول يأتي بعد (be) التصريف الثالث (V3: invented) وليس المصدر." },
      { wrong: "Many apps have created since 2010.", right: "Many apps have been created since 2010.", reasonAr: "التطبيقات لا تصنع نفسها! نحتاج (been) قبل التصريف الثالث في المضارع التام المجهول." },
      { wrong: "Digital cameras is used by photographers.", right: "Digital cameras are used by photographers.", reasonAr: "(Digital cameras) جمع، لذا تأخذ (are) وليس (is)." }
    ],
    examples: [
      { en: "Active: Millions of people use the Internet. → Passive: The Internet is used by millions of people.", ar: "يستخدم الملايين الإنترنت ← يُستخدم الإنترنت من قِبل ملايين الأشخاص. (مضارع بسيط)" },
      { en: "Active: Alexander Graham Bell invented the telephone. → Passive: The telephone was invented by Alexander Graham Bell.", ar: "اخترع ألكسندر بيل الهاتف ← اختُرع الهاتف على يد ألكسندر بيل. (ماضي بسيط)" },
      { en: "Active: Special effects have amazed audiences. → Passive: Audiences have been amazed by special effects.", ar: "أبهرت المؤثرات الجمهور ← أُبهر الجمهور بالمؤثرات الخاصة. (مضارع تام)" }
    ],
    tip: "تأكد أولاً من الفاعل الجديد: هل هو الذي يقوم بالفعل أم يقع عليه الفعل؟ ثم حدد الزمن (مضارع am/is/are — ماضي was/were — مضارع تام have/has been) وتأكد من التصريف الثالث V3.",
    practice: [
      {
        id: "gp-u5-pas-1",
        type: "mcq",
        label: "اختيار من متعدد",
        prompt: "The first successful gas stove _____ in 1826.",
        options: ["invented", "was invented", "has been invented", "is invented"],
        correct: 1,
        explanation: "الموقد لا يخترع نفسه (مبني للمجهول)، ووجود السنة الماضية (in 1826) يوجب الماضي البسيط المجهول (was invented)."
      },
      {
        id: "gp-u5-pas-2",
        type: "fill",
        label: "أكمل الفراغ (Fill in the blank)",
        prompt: "Our daily lives _____ (change) by smartphones since 2007. [Present Perfect Passive]",
        accepted: ["have been changed"],
        placeholder: "اكتب صيغة المضارع التام المجهول...",
        explanation: "(Our daily lives) جمع، وفي المضارع التام المجهول نضع (have been + V3): (have been changed)."
      },
      {
        id: "gp-u5-pas-3",
        type: "error",
        label: "تصحيح الخطأ (Error Correction)",
        prompt: "صحح الخطأ في الجملة: 'Smartphones are use by billions of people every day.'",
        accepted: ["are used", "used"],
        placeholder: "اكتب التصحيح (مثل: are used)...",
        explanation: "في المبني للمجهول بعد (are) نحتاج التصريف الثالث (used) وليس المصدر (use)."
      },
      {
        id: "gp-u5-pas-4",
        type: "build",
        label: "تكوين جملة مبنية للمجهول (Passive Sentence)",
        prompt: "حوّل إلى المبني للمجهول بترتيب الكلمات: (Active: Gutenberg invented the printing press.)",
        words: ["by", "The printing press", "invented", "Gutenberg", "was", "."],
        accepted: ["The printing press was invented by Gutenberg.", "The printing press was invented by Gutenberg"],
        explanation: "المفعول به (The printing press) + was + التصريف الثالث (invented) + by + الفاعل (Gutenberg)."
      }
    ]
  }
];
