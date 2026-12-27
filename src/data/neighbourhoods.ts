// These are visit-planning examples, not branch locations or completed jobs.
export const neighbourhoods = [
  {
    id: 'salmiya',
    service: 'apartment-cleaning',
    related: 'sofa-cleaning',
    en: {
      title: 'Apartment cleaning in Salmiya before moving in',
      advice: 'Will the flat be empty when the team arrives? For a handover in Salmiya, share the block, floor and lift access, then tell us when the keys will be available. If the movers arrive the same day, flag the kitchen and bathrooms first so we can agree which rooms to finish before the boxes come in.',
      next: 'Keeping a furnished sitting room? Share a photo of the fabric and the seat count.',
      label: 'Sofa cleaning at home',
    },
    ar: {
      title: 'تنظيف شقق السالمية قبل السكن',
      advice: 'هل ستكون الشقة خالية عند وصول الفريق؟ عند استلام شقة في السالمية، اذكر رقم القطعة والدور وتوفّر المصعد وموعد استلام المفتاح. إذا كان نقل الأثاث في اليوم نفسه، حدّد أولوياتك في المطبخ والحمامات لنتفق على الغرف التي يلزم تجهيزها قبل وصول الأغراض.',
      next: 'إذا بقي الكنب في الصالة، أرسل صورة القماش وعدد المقاعد.',
      label: 'تنظيف الكنب في المنزل',
    },
  },
  {
    id: 'hawally',
    service: 'office-cleaning',
    related: 'carpet-cleaning',
    en: {
      title: 'Office cleaning in Hawally during business hours',
      advice: 'If your Hawally office shares an entrance with shops, specify the building entrance and any security check-in. Tell us when reception must stay open and when the meeting room is free. Mark desks with confidential papers as out of scope so we can plan around them.',
      next: 'For a carpeted reception, share its approximate dimensions and when people need to walk through it again.',
      label: 'Carpet and rug cleaning',
    },
    ar: {
      title: 'تنظيف مكاتب حولي أثناء الدوام',
      advice: 'إذا كان مكتبك في حولي يشترك مع المحلات في مدخل العمارة، وضّح المدخل المناسب وإجراءات الدخول لدى الحارس. أخبرنا متى يجب أن يبقى الاستقبال مفتوحاً ومتى تخلو غرفة الاجتماعات. حدّد المكاتب التي عليها أوراق خاصة لاستثنائها من التنظيف.',
      next: 'إذا كان الاستقبال مفروشاً بالموكيت، اذكر المساحة التقريبية وموعد الحاجة إلى استخدام الممر مجدداً.',
      label: 'تنظيف السجاد والموكيت',
    },
  },
  {
    id: 'farwaniya',
    service: 'deep-cleaning',
    related: 'house-cleaning',
    en: {
      title: 'Deep cleaning for kitchens and bathrooms in Farwaniya',
      advice: 'For a home in Farwaniya, send the block and a close-up of the surfaces that need attention. A photo of grease on cabinet fronts tells us more than a room count. For bathroom deposits, identify the tile or stone if you know it and mention any damaged grout before we agree the scope.',
      next: 'If the rest of the home needs a lighter clean, list those rooms separately.',
      label: 'House cleaning visit',
    },
    ar: {
      title: 'تنظيف عميق للمطابخ والحمامات في الفروانية',
      advice: 'لطلب تنظيف منزل في الفروانية، أرسل رقم القطعة وصورة قريبة للأسطح المطلوبة. صورة الدهون على واجهات الخزائن تفيدنا أكثر من عدد الغرف وحده. بالنسبة لترسّبات الحمام، اذكر نوع البلاط أو الحجر إن كنت تعرفه ونبّهنا إلى أي تلف في الفواصل قبل الاتفاق على المهام.',
      next: 'إذا احتجت إلى تنظيف أخف لبقية المنزل، اذكر تلك الغرف في قائمة منفصلة.',
      label: 'خدمة تنظيف المنازل',
    },
  },
] as const
