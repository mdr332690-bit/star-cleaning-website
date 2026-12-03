import { services } from './content'
import type { Language } from './content'
import { apartmentService } from './apartmentCleaning'
import { diwaniyaService } from './diwaniyaCleaning'

export const servicePageCopy = {
  home: {
    slug: 'house-cleaning',
    heading: {
      en: 'House Cleaning in Kuwait',
      ar: 'تنظيف المنازل في الكويت',
    },
    title: {
      en: 'House Cleaning in Kuwait | Star Cleaning',
      ar: 'تنظيف المنازل في الكويت | ستار كلينينج',
    },
    description: {
      en: 'Plan house cleaning in Kuwait with Star Cleaning. Tell us which rooms, kitchen surfaces, bathrooms and floors need attention, and request a quote.',
      ar: 'خطّط لتنظيف منزلك في الكويت مع ستار كلينينج. حدّد الغرف وأسطح المطبخ والحمامات والأرضيات التي تحتاج إلى تنظيف، واطلب عرض سعر.',
    },
    intro: {
      en: 'Plan your house cleaning around the rooms you use most. Tell us about the size of your home and the living areas, bedrooms, kitchen and bathrooms you want cleaned. We’ll agree which spaces and surfaces to include before you book.',
      ar: 'خطّط لتنظيف منزلك بدءاً من الغرف التي تستخدمها أكثر. أخبرنا بمساحة المنزل وغرف المعيشة والنوم والمطبخ والحمامات التي تريد تنظيفها، لنتفق على المساحات والأسطح قبل الحجز.',
    },
    planningTitle: {
      en: 'Planning your home cleaning visit',
      ar: 'التخطيط لزيارة تنظيف منزلك',
    },
    planning: {
      en: 'List your living areas, bedrooms, kitchen and bathrooms, then note any surfaces that need particular care. Tell us about access arrangements and the date you prefer. If specific corners or high-use areas need more detailed attention, compare deep cleaning before choosing the scope.',
      ar: 'حدد غرف المعيشة والنوم والمطبخ والحمامات، ثم اذكر أي أسطح تحتاج إلى عناية خاصة. أخبرنا بترتيبات الدخول والموعد المفضل. إذا كانت هناك زوايا أو مناطق كثيرة الاستخدام تحتاج إلى اهتمام أدق، فتعرّف على التنظيف العميق قبل اختيار نطاق العمل.',
    },
    careTitle: {
      en: 'Floor cleaning for homes in Kuwait',
      ar: 'تنظيف أرضيات المنازل في الكويت',
    },
    care: {
      en: 'Floor care is part of planning your home cleaning. Tell us whether the rooms have tile, stone, wood or another surface, and share any care instructions. Note the approximate floor area and where furniture limits access. These details help us discuss the approach and agree which rooms and accessible floor areas to include, without assuming every material needs the same treatment.',
      ar: 'العناية بالأرضيات جزء من التخطيط لتنظيف منزلك. أخبرنا إن كانت الأرضيات من البلاط أو الحجر أو الخشب أو خامة أخرى، وشاركنا تعليمات العناية بها. اذكر المساحة التقريبية والأماكن التي يحد فيها الأثاث من الوصول. تساعدنا هذه التفاصيل في مناقشة الطريقة والاتفاق على الغرف والأرضيات المتاحة المطلوب تضمينها، فليست كل الخامات بحاجة إلى المعاملة نفسها.',
    },
    compareId: 'deep',
    compareIntro: {
      en: 'For edges, corners and high-use areas that need extra attention, explore:',
      ar: 'للحواف والزوايا والمناطق كثيرة الاستخدام التي تحتاج إلى عناية إضافية، تعرّف على:',
    },
    question: {
      en: 'What information helps plan house cleaning?',
      ar: 'ما المعلومات التي تساعد في التخطيط لتنظيف المنزل؟',
    },
    answer: {
      en: 'Share the approximate floor area, number of rooms and bathrooms, floor types and your main priorities. Mention any access arrangements for the house. These details help define the work before availability and pricing are confirmed.',
      ar: 'شاركنا المساحة التقريبية وعدد الغرف والحمامات وأنواع الأرضيات وأهم أولوياتك. اذكر ترتيبات الدخول إلى المنزل. تساعد هذه التفاصيل في تحديد العمل قبل تأكيد التوافر والسعر.',
    },
  },
  office: {
    slug: 'office-cleaning',
    heading: { en: 'Office Cleaning in Kuwait', ar: 'تنظيف المكاتب في الكويت' },
    title: {
      en: 'Office Cleaning in Kuwait | Star Cleaning',
      ar: 'تنظيف المكاتب في الكويت | ستار كلينينج',
    },
    description: {
      en: 'Arrange office cleaning in Kuwait for workstations, meeting rooms and shared spaces. Tell Star Cleaning which areas and times suit your workplace.',
      ar: 'تنظيف المكاتب في الكويت لمحطات العمل وغرف الاجتماعات والمساحات المشتركة. شارك ستار كلينينج تفاصيل الموقع وترتيبات الدخول والموعد المناسب.',
    },
    intro: {
      en: 'Office cleaning in Kuwait needs a plan around the people who use the workplace. Identify the workstations, meeting rooms and shared spaces that need care, then discuss a visit that fits your working routine. Star Cleaning focuses the conversation on the areas you actually need cleaned.',
      ar: 'يحتاج تنظيف المكاتب في الكويت إلى خطة تراعي مستخدمي مكان العمل. حدد محطات العمل وغرف الاجتماعات والمساحات المشتركة التي تحتاج إلى عناية، ثم ناقش زيارة تناسب روتين العمل. تركز ستار كلينينج على المساحات التي تحتاج فعلاً إلى تنظيفها.',
    },
    planningTitle: {
      en: 'Planning around your workplace',
      ar: 'خطة تناسب مكان عملك',
    },
    planning: {
      en: 'Share your office size, working hours and access requirements. Separate the reception, meeting spaces, pantry and washrooms in your list of priorities. Explain which desks or surfaces can be cleaned and flag anything that should be left untouched so the scope is clear before the visit.',
      ar: 'شاركنا مساحة المكتب وأوقات العمل ومتطلبات الدخول. حدد أولويات الاستقبال وغرف الاجتماعات والمطبخ الصغير والحمامات. وضّح المكاتب والأسطح المتاحة للتنظيف وأي أغراض ينبغي عدم لمسها حتى يكون نطاق العمل واضحاً قبل الزيارة.',
    },
    careTitle: {
      en: 'Floor care and access around the office',
      ar: 'العناية بالأرضيات وترتيبات الوصول في المكتب',
    },
    care: {
      en: 'Reception areas, corridors and spaces around desks can have different floor-care needs. Include the floor materials and accessible areas in your enquiry, and explain when shared routes need to stay in use. Identify cables, equipment and documents that should not be moved. Agreeing these details helps separate the cleaning work from the items your staff need to secure before a visit.',
      ar: 'قد تختلف احتياجات العناية بأرضيات الاستقبال والممرات والمساحات المحيطة بالمكاتب. اذكر خامات الأرضيات والمساحات المتاحة في استفسارك، ووضّح الأوقات التي يلزم فيها إبقاء الممرات قيد الاستخدام. حدد الكابلات والأجهزة والمستندات التي ينبغي عدم تحريكها. يساعد الاتفاق على هذه التفاصيل في فصل أعمال التنظيف عن الأغراض التي يحتاج موظفوك إلى تأمينها قبل الزيارة.',
    },
    compareId: 'deep',
    compareIntro: {
      en: 'If your workplace needs attention beyond its usual cleaning routine, compare:',
      ar: 'إذا احتاج مكان عملك إلى عناية تتجاوز التنظيف المعتاد، قارن مع:',
    },
    question: {
      en: 'Can I discuss cleaning around office working hours?',
      ar: 'هل يمكن مناقشة التنظيف بما يناسب أوقات عمل المكتب؟',
    },
    answer: {
      en: 'Yes. Include your working hours and preferred visit time in the enquiry. The cleaning plan and available appointment need to be discussed and agreed before booking; a preferred time is not a confirmed appointment.',
      ar: 'نعم، اذكر أوقات العمل والموعد المفضل في استفسارك. يجب مناقشة خطة التنظيف والموعد المتاح والاتفاق عليهما قبل الحجز؛ اختيار موعد مفضل لا يعني تأكيده.',
    },
  },
  villa: {
    slug: 'villa-cleaning',
    heading: { en: 'Villa Cleaning in Kuwait', ar: 'تنظيف الفلل في الكويت' },
    title: {
      en: 'Villa Cleaning in Kuwait | Star Cleaning',
      ar: 'تنظيف الفلل في الكويت | ستار كلينينج',
    },
    description: {
      en: 'Plan villa cleaning in Kuwait with Star Cleaning. Share your layout and the rooms, stairs and interior surfaces you’d like cleaned before booking.',
      ar: 'تنظيف الفلل في الكويت مع ستار كلينينج. حدّد الغرف والسلالم والأرضيات والأسطح الداخلية التي تحتاج إلى تنظيف، واطلب عرض سعر يناسب نطاق العمل.',
    },
    intro: {
      en: 'A larger home benefits from a room-by-room plan. For villa cleaning in Kuwait, Star Cleaning discusses the layout, floors and interior areas that matter most to you. A clear list helps distinguish everyday room care from areas that need a more detailed clean.',
      ar: 'يستفيد المنزل الواسع من خطة تحدد احتياجات كل غرفة. عند مناقشة تنظيف الفلل في الكويت، تتعرف ستار كلينينج على توزيع الغرف والطوابق والمساحات الداخلية الأهم لك. تساعد القائمة الواضحة على التمييز بين العناية المعتادة بالغرف والأماكن التي تحتاج إلى تنظيف أدق.',
    },
    planningTitle: {
      en: 'A cleaning plan for a larger home',
      ar: 'خطة تنظيف تناسب المنازل الواسعة',
    },
    planning: {
      en: 'Tell us the number of floors, rooms and staircases, together with the approximate size of the villa. Identify interior surfaces that need attention and any access considerations. Discuss the priorities for each floor so the agreed work reflects the layout of your home.',
      ar: 'أخبرنا بعدد الطوابق والغرف والسلالم، إلى جانب مساحة الفيلا التقريبية. حدد الأسطح الداخلية التي تحتاج إلى عناية وأي ترتيبات للدخول. ناقش أولويات كل طابق حتى يناسب العمل المتفق عليه توزيع منزلك.',
    },
    careTitle: {
      en: 'Room and floor priorities for your villa',
      ar: 'أولويات الغرف والأرضيات في فيلتك',
    },
    care: {
      en: 'Separate the areas you use daily from rooms that need occasional attention. Note changes in floor material between levels and any care instructions for stairs or interior surfaces. Share which rooms are furnished and whether any spaces are unavailable during the visit. A floor-by-floor list makes it easier to discuss the work that matters most before agreeing the cleaning scope.',
      ar: 'ميّز بين المساحات التي تستخدمها يومياً والغرف التي تحتاج إلى عناية من حين لآخر. اذكر اختلاف خامات الأرضيات بين الطوابق وأي تعليمات للعناية بالسلالم أو الأسطح الداخلية. وضّح الغرف المؤثثة والمساحات غير المتاحة أثناء الزيارة. تسهّل قائمة تحدد احتياجات كل طابق مناقشة أولوياتك قبل الاتفاق على نطاق التنظيف.',
    },
    compareId: 'home',
    compareIntro: {
      en: 'For the everyday rooms and surfaces within a smaller home or apartment, explore:',
      ar: 'للغرف والأسطح المستخدمة يومياً في منزل أصغر أو شقة، تعرّف على:',
    },
    question: {
      en: 'What should I include in a villa cleaning enquiry?',
      ar: 'ماذا أذكر في استفسار تنظيف الفيلا؟',
    },
    answer: {
      en: 'Include the villa’s approximate size, number of floors and rooms, staircase details and your cleaning priorities. Describe the interior areas you want included. The service scope, availability and quotation are discussed before booking.',
      ar: 'اذكر مساحة الفيلا التقريبية وعدد الطوابق والغرف وتفاصيل السلالم وأولويات التنظيف. صف المساحات الداخلية التي ترغب في تضمينها. تتم مناقشة نطاق الخدمة والتوافر وعرض السعر قبل الحجز.',
    },
  },
  sofa: {
    slug: 'sofa-carpet-cleaning',
    heading: {
      en: 'Sofa & Carpet Cleaning in Kuwait',
      ar: 'غسيل وتنظيف الكنب والسجاد في الكويت',
    },
    title: {
      en: 'Sofa & Carpet Cleaning Kuwait | Star Cleaning',
      ar: 'غسيل وتنظيف الكنب والسجاد بالكويت | ستار كلينينج',
    },
    description: {
      en: 'Professional sofa, carpet and upholstery cleaning across Kuwait. Get a quote on WhatsApp and book our mobile cleaning team.',
      ar: 'خدمات غسيل الكنب والسجاد والموكيت في جميع مناطق الكويت. فريق تنظيف محترف يصل إلى موقعك. تواصل معنا عبر واتساب لمعرفة السعر والحجز.',
    },
    intro: {
      en: 'Star Cleaning provides on-site sofa, carpet and upholstery cleaning across Kuwait for homes, apartments, villas and diwaniyas. Our professional male cleaning team can discuss cleaning fabric sofas, upholstered seats, cushions, rugs and fitted carpets. Tell us about dust, spills or stains and any delicate materials so we can agree on a suitable cleaning approach before your visit.',
      ar: 'تقدم ستار كلينينج خدمة غسيل وتنظيف الكنب والسجاد في المنزل وفي موقعك بجميع مناطق الكويت. يمكنك طلب تنظيف الكنبات والمقاعد المنجدة والوسائد والسجاد والموكيت في الشقق والفلل والديوانيات. يعمل فريقنا الرجالي المتخصص على تقديم خدمة تنظيف احترافية وفق نطاق العمل المتفق عليه. أخبرنا بنوع القماش وحالته والبقع الموجودة لنناقش طريقة التنظيف المناسبة للخامة.',
    },
    planningTitle: {
      en: 'Sofa and carpet cleaning prices and booking',
      ar: 'أسعار غسيل الكنب والسجاد وطريقة الحجز',
    },
    planning: {
      en: 'For a quote, send us photos on WhatsApp with your area, the number of sofa seats or approximate carpet dimensions, and the condition of the fabric. Pricing depends on the size, material and agreed scope, and a minimum visit fee applies. Confirm the quotation and availability before booking. Ask about visits in Salmiya, Hawally, Farwaniya, Kuwait City and other areas across Kuwait.',
      ar: 'لمعرفة سعر غسيل الكنبات أو تنظيف السجاد، أرسل صور القطع عبر واتساب مع اسم المنطقة وعدد مقاعد الكنب أو المقاسات التقريبية للسجاد وحالة القماش. يعتمد عرض السعر على الحجم والخامة ونطاق العمل، ويطبق حد أدنى لرسوم الزيارة. يتم الاتفاق على السعر والتوافر قبل الحجز. نستقبل طلبات الخدمة في السالمية وحولي والفروانية ومدينة الكويت وبقية مناطق الكويت.',
    },
    careTitle: {
      en: 'Upholstery care, stains and drying time',
      ar: 'العناية بالكنب والموكيت والبقع ووقت الجفاف',
    },
    care: {
      en: 'Before the visit, share any fabric care labels and point out existing wear, discoloration or stains. Specify which cushions, sofa sections and carpets should be included. The suitable method and expected drying time depend on the material and its condition. Ask about ventilation and when you can use the sofa or carpet again. The team will discuss the service scope with you before work begins.',
      ar: 'قبل الزيارة، شاركنا تعليمات العناية بالقماش وأشر إلى أي تآكل أو تغير لون أو بقع موجودة مسبقاً. حدد أجزاء الكنبات والوسائد والسجاد التي تريد تنظيفها. تختلف طريقة التنظيف المناسبة ومدة الجفاف حسب الخامة وحالتها. اسأل عن التهوية وموعد إعادة استخدام الكنب أو الموكيت، واتفق مع الفريق على نطاق الخدمة قبل بدء العمل.',
    },
    compareId: 'home',
    compareIntro: {
      en: 'Need home or apartment cleaning alongside sofa and carpet care? Explore related cleaning services:',
      ar: 'هل تحتاج إلى تنظيف المنزل أو الشقة إلى جانب غسيل الكنب والسجاد؟ تعرّف على خدمات التنظيف ذات الصلة:',
    },
    question: {
      en: 'Can every sofa stain be removed?',
      ar: 'هل يمكن إزالة كل بقع الكنب؟',
    },
    answer: {
      en: 'Results depend on the fabric, its condition and the type and age of the stain. Share these details when enquiring so expectations and the cleaning approach can be discussed. No specific stain-removal result or drying time is guaranteed on this website.',
      ar: 'تعتمد النتيجة على نوع القماش وحالته ونوع البقعة وعمرها. شاركنا هذه التفاصيل عند الاستفسار لمناقشة التوقعات وطريقة التنظيف. لا يضمن هذا الموقع نتيجة محددة لإزالة البقع أو وقتاً ثابتاً للجفاف.',
    },
  },
  deep: {
    slug: 'deep-cleaning',
    heading: { en: 'Deep Cleaning in Kuwait', ar: 'تنظيف عميق في الكويت' },
    title: {
      en: 'Deep Cleaning in Kuwait | Star Cleaning',
      ar: 'تنظيف عميق في الكويت | ستار كلينينج',
    },
    description: {
      en: 'Plan a deep clean in Kuwait for your home or workplace. Tell Star Cleaning which corners, edges and high-use surfaces need more attention.',
      ar: 'تنظيف عميق للمنازل والمكاتب في الكويت. حدّد الحواف والزوايا والأسطح كثيرة الاستخدام التي تحتاج إلى عناية إضافية لنناقش نطاق العمل قبل الحجز.',
    },
    intro: {
      en: 'Deep cleaning in Kuwait is a way to focus on the details that your everyday routine may miss. Star Cleaning discusses the accessible surfaces, edges, corners and high-use areas that need extra attention in your home or workplace. The plan follows your priorities and an agreed scope.',
      ar: 'يساعد التنظيف العميق في الكويت على التركيز على التفاصيل التي قد لا يشملها الروتين اليومي. تناقش ستار كلينينج الأسطح المتاحة والحواف والزوايا والمناطق كثيرة الاستخدام التي تحتاج إلى عناية إضافية في منزلك أو مكان عملك. تتبع الخطة أولوياتك ونطاق العمل المتفق عليه.',
    },
    planningTitle: {
      en: 'Deciding where extra attention is needed',
      ar: 'تحديد الأماكن التي تحتاج إلى عناية إضافية',
    },
    planning: {
      en: 'Start with a list of the rooms and surfaces that need more than routine care. Explain the condition, approximate size and any access limits. Compare this detailed scope with home or office cleaning so the service you discuss matches the work you need.',
      ar: 'ابدأ بقائمة الغرف والأسطح التي تحتاج إلى عناية تتجاوز التنظيف المعتاد. وضّح الحالة والمساحة التقريبية وأي قيود على الوصول. قارن هذا النطاق التفصيلي بتنظيف المنازل أو المكاتب حتى تناقش الخدمة التي تناسب العمل المطلوب.',
    },
    careTitle: {
      en: 'Agreeing a detailed cleaning checklist',
      ar: 'الاتفاق على قائمة تفصيلية للتنظيف',
    },
    care: {
      en: 'Describe the specific edges, corners and frequently used surfaces you want addressed, rather than relying on the words “deep clean” alone. For floor cleaning, share the material and any care instructions, and identify areas obstructed by furniture. Agree what is accessible and which tasks are included before the visit. This gives you a practical checklist for discussing the completed work.',
      ar: 'صف الحواف والزوايا والأسطح كثيرة الاستخدام التي تريد الاهتمام بها، بدلاً من الاكتفاء بعبارة «تنظيف عميق». لتنظيف الأرضيات، شاركنا نوع الخامة وتعليمات العناية وحدد الأماكن التي يعيق الأثاث الوصول إليها. اتفق معنا على المساحات المتاحة والمهام المشمولة قبل الزيارة، لتكون لديك قائمة عملية لمناقشة العمل المنجز.',
    },
    compareId: 'home',
    compareIntro: {
      en: 'If your priority is the living areas and surfaces used every day, compare:',
      ar: 'إذا كانت أولويتك مساحات المعيشة والأسطح المستخدمة يومياً، قارن مع:',
    },
    question: {
      en: 'How is deep cleaning different from home cleaning?',
      ar: 'ما الفرق بين التنظيف العميق وتنظيف المنازل؟',
    },
    answer: {
      en: 'Home cleaning focuses on the living areas and surfaces you use every day. Deep cleaning gives additional attention to agreed details such as accessible edges, corners and high-use areas. The exact tasks depend on your space and are discussed before booking.',
      ar: 'يركز تنظيف المنازل على مساحات المعيشة والأسطح التي تستخدمها يومياً. يمنح التنظيف العميق اهتماماً إضافياً بتفاصيل متفق عليها مثل الحواف والزوايا المتاحة والمناطق كثيرة الاستخدام. تعتمد المهام المحددة على مساحتك وتتم مناقشتها قبل الحجز.',
    },
  },
}

