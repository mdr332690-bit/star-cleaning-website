export const apartmentService = {
  id: 'apartment',
  anchor: 'apartment-cleaning',
  icon: 'building',
  image: 'home.jpg',
  imageAlt: {
    en: 'Illustrative living room with a tan sofa, round coffee table and tall windows',
    ar: 'صورة توضيحية لغرفة معيشة فيها كنبة بنية فاتحة وطاولة قهوة مستديرة ونوافذ طويلة',
  },
  title: { en: 'Apartment Cleaning', ar: 'تنظيف الشقق' },
  description: {
    en: 'Plan a room-by-room clean for your apartment, with the scope agreed before the visit.',
    ar: 'خطط لتنظيف شقتك غرفةً غرفة، واتفق معنا على نطاق العمل قبل الزيارة.',
  },
  page: {
    slug: 'apartment-cleaning',
    heading: {
      en: 'Apartment Cleaning in Kuwait',
      ar: 'تنظيف الشقق في الكويت',
    },
    title: {
      en: 'Apartment & Move-In Cleaning Kuwait | Star Cleaning',
      ar: 'تنظيف شقق قبل السكن بالكويت | ستار كلينينج',
    },
    description: {
      en: 'Apartment cleaning in Kuwait for furnished flats and empty apartments before moving in. Ask our professional male team for a room-by-room WhatsApp quote.',
      ar: 'شركة تنظيف شقق بالكويت للشقق المفروشة والفارغة قبل السكن. تنظيف الغرف والمطبخ والحمامات والأرضيات بفريق رجالي محترف. اطلب عرض سعر عبر واتساب.',
    },
    intro: {
      en: 'Star Cleaning offers on-site apartment cleaning across Kuwait with a professional male cleaning team. Whether your flat is furnished or empty, tell us which bedrooms, bathrooms, kitchen surfaces, living areas and floors need attention. Moving into a new flat? Request move-in apartment cleaning before furniture arrives, or discuss cleaning an occupied flat. Agree the room-by-room scope and quote before booking.',
      ar: 'إذا كنت تبحث عن شركة تنظيف شقق بالكويت، تقدّم ستار كلينينج خدمة تنظيف وغسيل الشقق في موقعك بفريق تنظيف رجالي محترف. سواء كانت الشقة مفروشة أو فارغة، حدّد غرف النوم والحمامات والمطبخ وغرف المعيشة والأرضيات التي تحتاج إلى تنظيف. إذا كنت بتسكن في شقة جديدة، اطلب تنظيف الشقة قبل السكن وقبل دخول الأثاث، أو حدّد ما تحتاجه من تنظيف للشقة المسكونة. نتفق معك على نطاق العمل والسعر قبل الحجز.',
    },
  },
} as const

