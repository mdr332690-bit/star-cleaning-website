import type { Language } from './content'

export const propertyImageNote = {
  en: 'Illustrative image. It does not show a completed Star Cleaning project.',
  ar: 'صورة توضيحية لا تعرض مشروعاً نفذته ستار كلينينج.',
}

// Confirmed enquiry areas for both property services. Other locations are
// checked case by case and do not belong in the Service schema.
export const propertyServiceAreas = [
  { id: 'wafra', name: { en: 'Al Wafra', ar: 'الوفرة' } },
  { id: 'abdali', name: { en: 'Al Abdali', ar: 'العبدلي' } },
] as const

export const jakhourService = {
  id: 'jakhour' as const,
  anchor: 'jakhour-cleaning',
  icon: 'home' as const,
  image: 'jakhour-cleaning-kuwait.webp',
  imageAlt: {
    en: 'Illustration of a male cleaner using a sofa-cleaning wand on a jakhour majlis seat',
    ar: 'رسم توضيحي لعامل ينظف قنفة مجلس جاخور بجهاز شفط',
  },
  title: { en: 'Jakhour Cleaning', ar: 'تنظيف الجواخير' },
  description: {
    en: 'Get your jakhour ready for guests or clean up after a gathering in Al Wafra or Al Abdali.',
    ar: 'جهّز مجلس الجاخور لاستقبال الضيوف أو اطلب تنظيفه بعد التجمعات في الوفرة أو العبدلي.',
  },
  detail: {
    en: 'For a seating-only visit, tell us which cushions, upholstered seats and rugs need attention, including any delicate fabric or old stains. For a wider clean, list the guest entrance, accessible floors and surfaces, guest bathroom and kitchen. Our team confirms the tasks and quote before booking.',
    ar: 'إذا كل اللي تحتاجه غسيل قنفات أو غسيل زوالي المجلس، أرسل صورها واذكر نوع القماش والبقع القديمة إن وجدت. وإذا تبي تنظيف أوسع، حدّد مدخل الضيوف والأرضيات والأسطح المتاحة ومطبخ الضيافة والحمام. نتفق معك على الشغل والسعر قبل الحجز.',
  },
  includes: {
    en: ['Sofas, cushions, rugs and fitted carpets', 'Majlis, diwaniya and family or guest seating', 'Accessible floors, kitchen surfaces and bathrooms', 'Deep cleaning for agreed areas'],
    ar: ['الكنب والمخدات والسجاد والموكيت', 'المجالس والديوانيات وجلسات العائلة والضيوف', 'الأرضيات المتاحة وأسطح المطبخ والحمامات', 'تنظيف عميق للمساحات المتفق عليها'],
  },
  page: {
    slug: 'jakhour-cleaning',
    heading: { en: 'Jakhour and Majlis Cleaning in Kuwait', ar: 'تنظيف الجواخير والمجالس في الكويت' },
    title: {
      en: 'Jakhour & Majlis Cleaning | Wafra & Abdali | Star Cleaning',
      ar: 'تنظيف جواخير ومجالس في الوفرة والعبدلي | ستار كلينينج',
    },
    description: {
      en: 'Get your jakhour ready for guests in Wafra or Abdali, Kuwait. Ask about majlis, sofa, rug and floor cleaning. Share your map pin and get a quote.',
      ar: 'تنظيف الجاخور قبل العزيمة أو بعدها في الوفرة والعبدلي. اتفق معنا على غسيل القنفات والزوالي وتنظيف المجلس والأرضيات. أرسل موقعك لطلب عرض سعر.',
    },
    intro: {
      en: 'Star Cleaning’s professional male team cleans the indoor guest areas of jakhours in Al Wafra and Al Abdali. Choose a focused majlis and diwaniya clean before a family gathering, or add the guest bathroom, kitchen and other rooms you used during the weekend.',
      ar: 'إذا تدور على شركة تنظيف جواخير قبل عزيمة أو جمعة عائلية، يجهّز فريق ستار كلينينج الرجالي المحترف مجلس الجاخور في الوفرة أو العبدلي. تقدر تطلب تنظيف ديوانية وجلسات الضيوف، أو تضيف حمام الضيوف والمطبخ والغرف اللي استخدمتوها بعد الويكند.',
    },
    planningTitle: {
      en: 'Planning a jakhour visit in Al Wafra or Al Abdali',
      ar: 'ترتيب زيارة تنظيف الجاخور في الوفرة أو العبدلي',
    },
    planning: {
      en: 'Send a map pin, gate or access instructions, photos of the seating and floors and your preferred visit date. If you are preparing for guests, tell us when the majlis needs to be ready. Weekend and holiday slots depend on availability. We confirm the scope and quote before you book.',
      ar: 'أرسل موقع الجاخور على الخريطة وتعليمات الدخول من البوابة وصور الجلسات والأرضيات والموعد المفضل. إذا كان التنظيف قبل مناسبة، حدّد وقت استقبال الضيوف. زيارات عطلة نهاية الأسبوع والعطلات حسب التوافر، ونؤكد نطاق العمل وعرض السعر قبل الحجز.',
    },
    careTitle: { en: 'After a gathering or before guests arrive', ar: 'التنظيف بعد التجمعات أو قبل استقبال الضيوف' },
    care: {
      en: 'Before guests arrive, tell us which seating, rugs and paths must be ready first, and allow time for fabrics to dry after cleaning. After a gathering, point out sand carried in from the entrance, spills and kitchen surfaces that need attention. Visits cover the agreed guest and living spaces.',
      ar: 'قبل العزيمة حدّد الجلسات والممرات اللي لازم تكون جاهزة أول، واحسب وقت جفاف القنفات والزوالي. بعد العزيمة بيّن لنا أماكن الرمل اللي دخل من المدخل والبقع على الجلسات والأسطح اللي تحتاج عناية في المطبخ.',
    },
    compareId: 'farmhouse',
    compareIntro: {
      en: 'For a property with a separate residence or several family rooms, see:',
      ar: 'إذا كان الموقع يضم بيت مزرعة أو عدة غرف عائلية، تعرّف على خدمة:',
    },
    question: {
      en: 'Can I book a jakhour clean in Al Wafra or Al Abdali?',
      ar: 'هل يمكن طلب تنظيف جاخور الوفرة أو تنظيف جاخور العبدلي؟',
    },
    answer: {
      en: 'Yes. Share the map pin, the rooms and seating you want cleaned and your preferred date. We will confirm travel and access arrangements, availability and the quote before booking.',
      ar: 'نعم. شارك موقع الجاخور والغرف والجلسات المطلوب تنظيفها والموعد المفضل. نؤكد ترتيبات الوصول وتوافر الموعد وعرض السعر قبل الحجز.',
    },
  },
  coverage: {
    heading: { en: 'Jakhour cleaning areas and access', ar: 'مناطق تنظيف الجواخير وترتيبات الدخول' },
    wafra: {
      en: 'Send the map pin and the route to the guest entrance. If sand has been tracked into the majlis, show us which rugs and paths need priority before the gathering.',
      ar: 'لطلب تنظيف جواخير الوفرة، أرسل اللوكيشن وطريق مدخل الضيوف. إذا دخل الرمل للمجلس، بيّن الزوالي والممرات اللي تبي نبدأ فيها قبل العزيمة.',
    },
    abdali: {
      en: 'Identify the gate and which building houses the majlis. Tell us who can open the gate and the time guests are due so we can check the visit schedule.',
      ar: 'لطلب تنظيف جواخير العبدلي، حدّد البوابة ومبنى المجلس. اذكر من يفتح البوابة ووقت وصول الضيوف عشان نراجع وقت الزيارة.',
    },
  },
  whatsappMessage: {
    en: 'Hello Star Cleaning Kuwait, I’d like a quote for Jakhour Cleaning. I’ll share the area, map pin, preferred date and rooms to clean.',
    ar: 'مرحباً ستار كلينينج، أود طلب عرض سعر لتنظيف الجاخور. سأشارك المنطقة ورابط الموقع والموعد المفضل والغرف المطلوب تنظيفها.',
  },
  detailImage: {
    file: 'jakhour-carpet-cleaning.webp',
    alt: {
      en: 'Illustrative male cleaner using a carpet extraction machine beside seating in a Kuwaiti jakhour',
      ar: 'صورة توضيحية لعامل يستخدم جهاز تنظيف السجاد بجانب جلسة في جاخور كويتي',
    },
  },
  faqs: {
    en: [
      ['Can I enquire about jakhour cleaning in Kabd?', 'Send the exact map pin, access details and preferred date. We check Kabd enquiries individually and confirm coverage and availability before a booking.'],
      ['What does a jakhour or rest house clean cover?', 'We agree a list of indoor guest and living spaces, such as a majlis, diwaniya, kitchenette and bathrooms. Yard washing, stalls and animal areas fall outside this service.'],
      ['What determines the jakhour cleaning quote?', 'Share the number of rooms, upholstered seats and rugs, any stains and your deadline. These details let us assess the agreed work and confirm a quote before booking.'],
      ['Can I arrange cleaning before a weekend or holiday gathering?', 'Ask about available dates and tell us when guests are expected. Share the rooms in priority order so we can discuss what can be completed in the time available.'],
      ['Can you clean the majlis sofas and carpets in the same visit?', 'We can assess both for the same visit. Share photos, the seat count, carpet sizes and any care labels or existing stains so we can agree a suitable scope.'],
    ],
    ar: [
      ['هل أقدر أستفسر عن تنظيف جواخير كبد؟', 'أرسل اللوكيشن الدقيق وطريقة الدخول والموعد اللي تبيه. نراجع كل طلب في كبد ونؤكد التغطية وتوافر الموعد قبل الحجز.'],
      ['شنو يشمل غسيل جاخور أو تنظيف استراحات؟', 'نتفق معك على مساحات الضيافة والمعيشة الداخلية، مثل المجلس والديوانية والمطبخ الصغير والحمامات. تنظيف حوش الجاخور والإسطبلات وأماكن الحيوانات خارج نطاق الخدمة.'],
      ['شلون تحددون سعر تنظيف الجاخور؟', 'أرسل عدد الغرف والقنفات والزوالي، وصور البقع إن وجدت، والوقت اللي تحتاج فيه الجاخور جاهز. نراجع الطلب ونؤكد السعر قبل الحجز.'],
      ['هل يمكن ترتيب التنظيف قبل عطلة نهاية الأسبوع أو مناسبة؟', 'استفسر عن المواعيد المتاحة واذكر وقت وصول الضيوف. رتّب الغرف بحسب الأولوية حتى نناقش ما يمكن إنجازه في الوقت المتاح.'],
      ['هل يمكن تنظيف كنب المجلس والسجاد في الزيارة نفسها؟', 'يمكن تقييمهما للزيارة نفسها. أرسل الصور وعدد المقاعد ومقاسات السجاد وتعليمات العناية أو البقع الموجودة حتى نتفق على نطاق العمل المناسب.'],
    ],
  },
}