export const sofaAdditionalFaqs = {
  en: [
    ['How much does sofa and carpet cleaning cost in Kuwait?', 'The quote depends on the number and size of sofas or carpets, fabric type, condition and cleaning scope. Share photos and your area via WhatsApp to request a quote before booking.'],
    ['How do you choose a sofa cleaning method?', 'We discuss the upholstery material, care instructions, existing stains and condition before agreeing on a suitable cleaning approach. Expected drying time depends on the fabric and the chosen method.'],
  ],
  ar: [
    ['كم سعر غسيل الكنبات وتنظيف السجاد في الكويت؟', 'يعتمد عرض السعر على عدد القطع وحجمها ونوع القماش وحالته ونطاق التنظيف. أرسل صور الكنب أو السجاد واسم منطقتك عبر واتساب لطلب عرض سعر قبل الحجز.'],
    ['كيف يتم اختيار طريقة تنظيف الكنب؟', 'نناقش نوع القماش وتعليمات العناية به والبقع الموجودة وحالته قبل الاتفاق على طريقة تنظيف مناسبة. يعتمد وقت الجفاف المتوقع على الخامة والطريقة المتفق عليها.'],
  ],
} satisfies Record<Language, [string, string][]>

export const catalogServicePages = services.map((service) => ({
  ...service,
  page: servicePageCopy[service.id],
}))

