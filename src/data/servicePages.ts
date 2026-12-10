import { services } from './content'
import type { Language } from './content'
import { apartmentService } from './apartmentCleaning'
import { diwaniyaService } from './diwaniyaCleaning'
import { sofaOnlyService, carpetService } from './specialistCleaning'
import { propertyCleaningServices } from './propertyCleaning'

export const servicePageCopy = {
  home: {
    slug: 'house-cleaning',
    heading: {
      en: 'House Cleaning in Kuwait',
      ar: 'تنظيف المنازل في الكويت',
    },
    title: {
      en: 'House Cleaning Services in Kuwait | Star Cleaning',
      ar: 'شركة تنظيف منازل وبيوت بالكويت | ستار كلينينج',
    },
    description: {
      en: 'Book professional house cleaning in Kuwait for living rooms, bedrooms, kitchens, bathrooms and floors. Request a tailored WhatsApp quote.',
      ar: 'شركة تنظيف بيوت ومنازل بالكويت لتنظيف الصالات والغرف والمطابخ والحمامات والأرضيات حسب الاتفاق. فريق رجالي محترف، احجز عبر واتساب.',
    },
    intro: {
      en: 'Star Cleaning provides professional house cleaning across Kuwait with a mobile male cleaning team. Choose the rooms and surfaces you want cleaned: living areas, bedrooms, kitchens, bathrooms and accessible floors. Whether your home needs a refresh or more detailed care, we agree the cleaning scope, availability and price before booking. This is a team cleaning service, not an hourly maid service.',
      ar: 'تقدم ستار كلينينج خدمة تنظيف المنازل والبيوت في جميع مناطق الكويت بفريق تنظيف رجالي محترف يصل إلى موقعك. تشمل الخدمة حسب الاتفاق تنظيف الصالات وغرف النوم وأسطح المطابخ والحمامات والأرضيات المتاحة، وإزالة الغبار والكنس. سواء كنت تحتاج إلى تنظيف البيت أو عناية إضافية ببعض الغرف، نتفق معك على نطاق العمل والموعد والسعر قبل الحجز. الخدمة بفريق تنظيف متخصص وليست خدمة خادمات بالساعة.',
    },
    planningTitle: {
      en: 'House cleaning prices and booking',
      ar: 'أسعار تنظيف البيوت وحجز خدمة تنظيف المنازل',
    },
    planning: {
      en: 'Send your area, approximate home size, number of rooms and bathrooms, preferred date and photos on WhatsApp. Tell us which surfaces need extra attention and whether you also need sofa or carpet cleaning. Pricing depends on the agreed work, size and condition. We accept enquiries in Kuwait City, Salmiya, Hawally, Farwaniya and throughout Kuwait.',
      ar: 'أرسل عبر واتساب اسم المنطقة ومساحة المنزل التقريبية وعدد الغرف والحمامات والموعد المفضل والصور. حدد الأسطح التي تحتاج إلى عناية إضافية، واذكر إذا كنت ترغب في تنظيف الكنب أو السجاد أيضاً. يعتمد السعر على المساحة والحالة ونطاق العمل المتفق عليه. نستقبل طلبات تنظيف البيوت في مدينة الكويت والسالمية وحولي والفروانية وبقية مناطق الكويت.',
    },
    careTitle: {
      en: 'What can a house cleaning visit include?',
      ar: 'ماذا تشمل خدمة تنظيف البيت؟',
    },
    care: {
      en: 'Discuss dusting reachable furniture, vacuuming and cleaning accessible floors in bedrooms and living areas; wiping kitchen worktops and sinks; and cleaning bathroom surfaces. Share instructions for tile, stone or wood floors and mention any furniture that restricts access. Extra work such as detailed corners or heavily used areas can be discussed as deep cleaning. Confirm the checklist before the team arrives.',
      ar: 'يمكن الاتفاق على إزالة الغبار عن الأثاث المتاح والكنس وتنظيف الأرضيات في غرف النوم والصالات، ومسح أسطح المطبخ والمغاسل وتنظيف أسطح الحمامات. شاركنا تعليمات العناية بالبلاط أو الحجر أو الخشب، وحدد الأماكن التي يعيق الأثاث الوصول إليها. إذا احتاجت الزوايا أو المناطق كثيرة الاستخدام إلى عناية أدق، يمكن مناقشة التنظيف العميق. أكد قائمة المهام قبل وصول الفريق.',
    },
    compareId: 'deep',
    compareIntro: {
      en: 'For edges, corners and high-use areas that need extra attention, explore:',
      ar: 'للحواف والزوايا والمناطق كثيرة الاستخدام التي تحتاج إلى عناية إضافية، تعرّف على:',
    },
    question: {
      en: 'How much does house cleaning cost in Kuwait?',
      ar: 'كم سعر تنظيف البيت وكيف أحجز تنظيف منازل بالكويت؟',
    },
    answer: {
      en: 'The quote depends on your home size, room count, condition and agreed tasks. Send photos and your location on WhatsApp for a tailored price. Ask which tasks are included and confirm availability before booking.',
      ar: 'يعتمد سعر تنظيف البيت على المساحة وعدد الغرف وحالة المكان والمهام المطلوبة. أرسل الصور واسم المنطقة عبر واتساب للحصول على عرض سعر يناسب احتياجاتك، وتأكد من المهام المشمولة وتوافر الموعد قبل الحجز.',
    },
  },
  office: {
    slug: 'office-cleaning',
    heading: { en: 'Office Cleaning in Kuwait', ar: 'تنظيف المكاتب في الكويت' },
    title: {
      en: 'Office Cleaning Services in Kuwait | Star Cleaning',
      ar: 'شركة تنظيف مكاتب وشركات بالكويت | ستار كلينينج',
    },
    description: {
      en: 'Professional office cleaning in Kuwait for workstations, meeting rooms, reception, pantries and washrooms. Ask for a business cleaning quote.',
      ar: 'شركة تنظيف مكاتب بالكويت للعناية بالمكاتب والاستقبال وغرف الاجتماعات والحمامات. نسّق موعد الزيارة وترتيبات الدخول واطلب عرض سعر عبر واتساب.',
    },
    intro: {
      en: 'Star Cleaning provides on-site office and workplace cleaning across Kuwait with a professional male team. Agree a cleaning plan for workstations, meeting rooms, reception areas, shared spaces, pantries and washrooms. Tell us which areas must remain in use and which surfaces need attention, so the visit can be planned around your business routine.',
      ar: 'تقدم ستار كلينينج خدمات تنظيف المكاتب والشركات في الكويت بفريق تنظيف رجالي محترف يصل إلى مقر عملك. ناقش معنا تنظيف محطات العمل وغرف الاجتماعات والاستقبال والمساحات المشتركة والمطابخ الصغيرة والحمامات. حدد الأماكن التي يجب أن تبقى قيد الاستخدام والأسطح المطلوبة لننسق الزيارة بما يناسب طبيعة عملك.',
    },
    planningTitle: {
      en: 'Office cleaning quotes and visit scheduling',
      ar: 'أسعار تنظيف المكاتب وتنسيق الزيارة',
    },
    planning: {
      en: 'Send your office location, approximate floor area, number of rooms, working hours and preferred visit time via WhatsApp. Identify reception, meeting rooms and washrooms separately, and tell us if you need a one-time visit or want to discuss ongoing care. Pricing and availability depend on the agreed tasks. We accept enquiries across Kuwait, including Kuwait City, Sharq, Hawally and Salmiya.',
      ar: 'أرسل موقع المكتب ومساحته التقريبية وعدد الغرف وأوقات العمل والموعد المفضل عبر واتساب. حدد الاستقبال وغرف الاجتماعات والحمامات، واذكر إن كنت تحتاج إلى زيارة واحدة أو ترغب في مناقشة تنظيف دوري. يعتمد السعر والتوافر على المهام المتفق عليها. نستقبل طلبات تنظيف الشركات في مدينة الكويت والشرق وحولي والسالمية وبقية المناطق.',
    },
    careTitle: {
      en: 'Office cleaning checklist for desks, reception and washrooms',
      ar: 'ماذا تشمل خدمة تنظيف المكاتب والشركات؟',
    },
    care: {
      en: 'Discuss dusting and wiping accessible desks and tables, reception and shared surfaces, pantry and washroom care, and accessible floors. Tell us which computers, documents, cables and equipment must not be moved. Arrange access with your staff and identify corridors that must stay clear. Confirm the checklist before work starts, including whether reception seating or fitted carpets need a separate clean.',
      ar: 'ناقش معنا إزالة الغبار ومسح المكاتب والطاولات المتاحة وأسطح الاستقبال والمساحات المشتركة والعناية بالمطبخ الصغير والحمامات والأرضيات. حدد أجهزة الكمبيوتر والمستندات والكابلات والمعدات التي لا ينبغي تحريكها. نسق ترتيبات الدخول مع موظفيك وحدد الممرات التي يجب أن تبقى خالية. اتفق على قائمة المهام قبل بدء العمل وحدد ما إذا كان كنب الاستقبال أو الموكيت يحتاج إلى تنظيف منفصل.',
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
      en: 'Yes. Share your working hours, access arrangements and preferred visit time. We can discuss a one-time visit or ongoing office care; the schedule, tasks, quote and availability must be agreed before booking.',
      ar: 'نعم. شاركنا أوقات العمل وترتيبات الدخول والموعد المفضل. يمكن مناقشة زيارة واحدة أو تنظيف دوري للمكتب، ويتم الاتفاق على الجدول والمهام والسعر والتوافر قبل الحجز.',
    },
  },
  villa: {
    slug: 'villa-cleaning',
    heading: { en: 'Villa Cleaning in Kuwait', ar: 'تنظيف الفلل والقسائم في الكويت' },
    title: {
      en: 'Villa Cleaning in Kuwait | Star Cleaning',
      ar: 'تنظيف الفلل والقسائم بالكويت | ستار كلينينج',
    },
    description: {
      en: 'Professional villa cleaning across Kuwait for rooms, staircases, living areas and interior floors. Request a floor-by-floor cleaning quote.',
      ar: 'شركة تنظيف فلل وقسائم بالكويت بفريق رجالي محترف. تنظيف الغرف والصالات والسلالم والأرضيات حسب الاتفاق. اطلب عرض سعر عبر واتساب.',
    },
    intro: {
      en: 'Star Cleaning offers professional villa cleaning across Kuwait for larger homes, with a mobile male cleaning team. Plan the work floor by floor: bedrooms, family living rooms, guest areas, stairs and accessible interior surfaces. Whether you want to refresh selected rooms or discuss a deep clean, we agree your priorities, access arrangements and quote before booking.',
      ar: 'تقدم ستار كلينينج خدمة تنظيف الفلل والقسائم السكنية في الكويت بفريق تنظيف رجالي محترف يصل إلى موقعك. نناقش خطة تنظيف تناسب الفيلا طابقاً بطابق، من غرف النوم وصالات العائلة ومناطق استقبال الضيوف إلى السلالم والأرضيات والأسطح الداخلية المتاحة. سواء كنت ترغب في تنظيف غرف محددة أو تنظيف عميق، نتفق معك على الأولويات وترتيبات الدخول وعرض السعر قبل الحجز.',
    },
    planningTitle: {
      en: 'Villa cleaning prices and floor-by-floor planning',
      ar: 'أسعار تنظيف الفلل وخطة العمل لكل طابق',
    },
    planning: {
      en: 'Send photos, your area, the approximate villa size, number of floors, rooms, bathrooms and staircases on WhatsApp. Tell us which floors are furnished and which spaces are priorities, and mention any separate sofa, carpet or diwaniya cleaning needs. Quotes reflect the property size, condition and agreed scope. We accept enquiries throughout Kuwait, including Salwa, Bayan, Jabriya and Sabah Al Salem.',
      ar: 'أرسل الصور واسم المنطقة ومساحة الفيلا التقريبية وعدد الطوابق والغرف والحمامات والسلالم عبر واتساب. حدد الطوابق المفروشة والمساحات ذات الأولوية، واذكر إن كنت تحتاج أيضاً إلى غسيل الكنب أو السجاد أو تنظيف الديوانية. يعتمد عرض السعر على المساحة والحالة ونطاق العمل. نستقبل الطلبات في سلوى وبيان والجابرية وصباح السالم وجميع مناطق الكويت.',
    },
    careTitle: {
      en: 'Interior cleaning, staircases and floor care',
      ar: 'تنظيف الفلل من الداخل والسلالم والأرضيات',
    },
    care: {
      en: 'Agree a checklist for accessible floors, interior surfaces, living areas and stairs on each level. Note delicate floor finishes, existing wear, furniture restrictions and rooms that should not be entered. Discuss extra care for kitchens or bathrooms as needed. Confirm any additional upholstery or carpet work separately so you understand exactly what the visit includes.',
      ar: 'اتفق على قائمة تشمل الأرضيات والأسطح الداخلية المتاحة والصالات والسلالم في كل طابق. اذكر التشطيبات الحساسة والتآكل الموجود مسبقاً والأماكن التي يعيق الأثاث الوصول إليها والغرف التي لا تريد دخولها. ناقش العناية الإضافية بالمطابخ أو الحمامات عند الحاجة، وحدد أعمال غسيل المفروشات أو السجاد الإضافية حتى تعرف ما تشمله الزيارة.',
    },
    compareId: 'home',
    compareIntro: {
      en: 'For the everyday rooms and surfaces within a smaller home or apartment, explore:',
      ar: 'للغرف والأسطح المستخدمة يومياً في منزل أصغر أو شقة، تعرّف على:',
    },
    question: {
      en: 'How much does villa cleaning cost in Kuwait?',
      ar: 'كم سعر تنظيف الفلل والقسائم في الكويت؟',
    },
    answer: {
      en: 'Villa cleaning prices depend on the number of floors, room count, property condition and agreed work. Share photos and the areas that need attention to receive a tailored quote and confirm availability before booking.',
      ar: 'يعتمد سعر تنظيف الفيلا أو القسيمة السكنية على عدد الطوابق والغرف وحالة المكان ونطاق العمل. أرسل الصور وحدد الأماكن المطلوبة للحصول على عرض سعر يناسب الفيلا، وتأكد من توافر الموعد قبل الحجز.',
    },
  },
  sofa: {
    slug: 'sofa-carpet-cleaning',
    heading: {
      en: 'Sofa & Carpet Cleaning in Kuwait',
      ar: 'غسيل وتنظيف الكنب والسجاد في الكويت',
    },
    title: {
      en: 'Sofa & Carpet Cleaning Together in Kuwait | Star Cleaning',
      ar: 'غسيل الكنب والسجاد بزيارة واحدة بالكويت | ستار كلينينج',
    },
    description: {
      en: 'Book sofa and carpet cleaning together at your home in Kuwait. Share photos of fabric seating, rugs and fitted carpets for a single WhatsApp quote.',
      ar: 'غسيل الكنب والسجاد والزوالي في منزلك بالكويت بزيارة واحدة. يعتمد عرض السعر على نوع القماش وحجم القطع ونطاق العمل. أرسل الصور عبر واتساب.',
    },
    intro: {
      en: 'Star Cleaning provides on-site sofa, carpet and upholstery cleaning across Kuwait for homes, apartments, villas and diwaniyas. Our professional male cleaning team can discuss cleaning fabric sofas, upholstered seats, cushions, rugs and fitted carpets. If both seating and floor textiles need cleaning, request a combined visit with one agreed scope and quote. Tell us about dust, stains and delicate materials so we can discuss suitable care for each item.',
      ar: 'إذا كنت تبحث عن شركة غسيل كنبات وتنظيف سجاد بالكويت، تقدم ستار كلينينج خدمة متنقلة في منزلك بجميع مناطق الكويت. إذا تبي غسيل القنفات والزوالي أو الموكيت في زيارة واحدة، أرسل تفاصيل القطع كلها للحصول على عرض سعر واحد حسب نطاق العمل. تشمل الطلبات المشتركة الكنب والوسائد والسجاد والموكيت في الشقق والفلل والديوانيات حسب الاتفاق. يعمل فريقنا الرجالي المتخصص على تقديم خدمة تنظيف احترافية وفق نطاق العمل المتفق عليه. أخبرنا بنوع القماش وحالته والبقع الموجودة لنناقش طريقة التنظيف المناسبة للخامة.',
    },
    planningTitle: {
      en: 'Combined sofa and carpet cleaning: prices and booking',
      ar: 'أسعار غسيل الكنب والسجاد معاً وطريقة الحجز',
    },
    planning: {
      en: 'For a quote, send us photos on WhatsApp with your area, the number of sofa seats or approximate carpet dimensions, and the condition of the fabric. Pricing depends on the size, material and agreed scope, and a minimum visit fee applies. Confirm the quotation and availability before booking. If you want sofa and carpet cleaning in one visit, include photos and sizes of both in the same enquiry. Ask about visits in Salmiya, Hawally, Farwaniya, Jabriya, Sabah Al Salem, Kuwait City and other areas across Kuwait.',
      ar: 'لمعرفة سعر غسيل الكنبات أو تنظيف السجاد، أرسل صور القطع عبر واتساب مع اسم المنطقة وعدد مقاعد الكنب أو المقاسات التقريبية للسجاد وحالة القماش. يعتمد عرض السعر على الحجم والخامة ونطاق العمل، ويطبق حد أدنى لرسوم الزيارة. يتم الاتفاق على السعر والتوافر قبل الحجز. إذا كنت ترغب في غسيل الكنبات والزوالي في زيارة واحدة، أرسل صور ومقاسات جميع القطع ضمن الطلب نفسه. نستقبل طلبات الخدمة في السالمية وحولي والفروانية والجابرية وصباح السالم ومدينة الكويت وبقية مناطق الكويت.',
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
      en: 'Deep Cleaning Services in Kuwait | Star Cleaning',
      ar: 'تنظيف عميق للمنازل والمطابخ بالكويت | ستار كلينينج',
    },
    description: {
      en: 'Deep cleaning in Kuwait for kitchens, bathrooms, floors and hard-to-reach corners within safe access. Discuss stove surface care and request a quote.',
      ar: 'تنظيف عميق بالكويت للمطابخ والحمامات والأرضيات، مع العناية بالحواف والزوايا والأسطح كثيرة الاستخدام حسب الاتفاق. اطلب عرض سعر عبر واتساب.',
    },
    intro: {
      en: 'Star Cleaning provides professional deep cleaning across Kuwait with a mobile male cleaning team. This service is designed for homes and workplaces that need more attention than a routine clean, including accessible edges, corners, floor areas and frequently used surfaces. For kitchen cleaning, ask about accessible worktops, sinks, exterior cabinet surfaces and the accessible exterior of your stove or hob. Tell us which rooms need detailed care and we will discuss a practical cleaning checklist, quote and availability before booking.',
      ar: 'تقدم ستار كلينينج خدمة التنظيف العميق في جميع مناطق الكويت بفريق تنظيف رجالي محترف يصل إلى موقعك. تناسب هذه الخدمة المنازل والمكاتب التي تحتاج إلى عناية تتجاوز التنظيف المعتاد، وتشمل حسب الاتفاق الحواف والزوايا والأرضيات والأسطح المتاحة وكثيرة الاستخدام. إذا كنت تحتاج إلى تنظيف المطبخ أو غسيل المطابخ أو تنظيف الطباخ والغاز، أخبرنا بالأسطح المطلوبة، مثل أسطح التحضير والحوض وواجهات الخزائن والأجزاء الخارجية المتاحة من الطباخ. نتفق على قائمة المهام والسعر والموعد قبل الحجز.',
    },
    planningTitle: {
      en: 'Deep cleaning prices and what to include',
      ar: 'أسعار التنظيف العميق والمهام المطلوبة',
    },
    planning: {
      en: 'Send your location, property size, room count, photos and the surfaces that need extra attention on WhatsApp. Mention whether the space is furnished and any access restrictions. Ask about additional sofa or carpet cleaning if needed. Pricing depends on size, condition and the tasks agreed. We accept enquiries across all six governorates of Kuwait.',
      ar: 'أرسل عبر واتساب اسم المنطقة ومساحة المكان وعدد الغرف والصور والأسطح التي تحتاج إلى عناية إضافية. اذكر إن كان المكان مفروشاً وأي قيود على الوصول. استفسر عن غسيل الكنب أو السجاد إذا كنت بحاجة إليهما. يعتمد السعر على المساحة والحالة والمهام المتفق عليها. نستقبل الطلبات في جميع محافظات الكويت الست.',
    },
    careTitle: {
      en: 'Deep cleaning checklist for kitchens, bathrooms and floors',
      ar: 'التنظيف العميق للمطابخ والحمامات والأرضيات',
    },
    care: {
      en: 'Identify reachable corners, edges, floor areas around furniture, frequently touched surfaces and kitchen or bathroom areas needing extra care. For stove cleaning, share photos of the appliance and explain which cool, accessible exterior surfaces need attention. Any grease removal is subject to the surface condition and agreed scope; appliance dismantling, gas connections and repairs are not included. Share floor and surface materials so suitable care can be discussed. Explain any access limitations and items that should not be moved. Confirm the exact tasks in your quote; deep cleaning does not automatically include every specialist treatment or inaccessible area.',
      ar: 'حدد الزوايا والحواف المتاحة والأرضيات حول الأثاث والأسطح كثيرة اللمس وأماكن المطبخ أو الحمام التي تحتاج إلى عناية إضافية. عند طلب تنظيف الطباخ أو تنظيف البوتاجاز، أرسل صور الجهاز وحدد الأسطح الخارجية الباردة والمتاحة التي تحتاج إلى تنظيف. تُناقش إزالة الدهون حسب حالة السطح ونطاق العمل المتفق عليه؛ لا تشمل الخدمة فك الأجهزة أو أعمال توصيل الغاز أو الإصلاح. شاركنا نوع خامة الأرضيات والأسطح لمناقشة طريقة العناية المناسبة. وضح قيود الوصول والأغراض التي لا ينبغي تحريكها. أكد المهام في عرض السعر؛ التنظيف العميق لا يشمل تلقائياً كل المعالجات المتخصصة أو الأماكن التي يتعذر الوصول إليها.',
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
      en: 'Routine home cleaning focuses on daily-use rooms and surfaces. Deep cleaning adds agreed detail for edges, corners and high-use areas that need extra attention. Compare the two checklists and ask for a quote based on your priorities, rather than assuming that the words deep clean include every task.',
      ar: 'يركز التنظيف المعتاد على الغرف والأسطح المستخدمة يومياً، بينما يضيف التنظيف العميق عناية متفقاً عليها بالحواف والزوايا والمناطق كثيرة الاستخدام. قارن قائمة المهام واطلب عرض سعر بحسب احتياجاتك، فعبارة تنظيف عميق لا تعني تلقائياً شمول كل الأعمال.',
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

export const servicePages = [...catalogServicePages, apartmentService, diwaniyaService, sofaOnlyService, carpetService, ...propertyCleaningServices]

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