export const farmhouseService = {
  id: 'farmhouse' as const,
  anchor: 'farmhouse-cleaning',
  icon: 'sparkles' as const,
  image: 'farmhouse-cleaning-kuwait.webp',
  imageAlt: {
    en: 'Illustration of a male cleaner using a floor machine in a Kuwaiti farmhouse living room',
    ar: 'رسم توضيحي لعامل ينظف أرضية صالة بيت مزرعة كويتي بماكينة صغيرة',
  },
  title: { en: 'Farmhouse Cleaning', ar: 'تنظيف المزارع' },
  description: {
    en: 'Room-by-room cleaning for farmhouse interiors and family reception areas in Al Wafra and Al Abdali.',
    ar: 'تنظيف بيوت المزارع من الداخل غرفةً بغرفة مع العناية بصالات العائلة والاستقبال في الوفرة والعبدلي.',
  },
  detail: {
    en: 'Choose the rooms you plan to use: bedrooms, family rooms, a guest annex, kitchens and bathrooms. We can agree on accessible kitchen worktops and sinks, bathroom fixtures, indoor floors and surfaces. List furnishings separately so the team can assess upholstery and carpets before agreeing the work.',
    ar: 'ابدأ بالغرف اللي بتستخدمها: غرف النوم وصالة العائلة وملحق الضيوف والمطبخ والحمامات. نتفق معك على مسح الأسطح المتاحة وتنظيف المغاسل والحمامات والأرضيات الداخلية. اذكر الكنب والسجاد في الطلب عشان نقيّمها ونحدد طريقة العناية المناسبة.',
  },
  includes: {
    en: ['Interior floors and accessible surfaces', 'Kitchens and bathrooms', 'Guest seating, family rooms, majlis and diwaniya', 'Sofas, carpets and agreed deep cleaning'],
    ar: ['الأرضيات الداخلية والأسطح المتاحة', 'المطابخ والحمامات', 'جلسات الضيوف وصالات العائلة والمجالس والديوانيات', 'الكنب والسجاد والتنظيف العميق حسب الاتفاق'],
  },
  page: {
    slug: 'farmhouse-cleaning',
    heading: { en: 'Farmhouse Interior Cleaning in Kuwait', ar: 'تنظيف بيوت المزارع في الكويت' },
    title: {
      en: 'Farmhouse Interior Cleaning | Wafra & Abdali | Star Cleaning',
      ar: 'تنظيف بيوت مزارع الوفرة والعبدلي | ستار كلينينج',
    },
    description: {
      en: 'Get a room-by-room quote for farmhouse interiors in Wafra or Abdali, Kuwait. Plan kitchen, bathroom and family-room cleaning with our male team.',
      ar: 'تنظيف بيت المزرعة من الداخل في الوفرة أو العبدلي. حدّد الغرف والمطبخ والحمامات اللي تحتاج تنظيف عميق، واطلب عرض سعر من فريقنا الرجالي.',
    },
    intro: {
      en: 'Star Cleaning’s professional male team cleans farmhouse interiors in Al Wafra and Al Abdali. Tell us whether you are reopening a family farmhouse after time away, preparing it for the weekend or asking us to deep-clean selected rooms.',
      ar: 'إذا تدور على شركة تنظيف مزارع للعناية ببيت المزرعة من الداخل، فريق ستار كلينينج الرجالي المحترف يستقبل طلبات الوفرة والعبدلي. سواء بتفتح البيت بعد فترة أو بتجهّزه للويكند، حدّد الغرف اللي تبي نبدأ فيها.',
    },
    planningTitle: {
      en: 'What to send for a farmhouse cleaning quote',
      ar: 'المعلومات المطلوبة لعرض سعر تنظيف المزرعة',
    },
    planning: {
      en: 'Share the map pin, approximate size, number of rooms and bathrooms, photos and any access restrictions. If the property has separate guest and family buildings, say which are included. Mention the preferred date and whether water and power are available on site. Weekend and holiday visits are subject to availability.',
      ar: 'أرسل الموقع على الخريطة والمساحة التقريبية وعدد الغرف والحمامات والصور وأي قيود على الدخول. إذا كان للضيوف والعائلة مبنيان منفصلان، حدّد المطلوب تنظيفه. اذكر الموعد المفضل وما إذا كان الماء والكهرباء متاحين. زيارات نهاية الأسبوع والعطلات حسب التوافر.',
    },
    careTitle: { en: 'Opening a farmhouse after time away', ar: 'تجهيز بيت المزرعة بعد فترة من الغياب' },
    care: {
      en: 'If the house has been closed for a while, tell us which rooms have the most dust and which surfaces need extra care. For a shorter visit, prioritise the kitchen, bathrooms and first rooms your family will use. Flag stored items or locked rooms before agreeing the checklist.',
      ar: 'إذا البيت كان مسكّر فترة، قل لنا وين تجمع الغبار وأي أرضية تحتاج عناية خاصة. لو وقتك ضيّق، خلّ الأولوية للمطبخ والحمامات والغرف اللي بتستخدمونها أول. بيّن إذا في أغراض مخزّنة أو غرف مقفلة قبل ما نتفق على قائمة الشغل.',
    },
    compareId: 'jakhour',
    compareIntro: {
      en: 'For a recreational property or cleaning centred on a guest majlis, see:',
      ar: 'إذا كان المطلوب تنظيف استراحة أو التركيز على مجلس الضيوف، تعرّف على خدمة:',
    },
    question: {
      en: 'Which parts of my farmhouse can I include?',
      ar: 'ما الأجزاء التي يمكن إدراجها في تنظيف بيت المزرعة؟',
    },
    answer: {
      en: 'Ask about interior living and guest rooms, kitchens, bathrooms, floors and agreed sofa or carpet care. Tell us if the request covers more than one building so we can confirm scope and availability.',
      ar: 'استفسر عن تنظيف غرف المعيشة والضيافة والمطابخ والحمامات والأرضيات والعناية بالكنب أو السجاد حسب الاتفاق. أخبرنا إذا كان الطلب يشمل أكثر من مبنى حتى نؤكد النطاق والتوافر.',
    },
  },
  coverage: {
    heading: { en: 'Farmhouse cleaning in Al Wafra and Al Abdali', ar: 'تنظيف بيوت المزارع في الوفرة والعبدلي' },
    wafra: {
      en: 'For a farmhouse in the agricultural area, share the map pin for the residence and say whether the family uses a separate guest annex. Tell us which doors and indoor floors collect the most dust.',
      ar: 'لطلب تنظيف مزارع الوفرة، أرسل لوكيشن البيت داخل المزرعة واذكر إذا كان ملحق الضيوف منفصل. حدّد المداخل والغرف اللي يتجمع فيها الغبار أكثر.',
    },
    abdali: {
      en: 'For a visit to a farmhouse in Al Abdali, share the gate location and identify the buildings you want cleaned. Tell us whether water and power are working before the family arrives.',
      ar: 'لطلب تنظيف مزارع العبدلي، أرسل موقع البوابة وحدّد المباني اللي تبي تنظيفها. تأكد من توافر الماء والكهرباء في البيت قبل الزيارة.',
    },
  },
  whatsappMessage: {
    en: 'Hello Star Cleaning Kuwait, I’d like a quote for Farmhouse Cleaning. I’ll share the area, map pin, room count and preferred date.',
    ar: 'مرحباً ستار كلينينج، أود طلب عرض سعر لتنظيف بيت المزرعة. سأشارك المنطقة ورابط الموقع وعدد الغرف والموعد المفضل.',
  },
  detailImage: {
    file: 'farmhouse-seating-cleaning.webp',
    alt: {
      en: 'Illustrative male cleaner using a portable upholstery extractor on seating in a Kuwaiti farmhouse',
      ar: 'صورة توضيحية لعامل يستخدم جهاز شفط محمول لتنظيف كنب بيت مزرعة كويتي',
    },
  },
  faqs: {
    en: [
      ['Does farmhouse cleaning include the yard or agricultural buildings?', 'This service covers agreed living areas and guest rooms inside the farmhouse or its residential annex. Yard washing, fields, animal pens and agricultural buildings are outside this service.'],
      ['Can we clean the main farmhouse now and the guest annex later?', 'Yes, ask to split the work and tell us how many rooms and bathrooms each building has. We will confirm the agreed scope, timing and quote for each visit.'],
      ['What determines the quote for cleaning a farmhouse?', 'Send approximate room or floor area, photos of the rooms and surfaces, the number of buildings and any extra upholstery work. The team confirms the scope, date and quote before booking.'],
      ['Do you clean farmhouses in both Al Wafra and Al Abdali?', 'Yes, we take enquiries in both areas. A map pin, access details, photos and the preferred date will help us check availability and prepare a quote.'],
      ['Can I ask for a deep clean before my family arrives?', 'Yes. Share how long the farmhouse has been unused and which rooms need extra attention. We can discuss a visit before your arrival, subject to availability.'],
    ],
    ar: [
      ['هل تنظيف مزرعة يشمل الحوش والمباني الزراعية؟', 'الخدمة تخص الغرف والصالات والمطابخ والحمامات داخل بيت المزرعة والملحق السكني المتفق عليه. تنظيف الحوش والحقول والحظائر والمباني الزراعية خارج نطاقها.'],
      ['نقدر ننظف البيت أول ونخلّي ملحق الضيوف لزيارة ثانية؟', 'إي، اذكر عدد الغرف والحمامات في كل مبنى واللي تبي نبدأ فيه. نؤكد لك الشغل والموعد والسعر لكل زيارة قبل الحجز.'],
      ['شلون تحددون سعر تنظيف بيت المزرعة؟', 'شاركنا مساحة الغرف التقريبية وعدد المباني وصور الأسطح وأي طلب إضافي لتنظيف الكنب أو السجاد. الفريق يراجع التفاصيل ويؤكد السعر والموعد قبل الحجز.'],
      ['هل تشمل خدمة تنظيف المزارع الوفرة والعبدلي؟', 'نعم، نستقبل الطلبات في المنطقتين. يساعدنا رابط الموقع وتعليمات الدخول والصور والموعد المفضل في مراجعة التوافر وإعداد عرض السعر.'],
      ['هل يمكن طلب تنظيف عميق قبل وصول العائلة؟', 'نعم. اذكر مدة عدم استخدام بيت المزرعة والغرف التي تحتاج إلى عناية إضافية. يمكن مناقشة الزيارة قبل وصولكم حسب التوافر.'],
    ],
  },
}

export const propertyCleaningServices = [jakhourService, farmhouseService]

export const propertyBookLabel: Record<Language, string> = {
  en: 'Book Now',
  ar: 'احجز الآن',
}