export const apartmentCopy = {
  en: {
    imageNote: 'Illustrative image.',
    scopeTitle: 'Apartment cleaning checklist before moving in or while occupied',
    scopeIntro:
      'Use this room-by-room checklist to plan your visit. If the flat is furnished, tell us which furniture should stay in place. If it’s empty, identify any areas that need extra attention.',
    rooms: [
      [
        'Bedrooms',
        'Dust reachable surfaces and clean accessible floor areas around beds and furniture.',
      ],
      [
        'Bathrooms and toilets',
        'Discuss cleaning toilets, sinks, mirrors, shower or bath surfaces, and floors.',
      ],
      [
        'Kitchen',
        'Focus on the sink, worktops and other accessible surfaces used for everyday cooking.',
      ],
      [
        'Living and dining rooms',
        'Discuss dusting reachable surfaces, wiping tables and cleaning the exposed floors.',
      ],
      [
        'Floors, doors and windows',
        'Tell us which floors, doors and handles need attention and whether to include safely reachable interior window glass. Share any care instructions for delicate finishes.',
      ],
    ],
    processTitle: 'From quote to cleaning day',
    steps: [
      [
        'Tell us about your flat',
        'Share your area, room count, approximate size, photos and building access arrangements. We accept enquiries across Kuwait, including Salmiya, Hawally, Farwaniya, Jabriya, Mahboula, Fintas and Kuwait City. For apartment buildings, share the floor number, lift access and parking arrangements.',
      ],
      [
        'Agree the scope and quote',
        'Discuss the rooms and tasks, what can be reached safely, and your preferred time. Confirm the price and availability before booking.',
      ],
      [
        'Know what to expect on the day',
        'Arrange entry and clear personal items from the surfaces you want cleaned. The visit follows the scope agreed with you.',
      ],
    ],
    faqTitle: 'Questions about apartment cleaning',
    faqs: [
      [
        'Can I request cleaning for just a few rooms?',
        'Yes. List the rooms you want cleaned and tell us which tasks matter most. We’ll discuss what can be included in the quote.',
      ],
      [
        'Is window cleaning included?',
        'Please mention windows when you enquire. We can discuss safely reachable interior glass and confirm whether it’s part of your quote. Exterior or high-access windows aren’t included in this checklist.',
      ],
      [
        'Can I arrange cleaning before moving into an apartment?',
        'Yes, tell us whether the flat is empty or furnished and share the move-in date, photos, and tasks needed. We confirm availability and the agreed cleaning scope before booking.',
      ],
      [
        'Is sofa or carpet cleaning included in the apartment quote?',
        'Tell us separately about upholstery or carpet cleaning when requesting a quote. The team will confirm which items are included and the price before your visit.',
      ],
      [
        'How much does apartment cleaning cost in Kuwait?',
        'The quote depends on the size and condition of the flat, the rooms and tasks agreed. Send photos and your area through WhatsApp for a quote before booking.',
      ],
    ],
    contactTitle: 'Request a quote for your apartment',
    contactIntro:
      'Tell us which rooms need cleaning and where your flat is. Use the enquiry form or message us directly on WhatsApp to discuss the scope, availability and price.',
    whatsappMessage:
      'Hello Star Cleaning Kuwait, I’d like a quote for apartment cleaning.',
  },
  ar: {
    imageNote: 'صورة لأغراض توضيحية.',
    scopeTitle: 'تنظيف الشقق قبل السكن أو وهي مفروشة',
    scopeIntro:
      'استعن بهذه القائمة لتخطيط الزيارة غرفةً غرفة. إذا كانت الشقة مفروشة، حدّد الأثاث الذي تريد إبقاءه في مكانه. وإذا كانت فارغة، اذكر الأماكن التي تحتاج إلى عناية إضافية.',
    rooms: [
      [
        'غرف النوم',
        'إزالة الغبار عن الأسطح التي يسهل الوصول إليها وتنظيف الأجزاء المكشوفة من الأرضية حول الأسرّة والأثاث.',
      ],
      [
        'الحمامات ودورات المياه',
        'ناقش معنا تنظيف المراحيض والمغاسل والمرايا وأسطح الدش أو حوض الاستحمام، بالإضافة إلى الأرضيات.',
      ],
      [
        'المطبخ',
        'التركيز على حوض المطبخ وأسطح التحضير وغيرها من الأسطح المتاحة التي تستخدمها في الطهي اليومي.',
      ],
      [
        'غرف المعيشة والطعام',
        'ناقش معنا إزالة الغبار عن الأسطح المتاحة ومسح الطاولات وتنظيف الأجزاء المكشوفة من الأرضيات.',
      ],
      [
        'الأرضيات والأبواب والنوافذ',
        'حدّد الأرضيات والأبواب والمقابض التي تحتاج إلى تنظيف، وأخبرنا إن كنت تريد تنظيف زجاج النوافذ من الداخل حيث يمكن الوصول إليه بأمان. اذكر أي تعليمات خاصة بالعناية بالأسطح الحساسة.',
      ],
    ],
    processTitle: 'من طلب عرض السعر إلى يوم التنظيف',
    steps: [
      [
        'أخبرنا عن شقتك',
        'أرسل اسم المنطقة وعدد الغرف والمساحة التقريبية والصور وأي ترتيبات لازمة للدخول إلى المبنى. نستقبل طلبات تنظيف الشقق في السالمية وحولي والفروانية والجابرية والمهبولة والفنطاس ومدينة الكويت وبقية مناطق الكويت. إذا كانت شقتك في عمارة، اذكر رقم الطابق وتوفر المصعد وترتيبات الوقوف.',
      ],
      [
        'اتفق معنا على نطاق العمل والسعر',
        'ناقش معنا الغرف والمهام والأماكن التي يمكن الوصول إليها بأمان والموعد الذي تفضّله. يُؤكَّد السعر وتوافر الموعد قبل الحجز.',
      ],
      [
        'استعدّ ليوم التنظيف',
        'رتّب الدخول إلى الشقة وأبعد الأغراض الشخصية عن الأسطح التي تريد تنظيفها. تُنفّذ الزيارة وفق نطاق العمل المتفق عليه.',
      ],
    ],
    faqTitle: 'أسئلة شائعة عن تنظيف الشقق',
    faqs: [
      [
        'هل يمكنني طلب تنظيف بعض الغرف فقط؟',
        'نعم. حدّد الغرف التي تريد تنظيفها والمهام التي تهمك أكثر، وسنناقش معك ما يمكن إدراجه في عرض السعر.',
      ],
      [
        'هل يشمل التنظيف النوافذ؟',
        'اذكر النوافذ عند الاستفسار. يمكننا مناقشة تنظيف الزجاج الداخلي الذي يسهل الوصول إليه بأمان وتأكيد إدراجه في عرض السعر. لا تشمل هذه القائمة الزجاج الخارجي أو النوافذ التي يتطلب الوصول إليها العمل على ارتفاع.',
      ],
      [
        'هل تقدمون تنظيف شقق قبل السكن بالكويت؟',
        'نعم، أخبرنا إذا كانت الشقة فارغة أو مفروشة وأرسل موعد الانتقال والصور والمهام المطلوبة. نؤكد التوافر ونطاق التنظيف المتفق عليه قبل الحجز.',
      ],
      [
        'هل يشمل عرض سعر تنظيف الشقة غسيل الكنب والسجاد؟',
        'اذكر تنظيف الكنب أو السجاد بشكل منفصل عند طلب عرض السعر. يؤكد الفريق القطع المشمولة والسعر قبل الزيارة.',
      ],
      [
        'كم أسعار تنظيف الشقق وغسيل الشقق في الكويت؟',
        'تختلف أسعار تنظيف الشقق حسب المساحة وعدد الغرف وحالة الشقة ونطاق العمل، سواء كانت مفروشة أو فارغة قبل السكن. أرسل تفاصيل الشقة والمنطقة عبر واتساب للحصول على عرض سعر قبل الحجز.',
      ],
    ],
    contactTitle: 'اطلب عرض سعر لتنظيف شقتك',
    contactIntro:
      'أخبرنا بالمنطقة والغرف المطلوبة، واذكر إن كانت الشقة مفروشة أو فارغة وأي ترتيبات لدخول المبنى. أرسل استفسارك عبر النموذج أو راسلنا مباشرةً على واتساب لمناقشة نطاق العمل والموعد والسعر.',
    whatsappMessage:
      'مرحباً ستار كلينينج الكويت، أود الحصول على عرض سعر لتنظيف شقتي.',
  },
}
