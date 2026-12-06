/* Bashur Medical City: patient app demo (vanilla JS, no build step) */
(() => {
'use strict';

/* ================= DATA ================= */
const HOSPITAL = {
  phones: ['0771 385 8585', '0781 385 8585', '0751 385 8585'],
  lat: 35.5763673, lng: 45.4228649,
  facebook: 'https://www.facebook.com/61584901823240',
  instagram: 'https://www.instagram.com/bashurmedicalcity/',
};
const MAPS_DIR = `https://www.google.com/maps/dir/?api=1&destination=${HOSPITAL.lat},${HOSPITAL.lng}`;
const MAPS_EMBED = `https://maps.google.com/maps?q=${HOSPITAL.lat},${HOSPITAL.lng}&z=16&output=embed`;

// days: 0=Sun ... 6=Sat
const DOCTORS = [
  {
    id: 'jaafar', img: 'img/dr-jaafar.jpg', dept: 'cardio', status: 'open',
    phone: '0771 385 8585', days: [6, 1, 3], from: 16, to: 20,
    name: { ckb: 'د. جەعفەر سادق الدوری', ar: 'د. جعفر صادق الدوري', en: 'Dr. Jaafar Sadiq Al-Douri' },
    spec: { ckb: 'پسپۆڕی دڵ و قەستەرە', ar: 'أمراض القلب والقسطرة', en: 'Cardiology & Catheterization' },
    about: {
      ckb: 'پسپۆڕی نەخۆشییەکانی دڵ و دەمارەکانی خوێن، بە پسپۆڕیی ورد لە قەستەرەی دڵ و شادەمارەکان.',
      ar: 'أخصائي أمراض القلب والأوعية الدموية، باختصاص دقيق في قسطرة القلب والشرايين.',
      en: 'Specialist in cardiovascular disease with subspecialty expertise in cardiac and arterial catheterization.'
    }
  },
  {
    id: 'lanja', img: 'img/dr-lanja.jpg', dept: 'women', status: 'open',
    phone: '0774 399 1272', days: [6, 0, 1, 2, 3, 4], from: 15, to: 19,
    name: { ckb: 'د. لەنجە محەمەد زاهید قەرەداغی', ar: 'د. لەنجە محمد زاهد قەرەداغي', en: 'Dr. Lanja Mohammad Zahid Qaradaghi' },
    spec: { ckb: 'پسپۆڕی ژنان و منداڵبوون', ar: 'أمراض النساء والتوليد', en: 'Obstetrics & Gynecology' },
    about: {
      ckb: 'لە پشکنینی ژنانەوە تا بەدواداچوونی دووگیانی و منداڵبوون. یەکەم نەشتەرگەریی منداڵبوونی شاری پزیشکی باشووری بە سەرکەوتوویی ئەنجامدا.',
      ar: 'من الفحوصات النسائية إلى متابعة الحمل والولادة. أجرت أول عملية ولادة قيصرية في مدينة باشور الطبية بنجاح.',
      en: 'From gynecological checkups to prenatal care and delivery. She performed the first cesarean delivery at Bashur Medical City.'
    }
  },
  {
    id: 'dana', img: 'img/dr-dana.jpg', dept: 'blood', status: 'open',
    phone: '0770 574 0808', phone2: '0770 410 3939', days: [0, 2, 4], from: 16, to: 19,
    name: { ckb: 'د. دانا عومەر کەریم', ar: 'د. دانا عمر كريم', en: 'Dr. Dana Omar Karim' },
    spec: { ckb: 'پسپۆڕی خوێن و شێرپەنجەی لیمفاوی', ar: 'أمراض الدم والأورام اللمفاوية', en: 'Hematology & Lymphoma' },
    about: {
      ckb: 'پسپۆڕی نەخۆشییەکانی خوێن و شێرپەنجەی لیمفەگرێکان.',
      ar: 'أخصائي أمراض الدم والأورام اللمفاوية.',
      en: 'Specialist in blood disorders and lymphoma.'
    }
  },
  {
    id: 'amir', img: 'img/dr-amir.jpg', dept: 'internal', status: 'soon',
    phone: '0771 385 8585', days: [], from: 0, to: 0,
    name: { ckb: 'د. ئەمیر ئەللەکەرەم هەورامی', ar: 'د. أمير اللەكرم هورامي', en: 'Dr. Amir Allah Karam Hawrami' },
    spec: { ckb: 'هەناوی، شەکرە و غوددە', ar: 'الباطنية، السكري والغدد', en: 'Internal Medicine & Endocrinology' },
    about: {
      ckb: 'پسپۆڕی نەخۆشییەکانی هەناوی، بە پسپۆڕیی ورد لە شەکرە، غوددە، هۆرمۆنەکان و تێکچوونەکانی میتابۆلیزم.',
      ar: 'أخصائي الأمراض الباطنية، باختصاص دقيق في السكري والغدد الصماء والاضطرابات الهرمونية واضطرابات الأيض.',
      en: 'Internal medicine specialist with a subspecialty in diabetes, endocrinology, hormonal and metabolic disorders.'
    }
  }
];

const DEPTS = [
  { id: 'cardio', icon: 'heart',
    name: { ckb: 'دڵ و قەستەرە', ar: 'القلب والقسطرة', en: 'Heart & Cath Lab' },
    desc: {
      ckb: 'گەورەترین بەشی قەستەرەی دڵ لە شارەکە، یەکەم سیستەمی Biplane Angiography لە سلێمانی، سەنتەری بووژاندنەوەی دڵ (CCU)، چاودێریی دڵی منداڵان و دوو هۆڵی تایبەت بۆ نەشتەرگەریی دڵ و سنگ، لەوانە نەشتەرگەریی دڵی کراوە.',
      ar: 'أكبر قسم لقسطرة القلب في المدينة، أول نظام Biplane Angiography في السليمانية، وحدة العناية القلبية (CCU)، رعاية قلب الأطفال، وصالتان مخصصتان لجراحة القلب والصدر بما فيها القلب المفتوح.',
      en: 'The largest cath lab in the city, the first biplane angiography system in Sulaymaniyah, a cardiac care unit (CCU), pediatric cardiac care, and two dedicated cardiothoracic theatres, including open-heart surgery.'
    } },
  { id: 'women', icon: 'baby',
    name: { ckb: 'ژنان و منداڵبوون', ar: 'النسائية والتوليد', en: 'Women & Maternity' },
    desc: {
      ckb: 'سیستەمی منداڵبوونی بێ ئازار، بەدواداچوونی دووگیانی، و بەشی چاودێریی وردی منداڵی تازە لەدایکبوو (NICU).',
      ar: 'ولادة بدون ألم، متابعة الحمل، ووحدة العناية المركزة لحديثي الولادة (NICU).',
      en: 'Pain-free delivery, pregnancy follow-up, and a neonatal intensive care unit (NICU).'
    } },
  { id: 'blood', icon: 'droplet',
    name: { ckb: 'خوێن و شێرپەنجە', ar: 'أمراض الدم والأورام', en: 'Hematology & Oncology' },
    desc: {
      ckb: 'دەستنیشانکردن و چارەسەری نەخۆشییەکانی خوێن و شێرپەنجەی لیمفاوی.',
      ar: 'تشخيص وعلاج أمراض الدم والأورام اللمفاوية.',
      en: 'Diagnosis and treatment of blood disorders and lymphoma.'
    } },
  { id: 'internal', icon: 'activity',
    name: { ckb: 'هەناوی و غوددە', ar: 'الباطنية والغدد', en: 'Internal Medicine' },
    desc: {
      ckb: 'نەخۆشییەکانی هەناوی، شەکرە، غوددە و هۆرمۆنەکان.',
      ar: 'الأمراض الباطنية والسكري والغدد الصماء والهرمونات.',
      en: 'Internal medicine, diabetes, endocrine and hormonal disorders.'
    } },
  { id: 'ortho', icon: 'bone',
    name: { ckb: 'ئێسک و شکاوی', ar: 'العظام والكسور', en: 'Bone & Fracture' },
    desc: {
      ckb: 'چارەسەری پێشکەوتوو بۆ ئێسک، جومگە و فەقەرات، گۆڕینی جومگە، پێکانی وەرزشی و چارەسەری سروشتی.',
      ar: 'علاج متقدم للعظام والمفاصل والعمود الفقري، استبدال المفاصل، الإصابات الرياضية والعلاج الطبيعي.',
      en: 'Advanced care for bones, joints and spine: joint replacement, sports injuries and physiotherapy.'
    } },
  { id: 'ent', icon: 'ear',
    name: { ckb: 'گوێ، لووت و قوڕگ', ar: 'الأنف والأذن والحنجرة', en: 'ENT' },
    desc: {
      ckb: 'کلینیکەکانی ENT لە قاتی یەکەم، بە نوێترین تەکنەلۆژیا بۆ دەستنیشانکردن و چارەسەر.',
      ar: 'عيادات الأنف والأذن والحنجرة في الطابق الأول بأحدث تقنيات التشخيص والعلاج.',
      en: 'ENT clinics on the first floor with the latest diagnostic and treatment technology.'
    } },
  { id: 'surgery', icon: 'scissors',
    name: { ckb: 'نەشتەرگەری', ar: 'الجراحة', en: 'Surgery Center' },
    desc: {
      ckb: '١٨ هۆڵی نەشتەرگەری، لەوانە سەنتەرێکی ١٥ هۆڵی لە قاتی چوارەم، بە دیواری HPL و کۆنتڕۆڵی توندی هەوکردن.',
      ar: '18 صالة عمليات، منها مركز من 15 صالة في الطابق الرابع، بجدران HPL ومكافحة صارمة للعدوى.',
      en: '18 operating theatres, including a 15-theatre surgical center on the 4th floor, with HPL walls and strict infection control.'
    } },
  { id: 'icu', icon: 'pulse',
    name: { ckb: 'چاودێریی چڕ', ar: 'العناية المركزة', en: 'Intensive Care' },
    desc: {
      ckb: 'گەورەترین یەکەی چاودێریی چڕ (ICU) لە شارەکە، ٢٤ کاتژمێر لەژێر چاودێریی پزیشکی پسپۆڕ.',
      ar: 'أكبر وحدة عناية مركزة (ICU) في المدينة، على مدار 24 ساعة بإشراف أطباء مختصين.',
      en: 'The largest ICU in the city, staffed 24/7 by specialist physicians.'
    } },
  { id: 'kidney', icon: 'kidney', soon: true,
    name: { ckb: 'گورچیلە', ar: 'الكلى', en: 'Kidney Center' },
    desc: {
      ckb: 'چارەسەری نەخۆشییەکانی گورچیلە و پرۆستات، چاندنی گورچیلە. بەم زووانە دەکرێتەوە.',
      ar: 'علاج أمراض الكلى والبروستات وزراعة الكلى. يفتتح قريباً.',
      en: 'Kidney and prostate care, including kidney transplantation. Opening soon.'
    } },
];

/* ================= STRINGS ================= */
const T = {
  ckb: {
    appName: 'شاری پزیشکیی باشوور', tagline: 'ئاستێکی جیهانی لە سلێمانی',
    welcome: 'بەخێربێیت', heroTitle: 'تەندروستیت، بە یەک دەست',
    heroSub: 'لە چەند چرکەیەکدا کات لای پزیشکە پسپۆڕەکانمان بگرە، بێ پەیوەندی و بێ چاوەڕوانی.',
    bookNow: 'کات گرتن', callUs: 'پەیوەندی', search: 'گەڕان بۆ پزیشک یان بەش...',
    qaBook: 'کات گرتن', qaDoctors: 'پزیشکەکان', qaDirections: 'ڕێنیشاندەر', qaEmergency: 'فریاکەوتن',
    ourDoctors: 'پزیشکەکانمان', seeAll: 'هەمووی', available: 'ئێستا بەردەستە', soon: 'بەم زووانە',
    departments: 'بەشەکان', cathTitle: 'گەورەترین بەشی قەستەرەی دڵ لە شارەکە',
    cathSub: 'یەکەم سیستەمی Biplane Angiography لە سلێمانی', theatres: 'هۆڵی نەشتەرگەری',
    hotlineShort: 'هێڵی گەرم', deptsCount: 'بەشی پسپۆڕ', visitUs: 'سەردانمان بکە',
    address: 'سلێمانی، سەروو گردی زەرگەتە، بەرامبەر شوقەکانی کارێزەوشک',
    tHome: 'سەرەکی', tDoctors: 'پزیشکەکان', tAppts: 'کاتەکانم', tHospital: 'نەخۆشخانە',
    all: 'هەموو', noResults: 'هیچ ئەنجامێک نەدۆزرایەوە', about: 'دەربارە',
    clinicDays: 'ڕۆژانی کار', hours: 'کاتژمێر', dept: 'بەش', book: 'کات گرتن',
    notifyMe: 'ئاگادارم بکەرەوە', notifySaved: 'کاتێک کات گرتن دەستی پێکرد ئاگادارت دەکەینەوە',
    soonNote: 'ئەم پزیشکە بەم زووانە لە شاری پزیشکیی باشوور دەست بە پێشوازی دەکات.',
    chooseDay: 'ڕۆژێک هەڵبژێرە', chooseTime: 'کاتێک هەڵبژێرە', noSlots: 'ئەم ڕۆژە پزیشک لێرە نییە',
    patient: 'زانیاری نەخۆش', forMe: 'بۆ خۆم', forOther: 'بۆ کەسێکی تر',
    fullName: 'ناوی تەواو', phone: 'ژمارەی مۆبایل', note: 'تێبینی (ئارەزوومەندانە)',
    notePh: 'بۆ نموونە: یەکەم سەردانە، ئازاری سنگ...', errName: 'تکایە ناوەکە بنووسە',
    errPhone: 'ژمارەیەکی دروست بنووسە (07xx xxx xxxx)', confirmBook: 'دڵنیاکردنەوەی کات',
    pickFirst: 'سەرەتا ڕۆژ و کات هەڵبژێرە', booked: 'کاتەکەت گیرا!',
    bookedSub: 'نەخۆشخانە بەم زووانە کاتەکەت پشتڕاست دەکاتەوە و لێرە دەیبینیت.',
    ref: 'ژمارەی کات', doctor: 'پزیشک', date: 'بەروار', time: 'کات', name: 'ناو',
    addCal: 'زیادکردن بۆ ڕۆژژمێر', myAppts: 'کاتەکانم', upcoming: 'داهاتوو', past: 'ڕابردوو',
    noAppts: 'هێشتا هیچ کاتێکت نییە', noApptsSub: 'لە چەند چرکەیەکدا کات لای پزیشکێکی پسپۆڕ بگرە.',
    cancel: 'هەڵوەشاندنەوە', cancelQ: 'ئەم کاتە هەڵدەوەشێنیتەوە؟', cancelYes: 'بەڵێ، هەڵیوەشێنەوە',
    keep: 'نەخێر، با بمێنێت', cancelled: 'کاتەکە هەڵوەشێنرایەوە', directions: 'ڕێنیشاندەر', call: 'پەیوەندی',
    st_pending: 'چاوەڕێی پشتڕاستکردنەوە', st_confirmed: 'پشتڕاستکرایەوە', st_arrived: 'گەیشتووە', st_cancelled: 'هەڵوەشاوە',
    facilities: 'خزمەتگوزارییەکان', contact: 'پەیوەندی', hotline: 'هێڵی گەرمی ٢٤ کاتژمێر',
    follow: 'سۆشیاڵ میدیا', staffView: 'شاشەی پێشوازی (ستاف)',
    staffNote: 'ئەمە ئەو شاشەیەیە کە بەشی پێشوازی دەیبینێت: هەموو کاتێکی نوێ ڕاستەوخۆ لێرە دەردەکەوێت.',
    confirm: 'پشتڕاستکردنەوە', checkin: 'گەیشت', noStaff: 'هێشتا هیچ کاتێک نییە. سەرەتا لە ئەپەکەدا کاتێک بگرە.',
    language: 'زمان', themeDark: 'ڕووکاری تاریک', themeLight: 'ڕووکاری ڕووناک',
    deptDoctors: 'پزیشکانی ئەم بەشە', noDeptDoctors: 'لیستی پزیشکانی ئەم بەشە بەم زووانە زیاد دەکرێت. بۆ زانیاری پەیوەندی بکە.',
    callHospital: 'پەیوەندی بە نەخۆشخانە', emergencyQ: 'پەیوەندی بە هێڵی گەرمی نەخۆشخانە', emergencySub: 'بۆ حاڵەتی کتوپڕ، ٢٤ کاتژمێر لە خزمەتداین.',
    mins: '30 خولەک', clinicLine: 'ژمارەی کلینیک', today: 'ئەمڕۆ', tomorrow: 'سبەی',
    reqs: 'داواکاری', pendingCount: 'چاوەڕێ', bookingFor: 'کات بۆ', newBadge: 'نوێ',
    staffConfirmed: 'کاتەکە پشتڕاستکرایەوە', staffArrived: 'نەخۆش گەیشت', openNow: 'کراوەیە',
    footer: 'شاری پزیشکیی باشوور · ئاستێکی جیهانی لە سلێمانی', hotlineCall: 'پەیوەندی بە هێڵی گەرم',
    installTitle: 'ئەپی باشوور دابمەزرێنە', installSub: 'ڕاستەوخۆ لەسەر شاشەی مۆبایلەکەت، وەک ئەپێکی ڕاستەقینە', install: 'دامەزراندن', installed: 'ئەپەکە دامەزرا', installHow: 'چۆن دایدەمەزرێنیت', gotIt: 'باشە',
    iosStep1: 'لە Safari دوگمەی هاوبەشکردن (Share) دابگرە', iosStep2: '«Add to Home Screen» هەڵبژێرە', andStep1: 'لە Chrome دوگمەی ⋮ لە سەرەوە دابگرە', andStep2: '«Install app» یان «Add to Home screen» هەڵبژێرە',
  },
  ar: {
    appName: 'مدينة باشور الطبية', tagline: 'مستوى عالمي في السليمانية',
    welcome: 'أهلاً وسهلاً', heroTitle: 'صحتك، بلمسة واحدة',
    heroSub: 'احجز موعدك مع أطبائنا المختصين خلال ثوانٍ، بدون اتصال وبدون انتظار.',
    bookNow: 'احجز موعد', callUs: 'اتصل بنا', search: 'ابحث عن طبيب أو قسم...',
    qaBook: 'احجز', qaDoctors: 'الأطباء', qaDirections: 'الاتجاهات', qaEmergency: 'الطوارئ',
    ourDoctors: 'أطباؤنا', seeAll: 'عرض الكل', available: 'يستقبل الآن', soon: 'قريباً',
    departments: 'الأقسام', cathTitle: 'أكبر قسم لقسطرة القلب في المدينة',
    cathSub: 'أول نظام Biplane Angiography في السليمانية', theatres: 'صالة عمليات',
    hotlineShort: 'خط ساخن', deptsCount: 'قسم تخصصي', visitUs: 'زورونا',
    address: 'السليمانية، أعلى تل زرگتة، مقابل شقق كاريزوشك',
    tHome: 'الرئيسية', tDoctors: 'الأطباء', tAppts: 'مواعيدي', tHospital: 'المستشفى',
    all: 'الكل', noResults: 'لا توجد نتائج', about: 'نبذة',
    clinicDays: 'أيام الدوام', hours: 'الساعات', dept: 'القسم', book: 'احجز',
    notifyMe: 'أعلمني عند التوفر', notifySaved: 'سنُعلمك عند فتح الحجز',
    soonNote: 'سيبدأ الطبيب قريباً باستقبال المرضى في مدينة باشور الطبية.',
    chooseDay: 'اختر اليوم', chooseTime: 'اختر الوقت', noSlots: 'الطبيب غير متواجد في هذا اليوم',
    patient: 'معلومات المريض', forMe: 'لنفسي', forOther: 'لشخص آخر',
    fullName: 'الاسم الكامل', phone: 'رقم الهاتف', note: 'ملاحظة (اختياري)',
    notePh: 'مثال: أول زيارة، ألم في الصدر...', errName: 'يرجى كتابة الاسم',
    errPhone: 'أدخل رقماً صحيحاً (07xx xxx xxxx)', confirmBook: 'تأكيد الحجز',
    pickFirst: 'اختر اليوم والوقت أولاً', booked: 'تم حجز موعدك!',
    bookedSub: 'سيؤكد المستشفى موعدك قريباً وستجد التأكيد هنا.',
    ref: 'رقم الحجز', doctor: 'الطبيب', date: 'التاريخ', time: 'الوقت', name: 'الاسم',
    addCal: 'أضف إلى التقويم', myAppts: 'مواعيدي', upcoming: 'القادمة', past: 'السابقة',
    noAppts: 'لا توجد مواعيد بعد', noApptsSub: 'احجز موعدك مع طبيب مختص خلال ثوانٍ.',
    cancel: 'إلغاء', cancelQ: 'هل تريد إلغاء هذا الموعد؟', cancelYes: 'نعم، إلغاء',
    keep: 'لا، أبقِه', cancelled: 'تم إلغاء الموعد', directions: 'الاتجاهات', call: 'اتصال',
    st_pending: 'بانتظار التأكيد', st_confirmed: 'مؤكد', st_arrived: 'حضر', st_cancelled: 'ملغى',
    facilities: 'المرافق', contact: 'تواصل معنا', hotline: 'الخط الساخن 24 ساعة',
    follow: 'تابعنا', staffView: 'شاشة الاستقبال (الموظفين)',
    staffNote: 'هذه الشاشة التي يراها قسم الاستقبال: يظهر كل حجز جديد هنا مباشرة.',
    confirm: 'تأكيد', checkin: 'تسجيل حضور', noStaff: 'لا توجد حجوزات بعد. احجز موعداً من التطبيق أولاً.',
    language: 'اللغة', themeDark: 'الوضع الداكن', themeLight: 'الوضع الفاتح',
    deptDoctors: 'أطباء القسم', noDeptDoctors: 'ستتم إضافة أطباء هذا القسم قريباً. للاستفسار اتصل بنا.',
    callHospital: 'اتصل بالمستشفى', emergencyQ: 'الاتصال بالخط الساخن للمستشفى', emergencySub: 'للحالات الطارئة، نحن في الخدمة على مدار 24 ساعة.',
    mins: '30 دقيقة', clinicLine: 'رقم العيادة', today: 'اليوم', tomorrow: 'غداً',
    reqs: 'طلب', pendingCount: 'بالانتظار', bookingFor: 'موعد لـ', newBadge: 'جديد',
    staffConfirmed: 'تم تأكيد الموعد', staffArrived: 'تم تسجيل الحضور', openNow: 'مفتوح',
    footer: 'مدينة باشور الطبية · مستوى عالمي في السليمانية', hotlineCall: 'اتصل بالخط الساخن',
    installTitle: 'ثبّت تطبيق باشور', installSub: 'على شاشة هاتفك مباشرة، مثل أي تطبيق', install: 'تثبيت', installed: 'تم تثبيت التطبيق', installHow: 'طريقة التثبيت', gotIt: 'حسناً',
    iosStep1: 'اضغط زر المشاركة (Share) في Safari', iosStep2: 'اختر «Add to Home Screen»', andStep1: 'في Chrome اضغط ⋮ في الأعلى', andStep2: 'اختر «Install app» أو «Add to Home screen»',
  },
  en: {
    appName: 'Bashur Medical City', tagline: 'World-class care in Sulaymaniyah',
    welcome: 'Welcome', heroTitle: 'Your care, one tap away',
    heroSub: 'Book with our specialists in seconds. No phone calls, no waiting.',
    bookNow: 'Book a visit', callUs: 'Call us', search: 'Search doctors or departments...',
    qaBook: 'Book', qaDoctors: 'Doctors', qaDirections: 'Directions', qaEmergency: 'Emergency',
    ourDoctors: 'Our doctors', seeAll: 'See all', available: 'Seeing patients', soon: 'Coming soon',
    departments: 'Departments', cathTitle: 'The largest cardiac cath lab in the city',
    cathSub: 'First biplane angiography system in Sulaymaniyah', theatres: 'Operating theatres',
    hotlineShort: 'Hotline', deptsCount: 'Specialties', visitUs: 'Visit us',
    address: 'Above Zargata Hill, opposite Karizawshk Apartments, Sulaymaniyah',
    tHome: 'Home', tDoctors: 'Doctors', tAppts: 'My visits', tHospital: 'Hospital',
    all: 'All', noResults: 'No results', about: 'About',
    clinicDays: 'Clinic days', hours: 'Hours', dept: 'Department', book: 'Book',
    notifyMe: 'Notify me', notifySaved: "We'll let you know when booking opens",
    soonNote: 'This doctor will soon start seeing patients at Bashur Medical City.',
    chooseDay: 'Choose a day', chooseTime: 'Choose a time', noSlots: 'The doctor is not in on this day',
    patient: 'Patient details', forMe: 'For me', forOther: 'Someone else',
    fullName: 'Full name', phone: 'Phone number', note: 'Note (optional)',
    notePh: 'e.g. first visit, chest pain...', errName: 'Please enter a name',
    errPhone: 'Enter a valid number (07xx xxx xxxx)', confirmBook: 'Confirm booking',
    pickFirst: 'Pick a day and time first', booked: "You're booked!",
    bookedSub: "The hospital will confirm shortly. You'll see the update right here.",
    ref: 'Booking no.', doctor: 'Doctor', date: 'Date', time: 'Time', name: 'Name',
    addCal: 'Add to calendar', myAppts: 'My appointments', upcoming: 'Upcoming', past: 'Past',
    noAppts: 'No appointments yet', noApptsSub: 'Book a visit with a specialist in seconds.',
    cancel: 'Cancel', cancelQ: 'Cancel this appointment?', cancelYes: 'Yes, cancel it',
    keep: 'Keep it', cancelled: 'Appointment cancelled', directions: 'Directions', call: 'Call',
    st_pending: 'Awaiting confirmation', st_confirmed: 'Confirmed', st_arrived: 'Checked in', st_cancelled: 'Cancelled',
    facilities: 'Facilities', contact: 'Contact', hotline: '24/7 hotline',
    follow: 'Follow us', staffView: 'Reception view (staff)',
    staffNote: 'This is what reception sees: every new booking shows up here instantly.',
    confirm: 'Confirm', checkin: 'Check in', noStaff: 'No bookings yet. Book one in the app first.',
    language: 'Language', themeDark: 'Dark mode', themeLight: 'Light mode',
    deptDoctors: 'Doctors in this department', noDeptDoctors: 'Doctors for this department will be listed soon. Call us for details.',
    callHospital: 'Call the hospital', emergencyQ: 'Call the hospital hotline', emergencySub: 'For urgent cases, we are here 24 hours a day.',
    mins: '30 min', clinicLine: 'Clinic line', today: 'Today', tomorrow: 'Tomorrow',
    reqs: 'requests', pendingCount: 'pending', bookingFor: 'Booking for', newBadge: 'New',
    staffConfirmed: 'Appointment confirmed', staffArrived: 'Patient checked in', openNow: 'Open',
    footer: 'Bashur Medical City · World-class care in Sulaymaniyah', hotlineCall: 'Call the hotline',
    installTitle: 'Install the Bashur app', installSub: 'Right on your home screen, like a real app', install: 'Install', installed: 'App installed', installHow: 'How to install', gotIt: 'Got it',
    iosStep1: 'Tap the Share button in Safari', iosStep2: 'Choose “Add to Home Screen”', andStep1: 'In Chrome, tap ⋮ at the top', andStep2: 'Choose “Install app” or “Add to Home screen”',
  }
};
const DAY_NAMES = {
  ckb: ['یەکشەممە', 'دووشەممە', 'سێشەممە', 'چوارشەممە', 'پێنجشەممە', 'هەینی', 'شەممە'],
  ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};
const DAY_SHORT = {
  ckb: ['یەک', 'دوو', 'سێ', 'چوار', 'پێنج', 'هەینی', 'شەممە'],
  ar: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};
const MONTHS = {
  ckb: ['کانوونی دووەم', 'شوبات', 'ئازار', 'نیسان', 'ئایار', 'حوزەیران', 'تەممووز', 'ئاب', 'ئەیلوول', 'تشرینی یەکەم', 'تشرینی دووەم', 'کانوونی یەکەم'],
  ar: ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

/* ================= ICONS ================= */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  steth: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M4 3h4M12 3h4"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>',
  cal: '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  calPlus: '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M12 13v5M9.5 15.5h5"/>',
  building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h2a2 2 0 0 1 2 2v10M2 21h20M9 7h2M9 11h2M9 15h2M10 3v0"/><path d="M8.5 21v-3h3v3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart: '<path d="M19.5 12.6 12 20l-7.5-7.4A4.9 4.9 0 0 1 12 6a4.9 4.9 0 0 1 7.5 6.6Z"/><path d="M4 12h4l2-3 3 6 2-3h5"/>',
  baby: '<circle cx="12" cy="7" r="4"/><path d="M10.5 6.5h0M13.5 6.5h0"/><path d="M10.5 8.5c.8.6 2.2.6 3 0"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/>',
  droplet: '<path d="M12 2.5S5.5 9.5 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2.5 12 2.5Z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
  activity: '<path d="M22 12h-4l-3 8L9 4l-3 8H2"/>',
  bone: '<path d="M17 10c.7.7 1.7 1 2.5.6a2.5 2.5 0 1 0-3-3 2.5 2.5 0 1 0-3 3L7 17.1a2.5 2.5 0 1 0-3 3 2.5 2.5 0 1 0 3 3c-.4-.8-.1-1.8.6-2.5Z" transform="translate(0 -2)"/>',
  ear: '<path d="M6 8.5a6 6 0 1 1 12 0c0 2.4-1.2 3.6-2.4 4.7-1 .9-1.6 1.7-1.6 3.3a3.5 3.5 0 0 1-6.5 1.8"/><path d="M15 8.5a3 3 0 0 0-6 0"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
  pulse: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M6 11h2.5l1.5-3 2.5 6 1.5-3H18M8 21h8M12 17v4"/>',
  kidney: '<path d="M8.5 3C5 3 3 6.5 3 10.5S5 21 9 21c3 0 3.5-2.5 3.5-4.5S11 13 11 12s1.5-1.5 1.5-4S11 3 8.5 3Z"/><path d="M12.5 12H16a3 3 0 0 1 3 3v6"/>',
  phone: '<path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.4 10.9a16 16 0 0 0 4.7 4.7l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  nav: '<path d="m3 11 18-8-8 18-2-8-8-2Z"/>',
  siren: '<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M4 21h16v-3H4zM12 3V2M4.2 6.2l-.7-.7M19.8 6.2l.7-.7M2 12H1M23 12h-1"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="M15 6 9 12l6 6"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.5 2.6 3.8 5.8 3.8 9.5S14.5 18.9 12 21.5C9.5 18.9 8.2 15.7 8.2 12S9.5 5.1 12 2.5Z"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M4.5 12.5 9.5 17.5 19.5 7"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h0"/>',
  fb: '<path d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .3-1.7 1.8-1.7h1.8V2.8A24 24 0 0 0 15 2.6c-2.6 0-4.4 1.6-4.4 4.5v2.4H7.7V13h2.9v8"/>',
  shield: '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  water: '<path d="M7 16.3c2.2 0 4-1.8 4-4 0-1.1-.6-2.2-1.7-3.1S7.3 7 7 5.5c-.3 1.5-1.2 2.9-2.3 3.8S3 11.1 3 12.3c0 2.2 1.8 4 4 4Z"/><path d="M12.6 6.6A11 11 0 0 0 14 3c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 0 1-11.9 4.9"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-4.5M12 8h0"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  share: '<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1"/>',
  dots: '<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
const MOUNT = `<svg class="mount" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M0 120 70 30l30 38 25-28 75 80Z"/></svg>`;

/* ================= STATE ================= */
const LS = {
  get(k, d) { try { const v = localStorage.getItem('bmc_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('bmc_' + k, JSON.stringify(v)); } catch {} },
};
const state = {
  lang: LS.get('lang', 'ckb'),
  theme: LS.get('theme', 'dark'),
  bookings: LS.get('bookings', []),
  notify: LS.get('notify', []),
  doctorFilter: 'all',
  query: '',
  draft: null,
};
let deferredPrompt = null;
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installDismissed = () => { try { return sessionStorage.getItem('bmc_install_x') === '1'; } catch { return false; } };
const t = k => (T[state.lang] && T[state.lang][k]) || T.en[k] || k;
const L = o => (o && (o[state.lang] || o.en)) || '';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const saveBookings = () => LS.set('bookings', state.bookings);
const doctorById = id => DOCTORS.find(d => d.id === id);
const deptById = id => DEPTS.find(d => d.id === id);
const telHref = p => 'tel:' + p.replace(/\s/g, '');
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

function fmtDate(s, withDay = true) {
  const d = parseYmd(s);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const diff = Math.round((d - today) / 864e5);
  const main = `${d.getDate()} ${MONTHS[state.lang][d.getMonth()]}`;
  if (!withDay) return main;
  const dn = diff === 0 ? t('today') : diff === 1 ? t('tomorrow') : DAY_NAMES[state.lang][d.getDay()];
  return `${dn}، ${main}`.replace('، ', state.lang === 'en' ? ', ' : '، ');
}
function slotsFor(doc) {
  const out = [];
  for (let h = doc.from; h < doc.to; h++) { out.push(`${pad(h)}:00`); out.push(`${pad(h)}:30`); }
  return out;
}
function isUpcoming(b) {
  if (b.status === 'cancelled') return false;
  const [hh, mm] = b.time.split(':').map(Number);
  const d = parseYmd(b.date); d.setHours(hh, mm);
  return d.getTime() > Date.now() - 30 * 60e3;
}
function upcomingCount() { return state.bookings.filter(isUpcoming).length; }

/* ================= CHROME ================= */
function applyChrome() {
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = state.lang === 'en' ? 'ltr' : 'rtl';
  html.dataset.theme = state.theme;
  document.querySelector('meta[name=theme-color]').content = state.theme === 'dark' ? '#0a0d08' : '#f3f5f1';
  document.title = t('appName');
}

function topbar(route) {
  const root = ['home', 'doctors', 'appts', 'hospital'].includes(route.name);
  const langLabel = { ckb: 'کو', ar: 'ع', en: 'EN' }[state.lang];
  const right = `
    <button class="lang-btn" data-act="lang" aria-label="${esc(t('language'))}">${ic('globe')}<span>${langLabel}</span></button>
    <button class="icon-btn" data-act="theme" aria-label="${esc(state.theme === 'dark' ? t('themeLight') : t('themeDark'))}">${ic(state.theme === 'dark' ? 'sun' : 'moon')}</button>`;
  if (root) {
    return `<div class="brand"><img src="img/logo.jpg" alt=""><div><b>${esc(t('appName'))}</b><small>${esc(t('tagline'))}</small></div></div>${right}`;
  }
  return `<button class="back-btn" data-act="back" aria-label="Back">${ic('back')}</button><div class="top-title">${esc(route.title || '')}</div>${right}`;
}

function tabbar(route) {
  const tabs = [
    ['home', '#/', 'home', t('tHome')],
    ['doctors', '#/doctors', 'steth', t('tDoctors')],
    ['appts', '#/appts', 'cal', t('tAppts')],
    ['hospital', '#/hospital', 'building', t('tHospital')],
  ];
  const active = route.tab;
  const n = upcomingCount();
  return tabs.map(([k, href, icon, label]) =>
    `<a class="tab ${active === k ? 'on' : ''}" href="${href}" ${active === k ? 'aria-current="page"' : ''}>${ic(icon)}<span>${esc(label)}</span>${k === 'appts' && n ? `<span class="dot">${n}</span>` : ''}</a>`
  ).join('');
}

/* ================= VIEWS ================= */
function doctorCard(d) {
  return `<a class="dcard" href="#/doctor/${d.id}">
    <div class="ph"><img src="${d.img}" alt="${esc(L(d.name))}" loading="lazy"><span class="badge ${d.status === 'soon' ? 'soon' : ''}">${esc(d.status === 'soon' ? t('soon') : t('available'))}</span></div>
    <div class="meta"><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span></div></a>`;
}
function doctorRow(d) {
  const days = d.days.length ? d.days.map(x => DAY_SHORT[state.lang][x]).join(' · ') : '';
  return `<a class="drow" href="#/doctor/${d.id}">
    <img src="${d.img}" alt="" loading="lazy">
    <div class="info"><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span>
      <div class="row-badges">${d.status === 'soon' ? `<span class="tag amber">${esc(t('soon'))}</span>` : `<span class="tag">${esc(days)}</span>`}</div></div>
    ${ic('chev', 'chev')}</a>`;
}

function viewHome() {
  const depts = DEPTS.slice(0, 6);
  return `
  <section class="hero">
    ${MOUNT}
    <div class="eyebrow">${esc(t('welcome'))} 👋</div>
    <h1>${esc(t('heroTitle'))}</h1>
    <p>${esc(t('heroSub'))}</p>
    <div class="cta-row">
      <a class="btn btn-light" href="#/doctors">${ic('calPlus')}${esc(t('bookNow'))}</a>
      <a class="btn btn-ghost" href="${telHref(HOSPITAL.phones[0])}">${ic('phone')}${esc(t('callUs'))}</a>
    </div>
  </section>

  <label class="search">${ic('search')}<input type="search" id="q" placeholder="${esc(t('search'))}" autocomplete="off" value="${esc(state.query)}"></label>
  <div id="qres"></div>

  <div class="quick">
    <a class="qa" href="#/doctors"><span class="qi">${ic('calPlus')}</span>${esc(t('qaBook'))}</a>
    <a class="qa" href="#/doctors"><span class="qi">${ic('steth')}</span>${esc(t('qaDoctors'))}</a>
    <a class="qa" href="${MAPS_DIR}" target="_blank" rel="noopener"><span class="qi">${ic('nav')}</span>${esc(t('qaDirections'))}</a>
    <button class="qa danger" data-act="emergency"><span class="qi">${ic('siren')}</span>${esc(t('qaEmergency'))}</button>
  </div>

  <section class="section">
    <div class="section-head"><h2 class="h-lg">${esc(t('ourDoctors'))}</h2><a class="link" href="#/doctors">${esc(t('seeAll'))}</a></div>
    <div class="hscroll">${DOCTORS.map(doctorCard).join('')}</div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="h-lg">${esc(t('departments'))}</h2><a class="link" href="#/depts">${esc(t('seeAll'))}</a></div>
    <div class="dept-grid">
      ${depts.map(d => `<a class="dept" href="#/dept/${d.id}">${ic(d.icon)}<b>${esc(L(d.name))}</b></a>`).join('')}
    </div>
    <a class="feature" href="#/dept/cardio">
      <div class="big">${ic('heart')}</div>
      <div><b class="h-md">${esc(t('cathTitle'))}</b><div class="muted small mt8">${esc(t('cathSub'))}</div></div>
    </a>
  </section>

  <section class="section">
    <div class="stats">
      <div class="stat"><b>18</b><span>${esc(t('theatres'))}</span></div>
      <div class="stat"><b>24/7</b><span>${esc(t('hotlineShort'))}</span></div>
      <div class="stat"><b>${DEPTS.length}</b><span>${esc(t('deptsCount'))}</span></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="h-lg">${esc(t('visitUs'))}</h2></div>
    <div class="info-card">
      <a class="info-line" href="${MAPS_DIR}" target="_blank" rel="noopener">${ic('pin')}<div class="t"><b>${esc(t('appName'))}</b><span>${esc(t('address'))}</span></div>${ic('chev', 'chev')}</a>
      <a class="info-line" href="${telHref(HOSPITAL.phones[0])}">${ic('phone')}<div class="t"><b>${esc(t('hotline'))}</b><span class="ltr">${HOSPITAL.phones[0]}</span></div>${ic('chev', 'chev')}</a>
    </div>
  </section>
  <div class="foot">${esc(t('footer'))}</div>
  ${installBanner()}`;
}

function installBanner() {
  if (isStandalone() || installDismissed()) return '';
  return `<div class="install-bar" role="region" aria-label="${esc(t('installTitle'))}">
    <img src="img/icon-192.png" alt="">
    <div class="ib-t"><b>${esc(t('installTitle'))}</b><span>${esc(t('installSub'))}</span></div>
    <button class="btn btn-primary ib-go" data-act="install">${ic('download')}${esc(t('install'))}</button>
    <button class="ib-x" data-act="installClose" aria-label="Close">${ic('x')}</button>
  </div>`;
}

function searchResults(q) {
  q = q.trim().toLowerCase();
  if (!q) return '';
  const match = o => Object.values(o).some(v => v.toLowerCase().includes(q));
  const docs = DOCTORS.filter(d => match(d.name) || match(d.spec));
  const deps = DEPTS.filter(d => match(d.name));
  if (!docs.length && !deps.length) return `<p class="muted small mt12">${esc(t('noResults'))}</p>`;
  return `<div class="mt12 list-gap">${docs.map(doctorRow).join('')}${deps.map(d => `<a class="drow" href="#/dept/${d.id}"><span class="qi" style="width:72px;height:72px;display:grid;place-items:center;border-radius:12px;background:var(--accent-soft);color:var(--accent);flex:none">${ic(d.icon)}</span><div class="info"><b>${esc(L(d.name))}</b><span>${esc(t('dept'))}</span></div>${ic('chev', 'chev')}</a>`).join('')}</div>`;
}

function viewDoctors() {
  const used = [...new Set(DOCTORS.map(d => d.dept))];
  const list = DOCTORS.filter(d => state.doctorFilter === 'all' || d.dept === state.doctorFilter);
  return `
  <h1 class="h-xl">${esc(t('ourDoctors'))}</h1>
  <div class="chips mt12">
    <button class="chip ${state.doctorFilter === 'all' ? 'on' : ''}" data-filter="all">${esc(t('all'))}</button>
    ${used.map(id => `<button class="chip ${state.doctorFilter === id ? 'on' : ''}" data-filter="${id}">${esc(L(deptById(id).name))}</button>`).join('')}
  </div>
  <div class="mt12">${list.map(doctorRow).join('')}</div>`;
}

function viewDoctor(id) {
  const d = doctorById(id);
  if (!d) return viewNotFound();
  const dep = deptById(d.dept);
  const soon = d.status === 'soon';
  const notified = state.notify.includes(d.id);
  const days = d.days.map(x => DAY_NAMES[state.lang][x]).join('، ');
  return `
  <div class="profile-top">
    <img src="${d.img}" alt="${esc(L(d.name))}">
    <div><h1>${esc(L(d.name))}</h1><p>${esc(L(d.spec))}</p>
      <div class="mt8">${soon ? `<span class="tag amber">${esc(t('soon'))}</span>` : `<span class="tag">${esc(t('available'))}</span>`}</div></div>
  </div>
  <div class="facts">
    <div class="fact"><b>${esc(L(dep.name))}</b><span>${esc(t('dept'))}</span></div>
    <div class="fact"><b class="ltr">${soon ? '—' : `${pad(d.from)}:00–${pad(d.to)}:00`}</b><span>${esc(t('hours'))}</span></div>
    <div class="fact"><b>${esc(t('mins'))}</b><span>${esc(t('time'))}</span></div>
  </div>
  <section class="section">
    <h2 class="h-md">${esc(t('about'))}</h2>
    <p class="para">${esc(L(d.about))}</p>
    ${soon ? `<p class="para">${esc(t('soonNote'))}</p>` : ''}
  </section>
  ${soon ? '' : `<section class="section"><h2 class="h-md">${esc(t('clinicDays'))}</h2><p class="para">${esc(days)}</p></section>`}
  <section class="section">
    <div class="info-card">
      <a class="info-line" href="${telHref(d.phone)}">${ic('phone')}<div class="t"><b>${esc(t('clinicLine'))}</b><span class="ltr">${d.phone}${d.phone2 ? ' · ' + d.phone2 : ''}</span></div>${ic('chev', 'chev')}</a>
      <a class="info-line" href="${MAPS_DIR}" target="_blank" rel="noopener">${ic('pin')}<div class="t"><b>${esc(t('directions'))}</b><span>${esc(t('address'))}</span></div>${ic('chev', 'chev')}</a>
    </div>
  </section>
  <div class="spacer-cta"></div>
  <div class="sticky-cta">
    ${soon
      ? `<button class="btn ${notified ? 'btn-soft' : 'btn-primary'} btn-block" data-act="notify" data-id="${d.id}" ${notified ? 'disabled' : ''}>${ic(notified ? 'check' : 'bell')}${esc(notified ? t('notifySaved') : t('notifyMe'))}</button>`
      : `<a class="btn btn-soft" href="${telHref(d.phone)}" aria-label="${esc(t('call'))}">${ic('phone')}</a><a class="btn btn-primary btn-block" href="#/book/${d.id}">${ic('calPlus')}${esc(t('book'))}</a>`}
  </div>`;
}

function nextDays(doc, n = 14) {
  const out = []; const d = new Date(); d.setHours(0, 0, 0, 0);
  for (let i = 0; i < n; i++) { const x = new Date(d); x.setDate(d.getDate() + i); out.push(x); }
  return out;
}
function takenSlots(docId, date) {
  return state.bookings.filter(b => b.doctorId === docId && b.date === date && b.status !== 'cancelled').map(b => b.time);
}
function viewBook(id) {
  const d = doctorById(id);
  if (!d || d.status === 'soon') return viewNotFound();
  if (!state.draft || state.draft.doctorId !== id) {
    const first = nextDays(d).find(x => d.days.includes(x.getDay()));
    state.draft = { doctorId: id, date: first ? ymd(first) : null, time: null, who: 'me', name: LS.get('lastName', ''), phone: LS.get('lastPhone', ''), note: '' };
  }
  const dr = state.draft;
  const days = nextDays(d);
  const now = new Date();
  const taken = dr.date ? takenSlots(d.id, dr.date) : [];
  const isToday = dr.date === ymd(now);
  const slots = slotsFor(d).map(s => {
    const [hh, mm] = s.split(':').map(Number);
    const past = isToday && (hh * 60 + mm) <= (now.getHours() * 60 + now.getMinutes() + 30);
    const cls = taken.includes(s) || past ? 'taken' : dr.time === s ? 'on' : '';
    return `<button class="slot ${cls}" data-slot="${s}" ${cls === 'taken' ? 'disabled' : ''}>${s}</button>`;
  }).join('');
  const working = dr.date && d.days.includes(parseYmd(dr.date).getDay());
  return `
  <div class="summary"><img src="${d.img}" alt=""><div><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span></div></div>

  <section class="section">
    <div class="section-head" style="margin-bottom:0"><h2 class="h-md">${esc(t('chooseDay'))}</h2><span class="muted small">${esc(dr.date ? MONTHS[state.lang][parseYmd(dr.date).getMonth()] + ' ' + parseYmd(dr.date).getFullYear() : '')}</span></div>
    <div class="days mt12">
      ${days.map(x => { const k = ymd(x); const off = !d.days.includes(x.getDay()); return `<button class="day ${dr.date === k ? 'on' : ''} ${off ? 'off' : ''}" data-day="${k}" ${off ? 'disabled' : ''}><span>${esc(DAY_SHORT[state.lang][x.getDay()])}</span><b>${x.getDate()}</b></button>`; }).join('')}
    </div>
  </section>

  <section class="section">
    <h2 class="h-md">${esc(t('chooseTime'))}</h2>
    ${working ? `<div class="slots mt12">${slots}</div>` : `<p class="muted small">${esc(t('noSlots'))}</p>`}
  </section>

  <section class="section">
    <h2 class="h-md">${esc(t('patient'))}</h2>
    <div class="seg mt12">
      <button data-who="me" class="${dr.who === 'me' ? 'on' : ''}">${esc(t('forMe'))}</button>
      <button data-who="other" class="${dr.who === 'other' ? 'on' : ''}">${esc(t('forOther'))}</button>
    </div>
    <label class="field" id="f-name"><span>${esc(t('fullName'))}</span><input id="i-name" autocomplete="name" value="${esc(dr.name)}"><div class="err-msg">${esc(t('errName'))}</div></label>
    <label class="field" id="f-phone"><span>${esc(t('phone'))}</span><input id="i-phone" type="tel" inputmode="tel" dir="ltr" placeholder="07xx xxx xxxx" autocomplete="tel" value="${esc(dr.phone)}"><div class="err-msg">${esc(t('errPhone'))}</div></label>
    <label class="field"><span>${esc(t('note'))}</span><textarea id="i-note" placeholder="${esc(t('notePh'))}">${esc(dr.note)}</textarea></label>
  </section>
  <div class="spacer-cta"></div>
  <div class="sticky-cta"><button class="btn btn-primary btn-block" data-act="confirm" ${dr.date && dr.time ? '' : 'disabled'}>${ic('check')}${esc(dr.date && dr.time ? t('confirmBook') : t('pickFirst'))}</button></div>`;
}

function viewDone(ref) {
  const b = state.bookings.find(x => x.ref === ref);
  if (!b) return viewNotFound();
  const d = doctorById(b.doctorId);
  return `
  <div class="success">
    <div class="check">${ic('check')}</div>
    <h1 class="h-xl">${esc(t('booked'))}</h1>
    <p class="muted">${esc(t('bookedSub'))}</p>
  </div>
  <div class="ticket">
    <div class="muted small">${esc(t('ref'))}</div>
    <div class="ref">${esc(b.ref)}</div>
    <div class="mt12">
      <div class="kv"><span>${esc(t('doctor'))}</span><b>${esc(L(d.name))}</b></div>
      <div class="kv"><span>${esc(t('date'))}</span><b>${esc(fmtDate(b.date))}</b></div>
      <div class="kv"><span>${esc(t('time'))}</span><b class="ltr">${esc(b.time)}</b></div>
      <div class="kv"><span>${esc(t('name'))}</span><b>${esc(b.name)}</b></div>
    </div>
  </div>
  <div class="mt16 list-gap">
    <button class="btn btn-soft btn-block" data-act="ics" data-ref="${esc(b.ref)}">${ic('calPlus')}${esc(t('addCal'))}</button>
    <a class="btn btn-primary btn-block" href="#/appts">${ic('cal')}${esc(t('myAppts'))}</a>
  </div>`;
}

function apptCard(b) {
  const d = doctorById(b.doctorId);
  const up = isUpcoming(b);
  return `<div class="appt ${up ? '' : 'past'}">
    <div class="a-top"><img src="${d.img}" alt=""><div class="t"><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span></div><span class="status ${b.status}">${esc(t('st_' + b.status))}</span></div>
    <div class="a-when"><div>${ic('cal')}${esc(fmtDate(b.date))}</div><div>${ic('clock')}<span class="ltr">${esc(b.time)}</span></div><div class="ltr" style="direction:ltr">#${esc(b.ref)}</div></div>
    ${up ? `<div class="a-act">
      <a href="${MAPS_DIR}" target="_blank" rel="noopener">${ic('nav')}${esc(t('directions'))}</a>
      <a href="${telHref(d.phone)}">${ic('phone')}${esc(t('call'))}</a>
      <button class="cancel" data-act="cancel" data-ref="${esc(b.ref)}">${ic('x')}${esc(t('cancel'))}</button>
    </div>` : ''}
  </div>`;
}

function viewAppts() {
  const sorted = [...state.bookings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const up = sorted.filter(isUpcoming);
  const past = sorted.filter(b => !isUpcoming(b)).reverse();
  if (!sorted.length) {
    return `<h1 class="h-xl">${esc(t('myAppts'))}</h1>
    <div class="empty"><div class="ei">${ic('cal')}</div><h2 class="h-md">${esc(t('noAppts'))}</h2><p>${esc(t('noApptsSub'))}</p><a class="btn btn-primary" href="#/doctors">${ic('calPlus')}${esc(t('bookNow'))}</a></div>`;
  }
  return `<h1 class="h-xl">${esc(t('myAppts'))}</h1>
  ${up.length ? `<section class="section"><h2 class="h-md" style="margin-bottom:12px">${esc(t('upcoming'))}</h2>${up.map(apptCard).join('')}</section>` : ''}
  ${past.length ? `<section class="section"><h2 class="h-md" style="margin-bottom:12px">${esc(t('past'))}</h2>${past.map(apptCard).join('')}</section>` : ''}
  <a class="btn btn-soft btn-block mt20" href="#/doctors">${ic('calPlus')}${esc(t('bookNow'))}</a>`;
}

function viewDepts() {
  return `<h1 class="h-xl">${esc(t('departments'))}</h1>
  <div class="dept-grid mt16">
    ${DEPTS.map((d, i) => `<a class="dept ${i === 0 ? 'wide' : ''}" href="#/dept/${d.id}">${d.soon ? `<span class="tag amber soon">${esc(t('soon'))}</span>` : ''}${ic(d.icon)}<div class="txt"><b>${esc(L(d.name))}</b>${i === 0 ? `<div class="muted small mt8">${esc(t('cathSub'))}</div>` : ''}</div></a>`).join('')}
  </div>`;
}

function viewDept(id) {
  const d = deptById(id);
  if (!d) return viewNotFound();
  const docs = DOCTORS.filter(x => x.dept === id);
  return `
  <div class="feature" style="margin-top:0"><div class="big">${ic(d.icon)}</div><div><h1 class="h-lg">${esc(L(d.name))}</h1>${d.soon ? `<span class="tag amber mt8">${esc(t('soon'))}</span>` : ''}</div></div>
  <p class="para mt16">${esc(L(d.desc))}</p>
  <section class="section">
    <h2 class="h-md" style="margin-bottom:12px">${esc(t('deptDoctors'))}</h2>
    ${docs.length ? docs.map(doctorRow).join('') : `<div class="info-card"><div class="info-line">${ic('info')}<div class="t"><span>${esc(t('noDeptDoctors'))}</span></div></div></div>`}
  </section>
  <a class="btn btn-soft btn-block mt20" href="${telHref(HOSPITAL.phones[0])}">${ic('phone')}${esc(t('callHospital'))}</a>`;
}

function viewHospital() {
  const fac = [
    ['heart', { ckb: 'یەکەم Biplane Angiography لە سلێمانی', ar: 'أول Biplane Angiography في السليمانية', en: 'First biplane angiography in Sulaymaniyah' }],
    ['scissors', { ckb: '١٨ هۆڵی نەشتەرگەری', ar: '18 صالة عمليات', en: '18 operating theatres' }],
    ['pulse', { ckb: 'گەورەترین یەکەی ICU لە شارەکە', ar: 'أكبر وحدة ICU في المدينة', en: 'The largest ICU in the city' }],
    ['baby', { ckb: 'منداڵبوونی بێ ئازار و NICU', ar: 'ولادة بدون ألم و NICU', en: 'Pain-free delivery & NICU' }],
    ['shield', { ckb: 'یەکەی ستێریلیزەیشنی داخراو', ar: 'وحدة تعقيم مغلقة', en: 'Closed sterilization unit' }],
    ['water', { ckb: 'سیستەمی RO بۆ تەواوی نەخۆشخانە', ar: 'نظام RO لكامل المستشفى', en: 'RO-purified water hospital-wide' }],
    ['bed', { ckb: 'ژووری تایبەتی وەک هۆتێل', ar: 'غرف خاصة بمستوى فندقي', en: 'Hotel-style private rooms' }],
  ];
  return `
  <section class="hero" style="padding-bottom:20px">${MOUNT}
    <div class="eyebrow">${esc(t('tagline'))}</div>
    <h1>${esc(t('appName'))}</h1>
    <p>${esc(t('address'))}</p>
    <div class="cta-row"><a class="btn btn-light" href="${MAPS_DIR}" target="_blank" rel="noopener">${ic('nav')}${esc(t('directions'))}</a></div>
  </section>
  <section class="section"><div class="info-card"><iframe class="map" title="map" loading="lazy" src="${MAPS_EMBED}"></iframe></div></section>
  <section class="section">
    <div class="section-head"><h2 class="h-lg">${esc(t('contact'))}</h2><span class="tag">${esc(t('hotline'))}</span></div>
    <div class="info-card">
      ${HOSPITAL.phones.map(p => `<a class="info-line" href="${telHref(p)}">${ic('phone')}<div class="t"><b class="ltr">${p}</b></div>${ic('chev', 'chev')}</a>`).join('')}
    </div>
  </section>
  <section class="section">
    <h2 class="h-lg" style="margin-bottom:12px">${esc(t('facilities'))}</h2>
    <div class="info-card">${fac.map(([i, txt]) => `<div class="info-line">${ic(i)}<div class="t"><b>${esc(L(txt))}</b></div></div>`).join('')}</div>
  </section>
  <section class="section">
    <h2 class="h-lg" style="margin-bottom:12px">${esc(t('follow'))}</h2>
    <div class="row">
      <a class="btn btn-soft" href="${HOSPITAL.instagram}" target="_blank" rel="noopener">${ic('ig')}Instagram</a>
      <a class="btn btn-soft" href="${HOSPITAL.facebook}" target="_blank" rel="noopener">${ic('fb')}Facebook</a>
    </div>
  </section>
  ${isStandalone() ? '' : `<section class="section"><button class="info-card info-line" style="width:100%;text-align:start" data-act="install">${ic('download')}<div class="t"><b>${esc(t('installTitle'))}</b><span>${esc(t('installSub'))}</span></div>${ic('chev', 'chev')}</button></section>`}
  <section class="section">
    <a class="info-card info-line" href="#/staff">${ic('users')}<div class="t"><b>${esc(t('staffView'))}</b><span>${esc(t('staffNote'))}</span></div>${ic('chev', 'chev')}</a>
  </section>
  <div class="foot">${esc(t('footer'))}</div>`;
}

function viewStaff() {
  const list = [...state.bookings].sort((a, b) => b.created - a.created);
  const pending = list.filter(b => b.status === 'pending').length;
  return `
  <div class="staff-bar">${ic('users')}<span>${esc(t('staffNote'))}</span></div>
  <div class="stats">
    <div class="stat"><b>${list.length}</b><span>${esc(t('reqs'))}</span></div>
    <div class="stat"><b>${pending}</b><span>${esc(t('pendingCount'))}</span></div>
    <div class="stat"><b>${upcomingCount()}</b><span>${esc(t('upcoming'))}</span></div>
  </div>
  <div class="mt16">
  ${list.length ? list.map(b => {
    const d = doctorById(b.doctorId);
    return `<div class="srow">
      <div class="s1"><b>${esc(b.name)}</b><span class="status ${b.status}">${esc(t('st_' + b.status))}</span></div>
      <div class="s2">${esc(L(d.name))} · ${esc(fmtDate(b.date))} · <span class="ltr">${esc(b.time)}</span></div>
      <div class="s2"><span class="ltr">${esc(b.phone)}</span> · <span class="ltr">#${esc(b.ref)}</span>${b.note ? ' · ' + esc(b.note) : ''}</div>
      ${b.status === 'pending' || b.status === 'confirmed' ? `<div class="s3">
        ${b.status === 'pending' ? `<button class="go" data-staff="confirmed" data-ref="${esc(b.ref)}">${esc(t('confirm'))}</button>` : `<button class="go" data-staff="arrived" data-ref="${esc(b.ref)}">${esc(t('checkin'))}</button>`}
        <a class="btn-soft" style="flex:1;height:38px;border-radius:9px;display:grid;place-items:center;font-weight:700;font-size:13px;background:var(--surface-2);border:1px solid var(--line)" href="${telHref(b.phone)}">${esc(t('call'))}</a>
        <button data-staff="cancelled" data-ref="${esc(b.ref)}">${esc(t('cancel'))}</button>
      </div>` : ''}
    </div>`;
  }).join('') : `<div class="empty"><div class="ei">${ic('cal')}</div><p>${esc(t('noStaff'))}</p><a class="btn btn-primary" href="#/doctors">${esc(t('bookNow'))}</a></div>`}
  </div>`;
}

function viewNotFound() {
  return `<div class="empty"><div class="ei">${ic('info')}</div><p>${esc(t('noResults'))}</p><a class="btn btn-primary" href="#/">${esc(t('tHome'))}</a></div>`;
}

/* ================= ROUTER ================= */
function parseRoute() {
  const h = location.hash.replace(/^#\/?/, '');
  const [a, b] = h.split('/');
  switch (a) {
    case '': case undefined: return { name: 'home', tab: 'home', render: viewHome };
    case 'doctors': return { name: 'doctors', tab: 'doctors', render: viewDoctors };
    case 'doctor': { const d = doctorById(b); return { name: 'doctor', tab: 'doctors', title: d ? L(d.name) : '', render: () => viewDoctor(b) }; }
    case 'book': return { name: 'book', tab: 'doctors', title: t('bookNow'), render: () => viewBook(b) };
    case 'done': return { name: 'done', tab: 'appts', title: t('myAppts'), render: () => viewDone(decodeURIComponent(b || '')) };
    case 'appts': return { name: 'appts', tab: 'appts', render: viewAppts };
    case 'depts': return { name: 'depts', tab: 'home', title: t('departments'), render: viewDepts };
    case 'dept': { const d = deptById(b); return { name: 'dept', tab: 'home', title: d ? L(d.name) : '', render: () => viewDept(b) }; }
    case 'hospital': return { name: 'hospital', tab: 'hospital', render: viewHospital };
    case 'staff': return { name: 'staff', tab: 'hospital', title: t('staffView'), render: viewStaff };
    default: return { name: '404', tab: 'home', title: '', render: viewNotFound };
  }
}

let lastHash = null;
function render(keepScroll = false) {
  applyChrome();
  const route = parseRoute();
  $('#topbar').innerHTML = topbar(route);
  $('#tabbar').innerHTML = tabbar(route);
  const view = $('#view');
  const y = window.scrollY;
  view.innerHTML = route.render();
  if (keepScroll) { window.scrollTo(0, y); }
  else {
    view.style.animation = 'none'; void view.offsetWidth; view.style.animation = '';
    window.scrollTo(0, 0);
  }
  if (route.name === 'home' && state.query) $('#qres').innerHTML = searchResults(state.query);
  lastHash = location.hash;
}

/* ================= SHEETS / TOAST ================= */
function openSheet(html) {
  $('#sheet').innerHTML = `<div class="grab"></div>${html}`;
  $('#sheet').hidden = false; $('#backdrop').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeSheet() {
  $('#sheet').hidden = true; $('#backdrop').hidden = true;
  document.body.style.overflow = '';
}
let toastTimer;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function langSheet() {
  const opts = [['ckb', 'کوردی', 'Sorani'], ['ar', 'العربية', 'Arabic'], ['en', 'English', 'English']];
  openSheet(`<h3>${esc(t('language'))}</h3>${opts.map(([k, n, s]) =>
    `<button class="opt ${state.lang === k ? 'on' : ''}" data-setlang="${k}">${ic('globe')}<span class="grow">${n}</span><span class="muted small">${s}</span>${state.lang === k ? ic('check') : ''}</button>`).join('')}`);
}

/* ================= ICS ================= */
function downloadIcs(b) {
  const d = doctorById(b.doctorId);
  const [hh, mm] = b.time.split(':').map(Number);
  const start = parseYmd(b.date); start.setHours(hh, mm);
  const end = new Date(start.getTime() + 30 * 60e3);
  const f = x => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Bashur Medical City//EN', 'BEGIN:VEVENT',
    `UID:${b.ref}@bashur`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
    `SUMMARY:${L(d.name)} - ${t('appName')}`, `LOCATION:${t('address')}`,
    `DESCRIPTION:${t('ref')}: ${b.ref}`, 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Reminder', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = `bashur-${b.ref}.ics`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ================= EVENTS ================= */
function readDraftInputs() {
  if (!state.draft) return;
  const n = $('#i-name'), p = $('#i-phone'), no = $('#i-note');
  if (n) state.draft.name = n.value;
  if (p) state.draft.phone = p.value;
  if (no) state.draft.note = no.value;
}
function newRef() {
  const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let r = 'BMC-'; for (let i = 0; i < 5; i++) r += c[Math.floor(Math.random() * c.length)];
  return r;
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act],[data-filter],[data-day],[data-slot],[data-who],[data-setlang],[data-staff]');
  if (!el) {
    if (e.target.id === 'backdrop') closeSheet();
    return;
  }
  const act = el.dataset.act;

  if (el.dataset.setlang) {
    state.lang = el.dataset.setlang; LS.set('lang', state.lang); closeSheet(); render(true); return;
  }
  if (el.dataset.filter) { state.doctorFilter = el.dataset.filter; render(true); return; }
  if (el.dataset.day) { readDraftInputs(); state.draft.date = el.dataset.day; state.draft.time = null; render(true); return; }
  if (el.dataset.slot) { readDraftInputs(); state.draft.time = el.dataset.slot; render(true); return; }
  if (el.dataset.who) {
    readDraftInputs();
    state.draft.who = el.dataset.who;
    if (el.dataset.who === 'other') { state.draft.name = ''; }
    else { state.draft.name = LS.get('lastName', ''); }
    render(true); return;
  }
  if (el.dataset.staff) {
    const b = state.bookings.find(x => x.ref === el.dataset.ref);
    if (b) {
      b.status = el.dataset.staff; saveBookings();
      toast(b.status === 'confirmed' ? t('staffConfirmed') : b.status === 'arrived' ? t('staffArrived') : t('cancelled'));
      render(true);
    }
    return;
  }

  switch (act) {
    case 'back':
      if (history.length > 1 && lastHashStack.length > 1) history.back(); else location.hash = '#/';
      break;
    case 'theme':
      state.theme = state.theme === 'dark' ? 'light' : 'dark'; LS.set('theme', state.theme); render(true); break;
    case 'lang': langSheet(); break;
    case 'emergency':
      openSheet(`<h3>${esc(t('emergencyQ'))}</h3><p class="muted">${esc(t('emergencySub'))}</p>
        <a class="btn btn-block mt12" style="background:var(--danger);color:#fff" href="${telHref(HOSPITAL.phones[0])}">${ic('phone')}<span class="ltr">${HOSPITAL.phones[0]}</span></a>
        ${HOSPITAL.phones.slice(1).map(p => `<a class="btn btn-soft btn-block mt8" href="${telHref(p)}">${ic('phone')}<span class="ltr">${p}</span></a>`).join('')}
        <button class="btn btn-block mt8" data-act="close">${esc(t('keep'))}</button>`);
      break;
    case 'close': closeSheet(); break;
    case 'install':
      if (deferredPrompt) {
        const p = deferredPrompt; deferredPrompt = null;
        p.prompt();
        p.userChoice.then(c => { if (c.outcome === 'accepted') toast(t('installed')); render(true); }).catch(() => {});
      } else {
        const steps = isIOS ? [['share', t('iosStep1')], ['calPlus', t('iosStep2')]] : [['dots', t('andStep1')], ['download', t('andStep2')]];
        openSheet(`<h3>${esc(t('installHow'))}</h3><p class="muted small">${esc(t('installSub'))}</p>
          ${steps.map(([i, txt], n) => `<div class="opt"><span class="step-n">${n + 1}</span><span class="grow">${esc(txt)}</span>${ic(i)}</div>`).join('')}
          <button class="btn btn-primary btn-block mt16" data-act="close">${esc(t('gotIt'))}</button>`);
      }
      break;
    case 'installClose':
      try { sessionStorage.setItem('bmc_install_x', '1'); } catch {}
      document.querySelector('.install-bar')?.remove();
      break;
    case 'notify':
      if (!state.notify.includes(el.dataset.id)) { state.notify.push(el.dataset.id); LS.set('notify', state.notify); }
      toast(t('notifySaved')); render(true); break;
    case 'confirm': {
      readDraftInputs();
      const dr = state.draft;
      const name = dr.name.trim();
      const phone = dr.phone.replace(/[\s-]/g, '').replace(/^\+?964/, '0');
      let ok = true;
      $('#f-name').classList.toggle('err', name.length < 3); if (name.length < 3) ok = false;
      const pOk = /^07[3-9]\d{8}$/.test(phone);
      $('#f-phone').classList.toggle('err', !pOk); if (!pOk) ok = false;
      if (!ok) { (name.length < 3 ? $('#i-name') : $('#i-phone')).focus(); return; }
      if (takenSlots(dr.doctorId, dr.date).includes(dr.time)) { dr.time = null; render(true); return; }
      const b = { ref: newRef(), doctorId: dr.doctorId, date: dr.date, time: dr.time, name, phone: phone.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3'), note: dr.note.trim(), who: dr.who, status: 'pending', created: Date.now() };
      state.bookings.push(b); saveBookings();
      if (dr.who === 'me') LS.set('lastName', name);
      LS.set('lastPhone', b.phone);
      state.draft = null;
      location.replace('#/done/' + encodeURIComponent(b.ref));
      break;
    }
    case 'ics': { const b = state.bookings.find(x => x.ref === el.dataset.ref); if (b) downloadIcs(b); break; }
    case 'cancel':
      openSheet(`<h3>${esc(t('cancelQ'))}</h3>
        <button class="btn btn-danger btn-block mt16" data-act="cancelYes" data-ref="${esc(el.dataset.ref)}">${esc(t('cancelYes'))}</button>
        <button class="btn btn-soft btn-block mt8" data-act="close">${esc(t('keep'))}</button>`);
      break;
    case 'cancelYes': {
      const b = state.bookings.find(x => x.ref === el.dataset.ref);
      if (b) { b.status = 'cancelled'; saveBookings(); }
      closeSheet(); toast(t('cancelled')); render(true); break;
    }
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'q') {
    state.query = e.target.value;
    $('#qres').innerHTML = searchResults(state.query);
  }
  if (e.target.closest('.field.err')) e.target.closest('.field.err').classList.remove('err');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

const lastHashStack = [];
window.addEventListener('hashchange', () => {
  lastHashStack.push(location.hash);
  closeSheet();
  render();
});
// other tabs (e.g. staff view open on another device tab) update live
window.addEventListener('storage', e => {
  if (e.key === 'bmc_bookings') { state.bookings = LS.get('bookings', []); render(true); }
});

window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
window.addEventListener('appinstalled', () => { deferredPrompt = null; toast(t('installed')); render(true); });

lastHashStack.push(location.hash);
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
})();
