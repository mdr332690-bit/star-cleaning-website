// Dedicated single-service landing pages, distinct from combined sofa/carpet visits.
export const sofaOnlyService = {
  id: 'sofa-only' as const,
  anchor: 'sofa-cleaning',
  icon: 'sofa' as const,
  image: 'cleaning-detail.png',
  imageAlt: {
    en: 'Illustrative image of a male cleaner using upholstery equipment on a cream sofa',
    ar: 'صورة توضيحية لعامل يستخدم جهاز تنظيف المفروشات على كنبة كريمية',
  },
  title: { en: 'Sofa Cleaning', ar: 'تنظيف الكنب' },
  description: {
    en: 'On-site cleaning for fabric sofas, upholstered seating and cushions.',
    ar: 'تنظيف الكنب القماشي والمقاعد المنجدة والوسائد في موقعك.',
  },
  detail: {
    en: 'Tell us how many seats your sofa has, whether cushions are removable, and which sections need attention. We discuss a method suited to the upholstery and its care instructions before booking.',
    ar: 'أخبرنا بعدد مقاعد الكنبة وإمكانية إزالة الوسائد والأجزاء التي تحتاج إلى تنظيف. نناقش طريقة تناسب نوع التنجيد وتعليمات العناية قبل الحجز.',
  },
  includes: {
    en: ['Fabric sofa and upholstered seat cleaning', 'Agreed cushion and armrest care', 'Assessment of spills, marks and fabric condition'],
    ar: ['تنظيف الكنب القماشي والمقاعد المنجدة', 'العناية بالوسائد ومساند الذراع حسب الاتفاق', 'تقييم البقع وحالة القماش'],
  },
  page: {
    slug: 'sofa-cleaning',
    heading: { en: 'Sofa Cleaning in Kuwait', ar: 'غسيل وتنظيف الكنب في الكويت' },
    title: { en: 'Sofa Cleaning in Kuwait | At-Home Upholstery Care | Star Cleaning', ar: 'غسيل الكنب والقنفات بالكويت | ستار كلينينج' },
    description: {
      en: 'Book on-site sofa cleaning in Kuwait for fabric seating and cushions. Share sofa photos and seat count for a tailored WhatsApp quote.',
      ar: 'غسيل القنفات والكنبات القماشية والوسائد في منزلك بالكويت. أرسل صور الكنب وعدد المقاعد والمنطقة للحصول على عرض سعر عبر واتساب.',
    },
    intro: {
      en: 'Refresh the seating in your home, apartment, villa or diwaniya with Star Cleaning’s mobile sofa cleaning team in Kuwait. Our professional male team discusses the fabric, visible marks and areas you want cleaned, from individual seats to larger corner sofas. We agree the scope and suitable approach with you before the visit.',
      ar: 'إذا تبي غسيل قنفات أو تنظيف كنبة في البيت، تقدم ستار كلينينج خدمة غسيل الكنب في موقعك بجميع مناطق الكويت، للشقق والفلل والديوانيات. يناقش فريقنا الرجالي المحترف نوع القماش والبقع الظاهرة والأجزاء المطلوب تنظيفها، من المقاعد المفردة إلى الكنب الزاوية الكبير. نتفق معك على نطاق العمل والطريقة المناسبة قبل الزيارة.',
    },
    planningTitle: { en: 'Sofa cleaning quotes by seating size', ar: 'أسعار غسيل القنفات والكنبات حسب عدد المقاعد' },
    planning: {
      en: 'Send a photo of the whole sofa and any problem areas, the number of seats, your Kuwait neighbourhood and preferred date. Mention loose cushions or delicate upholstery. Pricing depends on size, material and condition; a minimum visit fee applies. Confirm the quote before booking in Salmiya, Hawally, Kuwait City or elsewhere in Kuwait.',
      ar: 'أرسل صورة للكنبة كاملة وصور المناطق المتسخة وعدد المقاعد واسم منطقتك في الكويت والموعد المفضل. اذكر الوسائد القابلة للإزالة أو الأقمشة الحساسة. يعتمد السعر على الحجم والخامة والحالة ويطبق حد أدنى لرسوم الزيارة. أكد عرض السعر قبل الحجز في السالمية أو حولي أو مدينة الكويت أو أي منطقة أخرى.',
    },
    careTitle: { en: 'Fabric care and preparing your sofa', ar: 'العناية بالقماش وتجهيز الكنبة للتنظيف' },
    care: {
      en: 'Share upholstery care labels, previous treatments and any worn or discoloured areas. Clear personal items from seats and make access to the sofa available. Ask about ventilation and expected drying time based on the material and agreed method. Existing damage and some stains may remain.',
      ar: 'شارك تعليمات العناية بالتنجيد وأي معالجات سابقة ومناطق التآكل أو تغير اللون. أزل الأغراض الشخصية من المقاعد وأتح الوصول إلى الكنبة. استفسر عن التهوية ومدة الجفاف المتوقعة بحسب الخامة والطريقة المتفق عليها. قد تبقى بعض البقع أو آثار التلف السابق.',
    },
    compareId: 'sofa',
    compareIntro: { en: 'Need both seating and carpets cleaned during one visit? Explore:', ar: 'هل تحتاج إلى تنظيف الكنب والسجاد في زيارة واحدة؟ تعرّف على:' },
    question: { en: 'Can I request cleaning for just one sofa?', ar: 'هل يمكن طلب تنظيف كنبة واحدة فقط؟' },
    answer: {
      en: 'Yes, send its photos, seat count and location for a quote. A minimum visit fee applies, and availability and suitable fabric care are confirmed before booking.',
      ar: 'نعم، أرسل صور الكنبة وعدد مقاعدها واسم المنطقة للحصول على عرض سعر. يطبق حد أدنى لرسوم الزيارة ويتم تأكيد التوافر وطريقة العناية المناسبة قبل الحجز.',
    },
  },
}