export const servicePages = [...catalogServicePages, apartmentService, diwaniyaService]

export type CatalogServicePageData = (typeof catalogServicePages)[number]
export type ServicePageData = (typeof servicePages)[number]

export const homePath = (lang: Language) => (lang === 'ar' ? '/ar' : '/')

export const languageFromPath = (pathname: string): Language =>
  /^\/ar(?:\/|$)/.test(pathname) ? 'ar' : 'en'

export const servicePath = (lang: Language, slug: string) => {
  const prefix = lang === 'ar' ? '/ar' : ''
  const directory = slug === diwaniyaService.page.slug ? '' : '/services'
  return [prefix, directory, '/', slug].join('')
}

export const serviceImageFile = (service: ServicePageData, lang: Language) =>
  typeof service.image === 'string' ? service.image : service.image[lang]

export const findServicePage = (slug: string) =>
  servicePages.find((service) => service.page.slug === slug)

export const serviceLabels = {
  en: {
    breadcrumb: 'Breadcrumb navigation',
    overview: 'About this cleaning service',
    scope: 'Suggested cleaning scope',
    prepare: 'Prepare your service enquiry',
    prepareText:
      'Tell us what you need cleaned and when you’d prefer us to visit. We’ll discuss availability, scope and pricing before confirming a booking.',
    related: 'Explore our other cleaning services',
    home: 'All cleaning services in Kuwait',
    faq: 'Service questions',
    enquiry: 'Prepare an enquiry',
  },
  ar: {
    breadcrumb: 'مسار التصفح',
    overview: 'عن خدمة التنظيف',
    scope: 'نطاق التنظيف المقترح',
    prepare: 'جهّز استفسارك عن الخدمة',
    prepareText:
      'أخبرنا بما تريد تنظيفه وموعد الزيارة المفضل. نناقش معك التوافر ونطاق العمل والسعر قبل تأكيد الحجز.',
    related: 'اكتشف خدمات التنظيف الأخرى',
    home: 'جميع خدمات التنظيف في الكويت',
    faq: 'أسئلة عن الخدمة',
    enquiry: 'جهّز استفسارك',
  },
}
