import type { Language } from './content'
import type { ServicePageData } from './servicePages'

export const localEnquiryCopy = {
  en: {
    eyebrow: 'PLANNING YOUR VISIT IN KUWAIT',
    title: 'Check cleaning availability for your location.',
    intro:
      'Our cleaning team comes to you anywhere in Kuwait, including Kuwait City, Hawally, Salmiya, Farwaniya, Jahra, Ahmadi and Mubarak Al-Kabeer. When you enquire, share your neighbourhood, property type and preferred date.',
    note: 'We confirm availability for your preferred date, the cleaning scope and the price before you book.',
    action: 'Share your cleaning requirements',
  },
  ar: {
    eyebrow: 'التخطيط لزيارة التنظيف في الكويت',
    title: 'استفسر عن توافر خدمة التنظيف في منطقتك.',
    intro:
      'يصل فريق التنظيف إليك في جميع مناطق الكويت، بما فيها مدينة الكويت وحولي والسالمية والفروانية والجهراء والأحمدي ومبارك الكبير. عند الاستفسار، أخبرنا بالحي ونوع العقار والموعد المفضل.',
    note: 'نؤكد توافر الخدمة في موعدك المفضل ونطاق التنظيف والسعر قبل الحجز.',
    action: 'شاركنا متطلبات التنظيف',
  },
} satisfies Record<Language, Record<string, string>>

export const localServiceAdvice = {
  home: {
    en: 'For home or apartment cleaning, include the number of rooms, approximate floor area and any building access arrangements. These details help the team assess your enquiry before agreeing a visit.',
    ar: 'عند الاستفسار عن تنظيف منزل أو شقة، اذكر عدد الغرف والمساحة التقريبية وترتيبات دخول المبنى. تساعد هذه التفاصيل الفريق على دراسة طلبك قبل الاتفاق على الزيارة.',
  },
  office: {
    en: 'For office cleaning, include your workplace location, approximate size, working hours and building access rules. Explain when shared areas need to stay in use so the team can assess the proposed visit.',
    ar: 'عند الاستفسار عن تنظيف المكاتب، اذكر موقع مكان العمل ومساحته التقريبية وأوقات العمل وقواعد دخول المبنى. وضّح الأوقات التي يلزم فيها إبقاء المساحات المشتركة قيد الاستخدام حتى يراجع الفريق ترتيبات الزيارة المقترحة.',
  },
  villa: {
    en: 'For villa cleaning, share your area, the number of floors, approximate property size and access details. Identify the interior rooms and staircases you want included before discussing availability.',
    ar: 'عند الاستفسار عن تنظيف الفلل، اذكر منطقتك وعدد الطوابق ومساحة العقار التقريبية وترتيبات الدخول. حدد الغرف الداخلية والسلالم المطلوبة قبل مناقشة التوافر.',
  },
  sofa: {
    en: 'For sofa or carpet cleaning, include your location, the number and size of items, fabric details and any access limits. Discuss the cleaning approach and expected drying time when the team reviews your request.',
    ar: 'عند الاستفسار عن تنظيف الكنب أو السجاد، اذكر موقعك وعدد القطع وأحجامها ونوع القماش وأي قيود على الدخول. ناقش طريقة التنظيف ووقت الجفاف المتوقع عند مراجعة الفريق لطلبك.',
  },
  'sofa-only': {
    en: 'For sofa cleaning, share your neighbourhood, seat count, upholstery material and photos of problem areas.',
    ar: 'لطلب تنظيف الكنب، شارك اسم المنطقة وعدد المقاعد ونوع التنجيد وصور المناطق التي تحتاج إلى تنظيف.',
  },
  carpet: {
    en: 'For carpet cleaning, share the rug dimensions or carpeted floor area, fibre type and access details.',
    ar: 'لطلب تنظيف السجاد، شارك مقاسات السجاد أو مساحة الموكيت ونوع الألياف وترتيبات الوصول.',
  },
  diwaniya: {
    en: 'For diwaniya cleaning, share your area, the seating and floor materials, and when you expect guests. Mention any areas that need a deep clean.',
    ar: 'عند طلب تنظيف الديوانية، اذكر المنطقة وخامات الكنب والأرضيات وموعد استقبال الضيوف. حدّد أيضاً الأماكن التي تحتاج إلى تنظيف عميق.',
  },
  deep: {
    en: 'For deep cleaning, share your location, property size and the rooms, edges or high-use areas that need extra care. A detailed list helps the team discuss the work and assess availability for your preferred date.',
    ar: 'عند الاستفسار عن تنظيف عميق، اذكر موقعك ومساحة العقار والغرف والحواف أو المناطق كثيرة الاستخدام التي تحتاج إلى عناية إضافية. تساعد القائمة التفصيلية الفريق على مناقشة العمل ودراسة التوافر في الموعد المفضل.',
  },
} satisfies Record<string, Record<Language, string>>

