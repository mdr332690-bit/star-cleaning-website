import type { Language } from './content'

export const specialistFaqs = {
  'sofa-only': {
    en: [
      ['Can you clean an L-shaped or corner sofa?', 'Yes, share photographs and the number of seats, including the corner section and cushions. We assess the fabric, access and condition before confirming the work.'],
      ['Can you remove coffee or food stains from upholstery?', 'Tell us what caused the stain, when it happened and what has already been applied. We discuss a suitable approach for the material; complete removal is not guaranteed.'],
      ['How long will my sofa take to dry?', 'Drying depends on fabric, padding, cleaning method and ventilation. Ask for guidance when the team assesses the sofa, and avoid using damp seating until it is dry.'],
      ['Do I need to move my sofa before the visit?', 'Clear loose items and tell us about access around the seats. Do not lift heavy furniture on your own; discuss any movement needed when you request a quote.'],
    ],
    ar: [
      ['هل تنظفون الكنب الزاوية أو الكنب على شكل حرف L؟', 'نعم، أرسل الصور وعدد المقاعد بما فيها الزاوية والوسائد. نراجع نوع القماش وسهولة الوصول وحالة الكنب قبل تأكيد العمل.'],
      ['هل يمكن إزالة بقع القهوة والطعام من الكنب؟', 'أخبرنا بسبب البقعة ووقت حدوثها وما استخدمته عليها سابقاً. نناقش طريقة تناسب الخامة ولا نضمن إزالة كل البقع بالكامل.'],
      ['كم يستغرق جفاف الكنب بعد التنظيف؟', 'تختلف مدة الجفاف حسب القماش والحشوة وطريقة التنظيف والتهوية. اسأل الفريق عن الإرشادات عند تقييم الكنب وتجنب استخدام المقاعد الرطبة حتى تجف.'],
      ['هل يجب تحريك الكنب قبل وصول الفريق؟', 'أبعد الأغراض الصغيرة وأخبرنا بترتيبات الوصول حول المقاعد. لا تحرك الأثاث الثقيل بنفسك وناقش الحاجة إلى تحريكه عند طلب عرض السعر.'],
    ],
  },
  carpet: {
    en: [
      ['How much does carpet cleaning cost in Kuwait?', 'Send the dimensions, photos and location of your rugs or fitted carpet. Pricing reflects area, fibre type, condition and agreed work; a minimum visit fee applies.'],
      ['Can you clean carpet in offices and diwaniyas?', 'Yes, tell us the carpeted area, furniture that limits access and your preferred visit time. We confirm the scope and availability before booking.'],
      ['Can you deal with old stains or odours?', 'Share the cause and age of any stain or odour and previous cleaning attempts. Results depend on the fibres, backing and condition; complete removal is not guaranteed.'],
      ['How should I prepare my carpet for cleaning?', 'Remove small objects from the floor and identify delicate rugs or existing damage. Discuss heavy furniture, access and ventilation with the team before the visit.'],
    ],
    ar: [
      ['كم سعر تنظيف السجاد في الكويت؟', 'أرسل مقاسات السجاد أو الموكيت والصور واسم المنطقة. يعتمد السعر على المساحة ونوع الألياف والحالة ونطاق العمل المتفق عليه، مع حد أدنى لرسوم الزيارة.'],
      ['هل تنظفون سجاد المكاتب والديوانيات؟', 'نعم، اذكر مساحة الموكيت والأثاث الذي يعيق الوصول والموعد المفضل. نؤكد نطاق العمل والتوافر قبل الحجز.'],
      ['هل يمكن معالجة البقع القديمة أو الروائح؟', 'أخبرنا بسبب البقع أو الروائح وعمرها ومحاولات التنظيف السابقة. تعتمد النتيجة على الألياف والبطانة والحالة ولا نضمن الإزالة الكاملة.'],
      ['كيف أجهز السجاد قبل التنظيف؟', 'أبعد الأغراض الصغيرة عن الأرضية وحدد السجاد الحساس أو التلف الموجود سابقاً. ناقش الأثاث الثقيل وترتيبات الوصول والتهوية مع الفريق قبل الزيارة.'],
    ],
  },
} satisfies Record<'sofa-only' | 'carpet', Record<Language, [string, string][]>>