export const carpetService = {
  id: 'carpet' as const,
  anchor: 'carpet-cleaning',
  icon: 'sparkles' as const,
  image: { en: 'diwaniya-cleaning-en.webp', ar: 'diwaniya-cleaning-ar.webp' },
  imageAlt: {
    en: 'Illustrative Star Cleaning design showing a cleaner working on a carpet in a Kuwaiti diwaniya',
    ar: 'تصميم توضيحي لستار كلينينج يظهر عامل تنظيف يعمل على سجادة في ديوانية كويتية',
  },
  title: { en: 'Carpet Cleaning', ar: 'تنظيف السجاد' },
  description: {
    en: 'On-site cleaning for rugs and fitted carpets, with material-specific care discussed in advance.',
    ar: 'تنظيف السجاد والموكيت في موقعك مع مناقشة العناية المناسبة للخامة مسبقاً.',
  },
  detail: {
    en: 'From loose living-room rugs to fitted carpets, describe the dimensions, fibre type and areas that need attention. Our team discusses access and a suitable cleaning approach at your location.',
    ar: 'من سجاد الصالات المتحرك إلى الموكيت المثبت، اذكر المقاسات ونوع الألياف والمناطق التي تحتاج إلى عناية. يناقش فريقنا إمكانية الوصول وطريقة التنظيف المناسبة في موقعك.',
  },
  includes: {
    en: ['Area rugs and fitted carpet cleaning', 'Agreed attention to high-traffic areas', 'Assessment of carpet fibres and visible stains'],
    ar: ['تنظيف السجاد المتحرك والموكيت المثبت', 'العناية بالممرات كثيرة الاستخدام حسب الاتفاق', 'تقييم ألياف السجاد والبقع الظاهرة'],
  },
  page: {
    slug: 'carpet-cleaning',
    heading: { en: 'Carpet Cleaning in Kuwait', ar: 'غسيل وتنظيف السجاد والموكيت في الكويت' },
    title: { en: 'Carpet Cleaning Kuwait | Rugs & Fitted Carpets | Star Cleaning', ar: 'غسيل السجاد والزوالي بالكويت | ستار كلينينج' },
    description: {
      en: 'Request on-site carpet and rug cleaning in Kuwait. Send carpet dimensions, photos and your area for a tailored WhatsApp quote.',
      ar: 'خدمة غسيل وتنظيف السجاد والزوالي والموكيت في موقعك بجميع مناطق الكويت بفريق رجالي محترف. أرسل الصور والمقاسات واسم المنطقة عبر واتساب للحصول على عرض سعر.',
    },
    intro: {
      en: 'Star Cleaning provides mobile carpet cleaning across Kuwait for homes, apartments, offices and diwaniyas. Whether you have a small rug or a fitted carpet in a busy reception area, our professional male team discusses the material, accessible floor space and specific areas of concern before agreeing the work.',
      ar: 'إذا تبي غسيل زوالي أو تنظيف موكيت في موقعك، تقدم ستار كلينينج خدمة تنظيف السجاد في جميع مناطق الكويت للمنازل والشقق والمكاتب والديوانيات. سواء كان لديك سجادة صغيرة أو موكيت في منطقة استقبال كثيرة الاستخدام، يناقش فريقنا الرجالي المحترف الخامة والمساحة المتاحة والأماكن التي تحتاج إلى عناية قبل الاتفاق على العمل.',
    },
    planningTitle: { en: 'Carpet cleaning quotes and measurements', ar: 'أسعار تنظيف السجاد والمقاسات المطلوبة' },
    planning: {
      en: 'Share the approximate length and width of each rug or the carpeted floor area, photos, your location and whether the carpet is fixed in place. Identify furniture restricting access. The quote depends on size, material and condition, with a minimum visit fee. We accept enquiries across Kuwait, including Farwaniya, Jahra, Ahmadi and Mubarak Al-Kabeer.',
      ar: 'شارك الطول والعرض التقريبي لكل سجادة أو مساحة الأرضية المفروشة بالموكيت والصور واسم المنطقة، واذكر إذا كان الموكيت مثبتاً. حدّد الأثاث الذي يعيق الوصول. يعتمد عرض السعر على الحجم والخامة والحالة مع حد أدنى لرسوم الزيارة. نستقبل الطلبات في جميع مناطق الكويت ومنها الفروانية والجهراء والأحمدي ومبارك الكبير.',
    },
    careTitle: { en: 'Carpet fibres, stains and drying', ar: 'ألياف السجاد والبقع ومدة الجفاف' },
    care: {
      en: 'Tell us whether the carpet has delicate fibres, fringe, backing or a care label. Point out old stains, odours or existing damage and discuss safe access around furniture. Expected drying time varies with material, method and ventilation; stain removal cannot be guaranteed.',
      ar: 'أخبرنا إذا كانت للسجادة ألياف حساسة أو أطراف أو بطانة أو تعليمات عناية. أشر إلى البقع القديمة والروائح والتلف السابق وناقش الوصول حول الأثاث. تختلف مدة الجفاف بحسب الخامة والطريقة والتهوية، ولا يمكن ضمان إزالة جميع البقع.',
    },
    compareId: 'sofa',
    compareIntro: { en: 'Need upholstery cleaned as well? Explore:', ar: 'هل تحتاج إلى تنظيف المفروشات أيضاً؟ تعرّف على:' },
    question: { en: 'Do you clean fitted carpets at my location?', ar: 'هل يتم تنظيف الموكيت المثبت في موقعي؟' },
    answer: {
      en: 'We accept enquiries for on-site fitted carpet cleaning. Share the floor area, carpet material and access details so we can confirm a suitable scope, price and availability.',
      ar: 'نستقبل طلبات تنظيف الموكيت المثبت في موقعك. شارك مساحة الأرضية ونوع الموكيت وترتيبات الوصول حتى نؤكد نطاق العمل المناسب والسعر والتوافر.',
    },
  },
}