type ServiceGuideLinks = Partial<Record<ServicePageData['id'], Record<Language, string> & {
  target: ServicePageData['page']['slug']
}>>

export const serviceGuideLinks: ServiceGuideLinks = {
  home: {
    target: 'apartment-cleaning',
    en: 'Moving into an empty flat or cleaning a furnished apartment? See our dedicated',
    ar: 'إذا تبي تنظيف شقة قبل السكن أو تنظيف شقة مفروشة، شوف خدمة',
  },
  deep: {
    target: 'apartment-cleaning',
    en: 'If your main priority is a room-by-room clean before moving into a flat, explore our',
    ar: 'إذا كانت أولويتك تنظيف الشقة غرفةً غرفة قبل السكن، تعرّف على خدمة',
  },
  sofa: {
    target: 'apartment-cleaning',
    en: 'Need the rest of your flat cleaned as well? See our',
    ar: 'هل تحتاج إلى تنظيف باقي الشقة أيضاً؟ تعرّف على خدمة',
  },
  'sofa-only': {
    target: 'carpet-cleaning',
    en: 'For rugs and fitted carpets, explore our dedicated',
    ar: 'للعناية بالسجاد والموكيت، تعرّف على خدمتنا المتخصصة في',
  },
  carpet: {
    target: 'sofa-cleaning',
    en: 'For fabric seating and cushions, explore our dedicated',
    ar: 'للعناية بالمقاعد القماشية والوسائد، تعرّف على خدمتنا المتخصصة في',
  },
  villa: {
    target: 'sofa-cleaning',
    en: 'If the guest room seating needs separate fabric care, see our',
    ar: 'إذا قنفات صالة الضيوف تحتاج غسيل منفصل، شوف خدمة',
  },
  apartment: {
    target: 'sofa-carpet-cleaning',
    en: 'For fabric seats, rugs or fitted carpets, ask separately about our',
    ar: 'إذا احتجت إلى تنظيف المقاعد القماشية أو السجاد والموكيت، استفسر عن خدمة',
  },
  office: {
    target: 'sofa-carpet-cleaning',
    en: 'If the reception seating or carpets need extra care, see our',
    ar: 'إذا احتاج كنب الاستقبال أو السجاد إلى عناية إضافية، تعرّف على خدمة',
  },
  jakhour: {
    target: 'diwaniya-cleaning',
    en: 'For guest reception areas, see our dedicated',
    ar: 'للعناية بمساحات استقبال الضيوف، تعرّف على خدمتنا المتخصصة في',
  },
  farmhouse: {
    target: 'sofa-carpet-cleaning',
    en: 'If upholstered seating or carpets need extra care, see our',
    ar: 'إذا احتاج الكنب أو السجاد إلى عناية إضافية، تعرّف على خدمة',
  },
  diwaniya: {
    target: 'deep-cleaning',
    en: 'If other rooms need detailed attention before guests arrive, see our',
    ar: 'إذا احتاجت غرف أخرى إلى عناية إضافية قبل وصول الضيوف، تعرّف على خدمة',
  },
}

export const ruralServiceGuideLinks: ServiceGuideLinks = {
  diwaniya: {
    target: 'jakhour-cleaning',
    en: 'For a majlis inside a jakhour or rural rest house, see',
    ar: 'إذا الديوانية داخل جاخور أو استراحة، شوف خدمة',
  },
  sofa: {
    target: 'jakhour-cleaning',
    en: 'Preparing seating, rugs and guest rooms for a gathering at a jakhour? See',
    ar: 'إذا تبي تجهيز القنفات والزوالي وغرف الضيوف في الجاخور قبل العزيمة، شوف خدمة',
  },
  deep: {
    target: 'farmhouse-cleaning',
    en: 'Reopening a farmhouse and need to prioritise rooms for a deep clean? See',
    ar: 'إذا بتفتح بيت المزرعة بعد فترة وتبي تبدأ بالغرف الأهم، شوف خدمة',
  },
  villa: {
    target: 'farmhouse-cleaning',
    en: 'For the main residence or a guest annex on a farm in Wafra or Abdali, see',
    ar: 'لتنظيف البيت الرئيسي أو ملحق الضيوف داخل مزرعة في الوفرة أو العبدلي، شوف خدمة',
  },
}
