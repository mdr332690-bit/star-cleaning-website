import type { Language } from './content'

export const propertyImageNote = {
  en: 'Illustrative image. It does not show a completed Star Cleaning project.',
  ar: 'صورة توضيحية لا تعرض مشروعاً نفذته ستار كلينينج.',
}

export const jakhourService = {
  id: 'jakhour' as const,
  anchor: 'jakhour-cleaning',
  icon: 'home' as const,
  image: 'jakhour-cleaning-kuwait.webp',
  imageAlt: {
    en: 'Illustrative Kuwaiti jakhour majlis with a male cleaner using an upholstery extraction wand',
    ar: 'صورة توضيحية لعامل ينظف الكنب بجهاز شفط داخل مجلس جاخور كويتي',
  },
  title: { en: 'Jakhour Cleaning', ar: 'تنظيف الجواخير' },
  description: {
    en: 'Get your jakhour ready for guests or clean up after a gathering in Al Wafra or Al Abdali.',
    ar: 'جهّز مجلس الجاخور لاستقبال الضيوف أو اطلب تنظيفه بعد التجمعات في الوفرة أو العبدلي.',
  },
  detail: {
    en: 'Choose which majlis, diwaniya and guest seating areas need attention. We can discuss sofa, cushion and carpet cleaning, dust removal from accessible surfaces and floor care. Tell us whether to include the guest kitchen and bathrooms or focus the deep clean on the rooms used for the gathering.',
    ar: 'حدّد المجلس أو الديوانية وأماكن جلوس الضيوف التي تحتاج إلى تنظيف. يمكن الاتفاق على تنظيف الكنب والمخدات والسجاد وإزالة الغبار عن الأسطح المتاحة وتنظيف الأرضيات. أخبرنا إذا أردت إدراج مطبخ الضيافة والحمامات أو التركيز على التنظيف العميق للغرف المستخدمة في التجمع.',
  },
  includes: {
    en: ['Sofas, cushions, rugs and fitted carpets', 'Majlis, diwaniya and family or guest seating', 'Accessible floors, kitchen surfaces and bathrooms', 'Deep cleaning for agreed areas'],
    ar: ['الكنب والمخدات والسجاد والموكيت', 'المجالس والديوانيات وجلسات العائلة والضيوف', 'الأرضيات المتاحة وأسطح المطبخ والحمامات', 'تنظيف عميق للمساحات المتفق عليها'],
  },
  page: {
    slug: 'jakhour-cleaning',
    heading: { en: 'Jakhour Cleaning in Kuwait', ar: 'تنظيف الجواخير في الكويت' },
    title: {
      en: 'Jakhour Cleaning Kuwait | Al Wafra & Al Abdali | Star Cleaning',
      ar: 'تنظيف جواخير الوفرة والعبدلي | ستار كلينينج',
    },
    description: {
      en: 'Book jakhour cleaning in Al Wafra or Al Abdali, Kuwait. Get a quote for majlis, diwaniya, sofa, carpet and floor cleaning with a professional male team.',
      ar: 'تنظيف جواخير الوفرة والعبدلي بفريق رجالي محترف. اطلب عرض سعر لتنظيف المجالس والديوانيات والكنب والسجاد والأرضيات عبر واتساب.',
    },
    intro: {
      en: 'Star Cleaning provides professional jakhour cleaning for recreational properties in Al Wafra and Al Abdali. Our all-male team can help you prepare for a family weekend, freshen the majlis before guests arrive or clean agreed rooms after a gathering.',
      ar: 'إذا كنت تبحث عن شركة تنظيف جواخير في الكويت، تستقبل ستار كلينينج طلبات تنظيف جواخير الوفرة وتنظيف جواخير العبدلي. يساعدك فريقنا الرجالي المحترف على تجهيز المجلس لاستقبال الضيوف أو تنظيف الجلسات بعد تجمع عائلي.',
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
      en: 'Point out tracked-in sand, heavily used walkways, fabric stains and floor finishes. If seating or rugs need extra care, share photos of the fabric and leave time for drying. Visits cover agreed guest and living spaces.',
      ar: 'أشر إلى الأتربة والرمال عند المداخل والممرات كثيرة الاستخدام وبقع الأقمشة ونوع الأرضيات. إذا احتاج الكنب أو السجاد إلى عناية إضافية، أرسل صور الخامات ورتّب وقتاً للجفاف. تشمل الزيارة مساحات الضيافة والمعيشة المتفق عليها.',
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
      ['Can I arrange cleaning before a weekend or holiday gathering?', 'Ask about available dates and tell us when guests are expected. Share the rooms in priority order so we can discuss what can be completed in the time available.'],
      ['Can you clean the majlis sofas and carpets in the same visit?', 'We can assess both for the same visit. Share photos, the seat count, carpet sizes and any care labels or existing stains so we can agree a suitable scope.'],
    ],
    ar: [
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
    en: 'Illustrative Kuwaiti farmhouse family room with a male cleaner operating a compact floor machine',
    ar: 'صورة توضيحية لعامل يستخدم ماكينة صغيرة لتنظيف أرضية صالة عائلية في بيت مزرعة كويتي',
  },
  title: { en: 'Farmhouse Cleaning', ar: 'تنظيف المزارع' },
  description: {
    en: 'Room-by-room cleaning for farmhouse interiors and family reception areas in Al Wafra and Al Abdali.',
    ar: 'تنظيف بيوت المزارع من الداخل غرفةً بغرفة مع العناية بصالات العائلة والاستقبال في الوفرة والعبدلي.',
  },
  detail: {
    en: 'Build a room-by-room checklist for the farmhouse. Include kitchens, bathrooms, floors and family or guest seating as needed. Ask us to assess sofas, carpets and rugs in the majlis or diwaniya separately. A deep clean can give extra attention to selected rooms after a period of limited use.',
    ar: 'رتّب قائمة العمل بحسب غرف بيت المزرعة. يمكن إدراج المطابخ والحمامات والأرضيات وجلسات العائلة والضيوف. اطلب تقييم الكنب والسجاد والموكيت في المجلس أو الديوانية لتحديد العناية المناسبة. يمكن الاتفاق على تنظيف عميق لغرف معينة بعد فترة من قلة الاستخدام.',
  },
  includes: {
    en: ['Interior floors and accessible surfaces', 'Kitchens and bathrooms', 'Guest seating, family rooms, majlis and diwaniya', 'Sofas, carpets and agreed deep cleaning'],
    ar: ['الأرضيات الداخلية والأسطح المتاحة', 'المطابخ والحمامات', 'جلسات الضيوف وصالات العائلة والمجالس والديوانيات', 'الكنب والسجاد والتنظيف العميق حسب الاتفاق'],
  },
  page: {
    slug: 'farmhouse-cleaning',
    heading: { en: 'Farmhouse Cleaning in Kuwait', ar: 'تنظيف المزارع في الكويت' },
    title: {
      en: 'Farmhouse Cleaning Kuwait | Wafra & Abdali | Star Cleaning',
      ar: 'تنظيف مزارع الوفرة والعبدلي | ستار كلينينج',
    },
    description: {
      en: 'Request farmhouse cleaning in Wafra or Abdali, Kuwait. Arrange kitchens, bathrooms, floors, guest seating and deep cleaning with our professional male team.',
      ar: 'تنظيف مزارع الوفرة والعبدلي من الداخل بفريق رجالي محترف. اطلب تنظيف المطابخ والحمامات والأرضيات وجلسات الضيوف أو التنظيف العميق.',
    },
    intro: {
      en: 'Star Cleaning takes enquiries for farmhouse cleaning in Wafra and farmhouse cleaning in Abdali. Our professional all-male team plans the visit around the rooms you use, from the kitchen and bathrooms to family spaces and guest seating.',
      ar: 'تستقبل ستار كلينينج طلبات تنظيف مزارع الوفرة وتنظيف مزارع العبدلي. إذا كنت تبحث عن شركة تنظيف مزارع للعناية ببيت المزرعة من الداخل، ينسق فريقنا الرجالي المحترف العمل بحسب استخدام الغرف من المطبخ والحمامات إلى صالات العائلة ومناطق الاستقبال.',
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
      en: 'Prioritise the rooms you will use first, such as the kitchen, bathrooms and family room. Point out dust build-up, sensitive stone or tile and any carpets or upholstered seating that require a separate assessment. We agree the interior scope, access, quote and timing before the visit.',
      ar: 'ابدأ بالغرف التي ستستخدمها أولاً مثل المطبخ والحمامات والصالة العائلية. أشر إلى تراكم الغبار والحجر أو البلاط الحساس وأي سجاد أو كنب يحتاج إلى تقييم منفصل. نتفق على نطاق التنظيف الداخلي وترتيبات الدخول وعرض السعر والموعد قبل الزيارة.',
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
      ['Do you clean farmhouses in both Al Wafra and Al Abdali?', 'Yes, we take enquiries in both areas. A map pin, access details, photos and the preferred date will help us check availability and prepare a quote.'],
      ['Can I ask for a deep clean before my family arrives?', 'Yes. Share how long the farmhouse has been unused and which rooms need extra attention. We can discuss a visit before your arrival, subject to availability.'],
    ],
    ar: [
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
