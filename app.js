/* Bashur Medical City: patient app (vanilla JS PWA, no build step) */
(() => {
'use strict';

/* ======================================================================
   DATA
   ====================================================================== */
const HOSPITAL = {
  phones: ['0771 385 8585', '0781 385 8585', '0751 385 8585'],
  lat: 35.5763673, lng: 45.4228649,
  facebook: 'https://www.facebook.com/61584901823240',
  instagram: 'https://www.instagram.com/bashurmedicalcity/',
};
const MAPS_DIR = `https://www.google.com/maps/dir/?api=1&destination=${HOSPITAL.lat},${HOSPITAL.lng}`;
const MAPS_EMBED = `https://maps.google.com/maps?q=${HOSPITAL.lat},${HOSPITAL.lng}&z=16&output=embed`;

// days: 0=Sun ... 6=Sat. Clinic days/hours are sample values (not public yet).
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
      ckb: 'لە پشکنینی ژنانەوە تا بەدواداچوونی دووگیانی و منداڵبوون. یەکەم نەشتەرگەریی منداڵبوونی شاری پزیشکیی باشووری بە سەرکەوتوویی ئەنجامدا.',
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

// Real videos from the hospital's Instagram
const VIDEOS = [
  { id: 'DbOdop3N7v-', img: 'img/v-cath.jpg', title: { ckb: 'بەشی قەستەرەی دڵ', ar: 'قسم قسطرة القلب', en: 'Our cardiac cath lab' } },
  { id: 'DgkttBTAWvd', img: 'img/v-csection.jpg', title: { ckb: 'یەکەم منداڵبوون لە باشوور', ar: 'أول ولادة في باشور', en: 'First birth at Bashur' } },
  { id: 'Da3PEqQNs9Y', img: 'img/v-ortho.jpg', title: { ckb: 'سەنتەری ئێسک و شکاوی', ar: 'مركز العظام والكسور', en: 'Bone & Fracture Center' } },
  { id: 'Das89vDtePk', img: 'img/v-infection.jpg', title: { ckb: 'کۆنتڕۆڵی هەوکردن', ar: 'مكافحة العدوى', en: 'Infection control' } },
  { id: 'Dfz0iGRtTGW', img: 'img/v-route.jpg', title: { ckb: 'چۆن بگەیتە ئێرە', ar: 'كيف تصل إلينا', en: 'How to get here' } },
  { id: 'Df5IIt-tUQI', img: 'img/v-open.jpg', title: { ckb: 'ئێستا کراوەین', ar: 'نحن نستقبلكم الآن', en: 'We are open' } },
];

// Real announcements from the hospital's pages
const NEWS = [
  { id: 'n1', date: '2026-12-05', img: 'img/v-csection.jpg',
    text: { ckb: 'یەکەم نەشتەرگەریی منداڵبوون لە شاری پزیشکیی باشوور بە سەرکەوتوویی ئەنجامدرا، لەلایەن د. لەنجە محەمەد زاهید.', ar: 'أُجريت أول عملية ولادة قيصرية في مدينة باشور الطبية بنجاح، بواسطة د. لەنجە محمد زاهد.', en: 'The first cesarean delivery at Bashur Medical City was performed successfully by Dr. Lanja Mohammad Zahid.' } },
  { id: 'n2', date: '2026-12-02', img: 'img/dr-amir.jpg',
    text: { ckb: 'د. ئەمیر ئەللەکەرەم هەورامی (شەکرە و غوددە) بەم زووانە دەست بە پێشوازی دەکات.', ar: 'د. أمير اللەكرم هورامي (السكري والغدد) سيبدأ قريباً باستقبال المرضى.', en: 'Dr. Amir Allah Karam Hawrami (diabetes & endocrinology) will soon start seeing patients.' } },
  { id: 'n3', date: '2026-11-25', img: 'img/dr-lanja.jpg',
    text: { ckb: 'د. لەنجە محەمەد زاهید قەرەداغی (ژنان و منداڵبوون) ئێستا پێشوازی لە چارەخوازان دەکات.', ar: 'د. لەنجە محمد زاهد قەرەداغي (النسائية والتوليد) تستقبل المراجعات الآن.', en: 'Dr. Lanja Mohammad Zahid Qaradaghi (obstetrics & gynecology) is now seeing patients.' } },
  { id: 'n4', date: '2026-11-24', img: 'img/dr-jaafar.jpg',
    text: { ckb: 'د. جەعفەر سادق الدوری (دڵ و قەستەرە) ئێستا پێشوازی لە چارەخوازان دەکات.', ar: 'د. جعفر صادق الدوري (القلب والقسطرة) يستقبل المراجعين الآن.', en: 'Dr. Jaafar Sadiq Al-Douri (cardiology & catheterization) is now seeing patients.' } },
  { id: 'n5', date: '2026-11-21', img: 'img/dr-dana.jpg',
    text: { ckb: 'د. دانا عومەر کەریم (خوێن و شێرپەنجەی لیمفاوی) ئێستا پێشوازی لە چارەخوازان دەکات.', ar: 'د. دانا عمر كريم (أمراض الدم والأورام اللمفاوية) يستقبل المراجعين الآن.', en: 'Dr. Dana Omar Karim (hematology & lymphoma) is now seeing patients.' } },
  { id: 'n6', date: '2026-11-18', img: 'img/v-open.jpg',
    text: { ckb: 'شاری پزیشکیی باشوور ئێستا بەڕووی چارەخوازان کراوەیە.', ar: 'مدينة باشور الطبية تستقبل المراجعين الآن.', en: 'Bashur Medical City is now open to patients.' } },
];

const TIPS = [
  { id: 'heart', icon: 'heart', dept: 'cardio', min: 2, tone: 'danger',
    title: { ckb: 'نیشانەکانی جەڵتەی دڵ', ar: 'علامات النوبة القلبية', en: 'Warning signs of a heart attack' },
    lead: { ckb: 'زانینی ئەم نیشانانە دەتوانێت ژیانێک ڕزگار بکات.', ar: 'معرفة هذه العلامات قد تنقذ حياة.', en: 'Knowing these signs can save a life.' },
    points: {
      ckb: ['گوشار، تەنگی یان ئازار لە سنگ کە چەند خولەکێک بەردەوام دەبێت', 'ئازار کە بڵاو دەبێتەوە بۆ باسک، شەویلگە، مل یان پشت', 'هەناسەتەنگی، ئارەقەی سارد، دڵتێکهەڵاتن یان سەرسووڕان', 'ژنان و نەخۆشانی شەکرە لەوانەیە تەنها ماندوێتی یان هەناسەتەنگی هەست پێ بکەن'],
      ar: ['ضغط أو ضيق أو ألم في الصدر يستمر أكثر من بضع دقائق', 'ألم يمتد إلى الذراع أو الفك أو الرقبة أو الظهر', 'ضيق تنفس أو تعرق بارد أو غثيان أو دوخة', 'قد تشعر النساء ومرضى السكري بالتعب أو ضيق التنفس فقط'],
      en: ['Pressure, tightness or pain in the chest that lasts more than a few minutes', 'Pain spreading to the arm, jaw, neck or back', 'Shortness of breath, cold sweat, nausea or dizziness', 'Women and people with diabetes may feel only tiredness or breathlessness'] },
    action: { ckb: 'هەموو خولەکێک گرنگە: دەستبەجێ پەیوەندی بە هێڵی گەرمەوە بکە و خۆت ئۆتۆمبێل لێمەخوڕە.', ar: 'كل دقيقة مهمة: اتصل بالخط الساخن فوراً ولا تقُد السيارة بنفسك.', en: 'Every minute counts: call the hotline immediately and do not drive yourself.' } },
  { id: 'pregnancy', icon: 'baby', dept: 'women', min: 2,
    title: { ckb: 'پشکنینەکانی دووگیانی', ar: 'فحوصات الحمل', en: 'Pregnancy checkups: what to expect' },
    lead: { ckb: 'سەردانی ڕێکوپێک باشترین پاراستنە بۆ دایک و کۆرپەلە.', ar: 'الزيارات المنتظمة أفضل حماية للأم والجنين.', en: 'Regular visits are the best protection for mother and baby.' },
    points: {
      ckb: ['یەکەم سەردان هەر کە زانیت دووگیانیت', 'مانگانە سەردان تا هەفتەی ٢٨، دواتر هەر دوو هەفتە جارێک', 'لە هەفتەی ٣٦ەوە تا منداڵبوون هەفتانە', 'ترشی فۆلیک بخۆ و باسی هەر دەرمانێک بکە کە بەکاری دەهێنیت'],
      ar: ['الزيارة الأولى بمجرد معرفة الحمل', 'زيارة شهرية حتى الأسبوع 28، ثم كل أسبوعين', 'زيارة أسبوعية من الأسبوع 36 حتى الولادة', 'تناولي حمض الفوليك وأخبري طبيبتك بأي دواء تستخدمينه'],
      en: ['First visit as soon as you know you are pregnant', 'Monthly visits until week 28, then every two weeks', 'Weekly visits from week 36 until delivery', 'Take folic acid and tell your doctor about any medicine you use'] },
    action: { ckb: 'خوێنبەربوون، سەرئێشەی توند یان کەمبوونەوەی جووڵەی کۆرپەلە پێویستی بە سەردانی هەمان ڕۆژە.', ar: 'النزيف أو الصداع الشديد أو قلة حركة الجنين تستدعي زيارة في نفس اليوم.', en: 'Bleeding, a severe headache or less movement from the baby needs a same-day visit.' } },
  { id: 'diabetes', icon: 'activity', dept: 'internal', min: 2,
    title: { ckb: 'ژیانێکی باش لەگەڵ شەکرە', ar: 'العيش بصحة مع السكري', en: 'Living well with diabetes' },
    lead: { ckb: 'هەنگاوی بچووکی ڕۆژانە جیاوازییەکی گەورە دروست دەکەن.', ar: 'خطوات يومية صغيرة تصنع فرقاً كبيراً.', en: 'Small daily habits make a big difference.' },
    points: {
      ckb: ['ئاستی شەکری خوێنت بەپێی ئامۆژگاریی پزیشک بپشکنە و بینووسەوە', 'زۆربەی ڕۆژەکان لانیکەم ٣٠ خولەک پیاسە بکە', 'نیوەی قاپەکەت سەوزە بێت و خواردنەوەی شیرین کەم بکەرەوە', 'ڕۆژانە پێیەکانت بپشکنە بۆ برین یان زام'],
      ar: ['افحص سكر الدم حسب إرشادات طبيبك وسجّل النتائج', 'امشِ 30 دقيقة على الأقل في معظم الأيام', 'اجعل نصف طبقك خضاراً وقلّل المشروبات السكرية', 'افحص قدميك يومياً بحثاً عن جروح أو تقرحات'],
      en: ['Check your blood sugar as your doctor advised and write it down', 'Walk at least 30 minutes on most days', 'Fill half your plate with vegetables and cut sugary drinks', 'Check your feet every day for cuts or sores'] },
    action: { ckb: 'هەر ٣ بۆ ٦ مانگ جارێک پشکنینی HbA1c بکە.', ar: 'أجرِ فحص HbA1c كل 3 إلى 6 أشهر.', en: 'Have an HbA1c test every 3 to 6 months.' } },
  { id: 'surgery', icon: 'scissors', dept: 'surgery', min: 2,
    title: { ckb: 'خۆئامادەکردن بۆ نەشتەرگەری', ar: 'الاستعداد للعملية الجراحية', en: 'Getting ready for surgery' },
    lead: { ckb: 'ئامادەکاریی باش چاکبوونەوە خێراتر دەکات.', ar: 'الاستعداد الجيد يسرّع التعافي.', en: 'Good preparation means a faster recovery.' },
    points: {
      ckb: ['کاتی بەڕۆژووبوون کە پزیشک پێت دەڵێت پەیڕەو بکە، زۆرجار ٦ بۆ ٨ کاتژمێر', 'باسی هەموو دەرمانەکانت بۆ تیمەکە بکە، بەتایبەت دەرمانی خوێن شلکەرەوە', 'ناسنامە، ئەنجامی پشکنینەکان و لیستی هەستیارییەکانت لەگەڵ خۆت بهێنە', 'کەسێک ئامادە بکە بتباتەوە ماڵەوە و شەوی یەکەم لەگەڵت بمێنێتەوە'],
      ar: ['التزم بمدة الصيام التي يحددها طبيبك، عادة 6 إلى 8 ساعات', 'أخبر الفريق بكل أدويتك، خاصة مميعات الدم', 'أحضر هويتك ونتائج الفحوصات وقائمة الحساسية', 'رتّب لشخص يوصلك إلى البيت ويبقى معك الليلة الأولى'],
      en: ['Follow the fasting time your doctor gives you, usually 6 to 8 hours', 'Tell the team about every medicine, especially blood thinners', 'Bring your ID, test results and a list of your allergies', 'Arrange for someone to take you home and stay with you the first night'] },
    action: { ckb: 'ئەو هەستیارییانەی لەم ئەپەدا تۆمارت کردوون پێش سەردانەکەت دەگەنە تیمەکە.', ar: 'الحساسية التي تسجلها في هذا التطبيق تصل إلى الفريق قبل زيارتك.', en: 'The allergies you save in this app reach the team before your visit.' } },
  { id: 'anemia', icon: 'droplet', dept: 'blood', min: 1,
    title: { ckb: 'هەمیشە ماندوویت؟ لەوانەیە کەمخوێنی بێت', ar: 'متعب دائماً؟ قد يكون فقر الدم', en: 'Always tired? It could be anemia' },
    lead: { ckb: 'کەمخوێنی باوە و بە ئاسانی دەستنیشان دەکرێت.', ar: 'فقر الدم شائع ويسهل تشخيصه.', en: 'Anemia is common and easy to check for.' },
    points: {
      ckb: ['ماندوێتی، ڕەنگ زەردی و هەناسەتەنگی لە کاتی سەرکەوتنی پلیکانە', 'سەرسووڕان، سەرئێشە یان ساردیی دەست و پێ', 'لە ژنان، منداڵان و لە کاتی دووگیانیدا باوە', 'پشکنینێکی سادەی خوێن (CBC) دەتوانێت هۆکارەکەی بدۆزێتەوە'],
      ar: ['تعب وشحوب وضيق تنفس عند صعود الدرج', 'دوخة أو صداع أو برودة اليدين والقدمين', 'شائع عند النساء والأطفال وأثناء الحمل', 'فحص دم بسيط (CBC) يمكنه معرفة السبب'],
      en: ['Tiredness, pale skin and breathlessness on the stairs', 'Dizziness, headaches or cold hands and feet', 'Common in women, children and during pregnancy', 'A simple blood test (CBC) can find the cause'] },
    action: { ckb: 'بێ پشکنین دەست بە حەبی ئاسن مەکە، چونکە هۆکارەکە گرنگە.', ar: 'لا تبدأ بحبوب الحديد دون فحص، فالسبب مهم.', en: "Don't start iron pills without a test, because the cause matters." } },
  { id: 'back', icon: 'bone', dept: 'ortho', min: 1,
    title: { ckb: 'پشت و جومگەکانت بپارێزە', ar: 'احمِ ظهرك ومفاصلك', en: 'Protect your back and joints' },
    lead: { ckb: 'چەند عادەتێکی سادە ئازار دوور دەخەنەوە.', ar: 'عادات بسيطة تبعد الألم.', en: 'A few simple habits keep pain away.' },
    points: {
      ckb: ['لە کاتی هەڵگرتنی شت ئەژنۆکانت بچەمێنەوە نەک پشتت', 'ئەگەر لەسەر مێز کار دەکەیت هەر ٣٠ بۆ ٤٥ خولەک هەستە و خۆت ڕاکێشە', 'کێشێکی تەندروست بپارێزە، چونکە هەر کیلۆیەک بۆ ئەژنۆکانت گرنگە', 'بە وەرزشی سووکی ڕۆژانە ماسوولکەکانی ناوقەد و قاچت بەهێز بکە'],
      ar: ['اثنِ ركبتيك لا ظهرك عند رفع الأشياء', 'قف وتمدد كل 30 إلى 45 دقيقة إذا كنت تعمل على مكتب', 'حافظ على وزن صحي، فكل كيلو مهم لركبتيك', 'قوِّ عضلات البطن والساقين بتمارين خفيفة يومية'],
      en: ['Bend your knees, not your back, when you lift', 'At a desk, stand up and stretch every 30 to 45 minutes', 'Keep a healthy weight, because every kilo matters for your knees', 'Strengthen your core and legs with gentle daily exercise'] },
    action: { ckb: 'ئازارێک کە شەو لە خەو هەڵتدەستێنێت یان سڕبوونی قاچ پێویستی بە پشکنینە.', ar: 'الألم الذي يوقظك ليلاً أو خدر الساقين يحتاج إلى فحص.', en: 'Pain that wakes you at night, or numbness in your legs, needs a check.' } },
];

/* ======================================================================
   STRINGS
   ====================================================================== */
const T = {
  ckb: {
    appName: 'شاری پزیشکیی باشوور', tagline: 'ئاستێکی جیهانی لە سلێمانی',
    welcome: 'بەخێربێیت', hello: 'سڵاو', heroTitle: 'تەندروستیت، بە یەک دەست',
    heroSub: 'لە چەند چرکەیەکدا کات لای پزیشکە پسپۆڕەکانمان بگرە، بێ پەیوەندی و بێ چاوەڕوانی.',
    bookNow: 'کات گرتن', callUs: 'پەیوەندی', search: 'گەڕان بۆ پزیشک یان بەش...',
    qaBook: 'کات گرتن', qaResults: 'ئەنجامەکان', qaDirections: 'ڕێنیشاندەر', qaEmergency: 'فریاکەوتن',
    ourDoctors: 'پزیشکەکانمان', seeAll: 'هەمووی', available: 'ئێستا بەردەستە', soon: 'بەم زووانە',
    departments: 'بەشەکان', cathTitle: 'گەورەترین بەشی قەستەرەی دڵ لە شارەکە',
    cathSub: 'یەکەم سیستەمی Biplane Angiography لە سلێمانی', theatres: 'هۆڵی نەشتەرگەری',
    hotlineShort: 'هێڵی گەرم', deptsCount: 'بەشی پسپۆڕ', visitUs: 'سەردانمان بکە',
    address: 'سلێمانی، سەروو گردی زەرگەتە، بەرامبەر شوقەکانی کارێزەوشک',
    tHome: 'سەرەکی', tDoctors: 'پزیشکەکان', tAppts: 'کاتەکانم', tHealth: 'تەندروستی', tAccount: 'هەژمار',
    all: 'هەموو', noResults: 'هیچ ئەنجامێک نەدۆزرایەوە', about: 'دەربارە',
    clinicDays: 'ڕۆژانی کار', hours: 'کاتژمێر', dept: 'بەش', book: 'کات گرتن',
    notifyMe: 'ئاگادارم بکەرەوە', notifySaved: 'کاتێک کات گرتن دەستی پێکرد ئاگادارت دەکەینەوە',
    soonNote: 'ئەم پزیشکە بەم زووانە لە شاری پزیشکیی باشوور دەست بە پێشوازی دەکات.',
    chooseDay: 'ڕۆژێک هەڵبژێرە', chooseTime: 'کاتێک هەڵبژێرە', noSlots: 'ئەم ڕۆژە پزیشک لێرە نییە',
    whoFor: 'کات بۆ کێیە؟', note: 'تێبینی بۆ پزیشک (ئارەزوومەندانە)',
    notePh: 'بۆ نموونە: یەکەم سەردانە، ئازاری سنگ...', confirmBook: 'دڵنیاکردنەوەی کات',
    pickFirst: 'سەرەتا ڕۆژ و کات هەڵبژێرە', booked: 'کاتەکەت گیرا!',
    bookedSub: 'نەخۆشخانە بەم زووانە کاتەکەت پشتڕاست دەکاتەوە و ئاگادارت دەکەینەوە.',
    ref: 'ژمارەی کات', doctor: 'پزیشک', date: 'بەروار', time: 'کات', name: 'ناو', patientL: 'نەخۆش',
    addCal: 'زیادکردن بۆ ڕۆژژمێر', myAppts: 'کاتەکانم', upcoming: 'داهاتوو', past: 'ڕابردوو',
    noAppts: 'هێشتا هیچ کاتێکت نییە', noApptsSub: 'لە چەند چرکەیەکدا کات لای پزیشکێکی پسپۆڕ بگرە.',
    cancel: 'هەڵوەشاندنەوە', cancelQ: 'ئەم کاتە هەڵدەوەشێنیتەوە؟', cancelYes: 'بەڵێ، هەڵیوەشێنەوە',
    keep: 'نەخێر، با بمێنێت', close: 'داخستن', cancelled: 'کاتەکە هەڵوەشێنرایەوە', directions: 'ڕێنیشاندەر', call: 'پەیوەندی',
    st_pending: 'چاوەڕێی پشتڕاستکردنەوە', st_confirmed: 'پشتڕاستکرایەوە', st_arrived: 'سەردانکرا', st_cancelled: 'هەڵوەشاوە',
    facilities: 'خزمەتگوزارییەکان', contact: 'پەیوەندی', hotline: 'هێڵی گەرمی ٢٤ کاتژمێر',
    follow: 'سۆشیاڵ میدیا', staffView: 'شاشەی پێشوازی (ستاف)',
    staffNote: 'ئەمە ئەو شاشەیەیە کە بەشی پێشوازی دەیبینێت: هەموو کاتێکی نوێ ڕاستەوخۆ لێرە دەردەکەوێت.',
    confirm: 'پشتڕاستکردنەوە', checkin: 'گەیشت', noStaff: 'هێشتا هیچ کاتێک نییە. سەرەتا لە ئەپەکەدا کاتێک بگرە.',
    language: 'زمان', themeDark: 'ڕووکاری تاریک', themeLight: 'ڕووکاری ڕووناک', theme: 'ڕووکار',
    deptDoctors: 'پزیشکانی ئەم بەشە', noDeptDoctors: 'لیستی پزیشکانی ئەم بەشە بەم زووانە زیاد دەکرێت. بۆ زانیاری پەیوەندی بکە.',
    callHospital: 'پەیوەندی بە نەخۆشخانە', emergencyQ: 'پەیوەندی بە هێڵی گەرمی نەخۆشخانە', emergencySub: 'بۆ حاڵەتی کتوپڕ، ٢٤ کاتژمێر لە خزمەتداین.',
    mins: '30 خولەک', clinicLine: 'ژمارەی کلینیک', today: 'ئەمڕۆ', tomorrow: 'سبەی',
    reqs: 'داواکاری', pendingCount: 'چاوەڕێ', staffNotified: 'نەخۆش ئاگادار کرایەوە',
    footer: 'شاری پزیشکیی باشوور · ئاستێکی جیهانی لە سلێمانی',
    installTitle: 'ئەپی باشوور دابمەزرێنە', installSub: 'ڕاستەوخۆ لەسەر شاشەی مۆبایلەکەت، وەک ئەپێکی ڕاستەقینە', install: 'دامەزراندن', installed: 'ئەپەکە دامەزرا', installHow: 'چۆن دایدەمەزرێنیت', gotIt: 'باشە',
    iosStep1: 'لە Safari دوگمەی هاوبەشکردن (Share) دابگرە', iosStep2: '«Add to Home Screen» هەڵبژێرە', andStep1: 'لە Chrome دوگمەی ⋮ لە سەرەوە دابگرە', andStep2: '«Install app» یان «Add to Home screen» هەڵبژێرە',
    loginTitle: 'بچۆ ژوورەوە', loginSub: 'ژمارەی مۆبایلەکەت بنووسە، کۆدێکی ٤ ژمارەییت بۆ دەنێرین.',
    phone: 'ژمارەی مۆبایل', sendCode: 'ناردنی کۆد', codeTitle: 'کۆدەکە بنووسە', codeSent: 'کۆدمان نارد بۆ',
    smsMsg: 'کۆدی چوونەژوورەوەت: ', wrongCode: 'کۆدەکە هەڵەیە، دووبارە هەوڵ بدەرەوە', resend: 'دووبارە ناردنەوە', changeNum: 'گۆڕینی ژمارە',
    errPhone: 'ژمارەیەکی دروست بنووسە (7xx xxx xxxx)', aboutYou: 'کەمێک دەربارەی خۆت',
    aboutYouSub: 'تەنها یەکجار، بۆ ئەوەی پزیشکەکەت پێش سەردانەکەت بتناسێت.',
    fullName: 'ناوی تەواو', errName: 'تکایە ناوی تەواو بنووسە', gender: 'ڕەگەز', male: 'نێر', female: 'مێ',
    birthYear: 'ساڵی لەدایکبوون', errBirth: 'ساڵێکی دروست بنووسە', continue: 'بەردەوامبوون', loginNeeded: 'بۆ کات گرتن سەرەتا بچۆ ژوورەوە',
    guest: 'میوان', guestSub: 'بچۆ ژوورەوە بۆ کات گرتن و پاراستنی زانیارییەکانت',
    medicalInfo: 'زانیاریی پزیشکی', bloodType: 'جۆری خوێن', allergies: 'هەستیاری', conditions: 'نەخۆشیی درێژخایەن',
    allergiesPh: 'بۆ نموونە: پەنسلین، گوێز...', conditionsPh: 'بۆ نموونە: پەستانی خوێن، شەکرە...',
    none: 'نییە', notSet: 'دیاری نەکراوە', medShared: 'تەنها پزیشکەکەت و بەشی پێشوازی دەیبینن، پێش سەردانەکەت.',
    family: 'ئەندامانی خێزان', familySub: 'کات بۆ دایک، باوک یان منداڵەکانت بگرە', addMember: 'زیادکردنی ئەندام',
    relation: 'پەیوەندی', rel_child: 'منداڵ', rel_parent: 'دایک/باوک', rel_spouse: 'هاوسەر', rel_other: 'ئەوانی تر',
    save: 'پاشەکەوت', saved: 'پاشەکەوت کرا', remove: 'سڕینەوە', me: 'خۆم', yrs: 'ساڵ', edit: 'دەستکاری',
    myResults: 'ئەنجامی پشکنینەکانم', resultsEmpty: 'هێشتا هیچ ئەنجامێک نییە',
    resultsSub: 'کاتێک ئەنجامی تاقیگە یان تیشکی تۆ ئامادە بوو، ڕاستەوخۆ لێرە دەردەکەوێت و ئاگادارت دەکەینەوە.',
    settings: 'ڕێکخستنەکان', notifications: 'ئاگادارکردنەوەکان', notifOn: 'بیرخەرەوەی کات و ئەنجامەکان',
    notifBlocked: 'لە ڕێکخستنی وێبگەڕەکەدا ڕێگە نەدراوە', aboutHospital: 'دەربارەی نەخۆشخانە',
    logout: 'چوونەدەرەوە', logoutQ: 'لەم ئامێرە دەچیتە دەرەوە؟',
    notesTitle: 'ئاگادارکردنەوەکان', noNotes: 'هیچ ئاگادارکردنەوەیەک نییە', markRead: 'هەمووی خوێندرایەوە',
    nWelcomeT: 'بەخێربێیت بۆ باشوور', nWelcomeB: 'لێرە کات دەگریت، ئەنجامەکانت دەبینیت و بیرخەرەوە وەردەگریت.',
    nBookedT: 'داواکارییەکەت گەیشت', nConfirmedT: 'کاتەکەت پشتڕاستکرایەوە ✓', nCancelledT: 'کاتەکەت هەڵوەشێنرایەوە',
    nReminderT: 'بیرخەرەوە: کاتی سەردانت نزیکە', nRateT: 'سەردانەکەت چۆن بوو؟', nRateB: 'بە یەک دەست هەڵیبسەنگێنە.', nNewsT: 'هەواڵی نەخۆشخانە',
    allowNotifQ: 'دەتەوێت پێش کاتەکەت بیرت بخەینەوە؟', allowNotifSub: 'کاتێک نەخۆشخانە کاتەکەت پشتڕاست دەکاتەوە، یەکسەر ئاگادار دەبیت.',
    allow: 'بەڵێ، ئاگادارم بکەرەوە', notNow: 'ئێستا نا',
    healthTitle: 'تەندروستیت', videos: 'ڤیدیۆکان', tips: 'ئامۆژگاریی تەندروستی', news: 'هەواڵەکان',
    readMin: 'خولەک', whatToDo: 'چی بکەیت', tipNote: 'ئەم زانیارییە گشتییە و جێگەی ڕاوێژی پزیشک ناگرێتەوە.',
    bookDept: 'کات گرتن لەم بەشە', watch: 'سەیرکردن',
    nextVisit: 'سەردانی داهاتووت', nextAvail: 'یەکەم کاتی بەتاڵ', rate: 'هەڵسەنگاندن', yourRating: 'هەڵسەنگاندنەکەت',
    rateComment: 'تێبینی (ئارەزوومەندانە)', thanksRate: 'سوپاس بۆ هەڵسەنگاندنەکەت', send: 'ناردن',
    chooseLang: 'زمانێک هەڵبژێرە', start: 'دەست پێبکە', bloodUnknown: 'نازانم', allergyAlert: 'هەستیاری',
  },
  ar: {
    appName: 'مدينة باشور الطبية', tagline: 'مستوى عالمي في السليمانية',
    welcome: 'أهلاً وسهلاً', hello: 'مرحباً', heroTitle: 'صحتك، بلمسة واحدة',
    heroSub: 'احجز موعدك مع أطبائنا المختصين خلال ثوانٍ، بدون اتصال وبدون انتظار.',
    bookNow: 'احجز موعد', callUs: 'اتصل بنا', search: 'ابحث عن طبيب أو قسم...',
    qaBook: 'احجز', qaResults: 'النتائج', qaDirections: 'الاتجاهات', qaEmergency: 'الطوارئ',
    ourDoctors: 'أطباؤنا', seeAll: 'عرض الكل', available: 'يستقبل الآن', soon: 'قريباً',
    departments: 'الأقسام', cathTitle: 'أكبر قسم لقسطرة القلب في المدينة',
    cathSub: 'أول نظام Biplane Angiography في السليمانية', theatres: 'صالة عمليات',
    hotlineShort: 'خط ساخن', deptsCount: 'قسم تخصصي', visitUs: 'زورونا',
    address: 'السليمانية، أعلى تل زرگتة، مقابل شقق كاريزوشك',
    tHome: 'الرئيسية', tDoctors: 'الأطباء', tAppts: 'مواعيدي', tHealth: 'الصحة', tAccount: 'حسابي',
    all: 'الكل', noResults: 'لا توجد نتائج', about: 'نبذة',
    clinicDays: 'أيام الدوام', hours: 'الساعات', dept: 'القسم', book: 'احجز',
    notifyMe: 'أعلمني عند التوفر', notifySaved: 'سنُعلمك عند فتح الحجز',
    soonNote: 'سيبدأ الطبيب قريباً باستقبال المرضى في مدينة باشور الطبية.',
    chooseDay: 'اختر اليوم', chooseTime: 'اختر الوقت', noSlots: 'الطبيب غير متواجد في هذا اليوم',
    whoFor: 'الموعد لمن؟', note: 'ملاحظة للطبيب (اختياري)',
    notePh: 'مثال: أول زيارة، ألم في الصدر...', confirmBook: 'تأكيد الحجز',
    pickFirst: 'اختر اليوم والوقت أولاً', booked: 'تم حجز موعدك!',
    bookedSub: 'سيؤكد المستشفى موعدك قريباً وسنرسل لك إشعاراً.',
    ref: 'رقم الحجز', doctor: 'الطبيب', date: 'التاريخ', time: 'الوقت', name: 'الاسم', patientL: 'المريض',
    addCal: 'أضف إلى التقويم', myAppts: 'مواعيدي', upcoming: 'القادمة', past: 'السابقة',
    noAppts: 'لا توجد مواعيد بعد', noApptsSub: 'احجز موعدك مع طبيب مختص خلال ثوانٍ.',
    cancel: 'إلغاء', cancelQ: 'هل تريد إلغاء هذا الموعد؟', cancelYes: 'نعم، إلغاء',
    keep: 'لا، أبقِه', close: 'إغلاق', cancelled: 'تم إلغاء الموعد', directions: 'الاتجاهات', call: 'اتصال',
    st_pending: 'بانتظار التأكيد', st_confirmed: 'مؤكد', st_arrived: 'تمت الزيارة', st_cancelled: 'ملغى',
    facilities: 'المرافق', contact: 'تواصل معنا', hotline: 'الخط الساخن 24 ساعة',
    follow: 'تابعنا', staffView: 'شاشة الاستقبال (الموظفين)',
    staffNote: 'هذه الشاشة التي يراها قسم الاستقبال: يظهر كل حجز جديد هنا مباشرة.',
    confirm: 'تأكيد', checkin: 'تسجيل حضور', noStaff: 'لا توجد حجوزات بعد. احجز موعداً من التطبيق أولاً.',
    language: 'اللغة', themeDark: 'الوضع الداكن', themeLight: 'الوضع الفاتح', theme: 'المظهر',
    deptDoctors: 'أطباء القسم', noDeptDoctors: 'ستتم إضافة أطباء هذا القسم قريباً. للاستفسار اتصل بنا.',
    callHospital: 'اتصل بالمستشفى', emergencyQ: 'الاتصال بالخط الساخن للمستشفى', emergencySub: 'للحالات الطارئة، نحن في الخدمة على مدار 24 ساعة.',
    mins: '30 دقيقة', clinicLine: 'رقم العيادة', today: 'اليوم', tomorrow: 'غداً',
    reqs: 'طلب', pendingCount: 'بالانتظار', staffNotified: 'تم إشعار المريض',
    footer: 'مدينة باشور الطبية · مستوى عالمي في السليمانية',
    installTitle: 'ثبّت تطبيق باشور', installSub: 'على شاشة هاتفك مباشرة، مثل أي تطبيق', install: 'تثبيت', installed: 'تم تثبيت التطبيق', installHow: 'طريقة التثبيت', gotIt: 'حسناً',
    iosStep1: 'اضغط زر المشاركة (Share) في Safari', iosStep2: 'اختر «Add to Home Screen»', andStep1: 'في Chrome اضغط ⋮ في الأعلى', andStep2: 'اختر «Install app» أو «Add to Home screen»',
    loginTitle: 'تسجيل الدخول', loginSub: 'أدخل رقم هاتفك وسنرسل لك رمزاً من 4 أرقام.',
    phone: 'رقم الهاتف', sendCode: 'إرسال الرمز', codeTitle: 'أدخل الرمز', codeSent: 'أرسلنا الرمز إلى',
    smsMsg: 'رمز الدخول: ', wrongCode: 'الرمز غير صحيح، حاول مجدداً', resend: 'إعادة الإرسال', changeNum: 'تغيير الرقم',
    errPhone: 'أدخل رقماً صحيحاً (7xx xxx xxxx)', aboutYou: 'عرّفنا بنفسك',
    aboutYouSub: 'مرة واحدة فقط، ليعرفك طبيبك قبل زيارتك.',
    fullName: 'الاسم الكامل', errName: 'يرجى كتابة الاسم الكامل', gender: 'الجنس', male: 'ذكر', female: 'أنثى',
    birthYear: 'سنة الميلاد', errBirth: 'أدخل سنة صحيحة', continue: 'متابعة', loginNeeded: 'سجّل الدخول أولاً لحجز موعد',
    guest: 'زائر', guestSub: 'سجّل الدخول للحجز وحفظ معلوماتك',
    medicalInfo: 'المعلومات الطبية', bloodType: 'فصيلة الدم', allergies: 'الحساسية', conditions: 'الأمراض المزمنة',
    allergiesPh: 'مثال: البنسلين، المكسرات...', conditionsPh: 'مثال: الضغط، السكري...',
    none: 'لا يوجد', notSet: 'غير محدد', medShared: 'يراها طبيبك وقسم الاستقبال فقط، قبل زيارتك.',
    family: 'أفراد العائلة', familySub: 'احجز لوالديك أو أطفالك', addMember: 'إضافة فرد',
    relation: 'صلة القرابة', rel_child: 'طفل', rel_parent: 'أحد الوالدين', rel_spouse: 'الزوج/الزوجة', rel_other: 'آخر',
    save: 'حفظ', saved: 'تم الحفظ', remove: 'حذف', me: 'أنا', yrs: 'سنة', edit: 'تعديل',
    myResults: 'نتائج فحوصاتي', resultsEmpty: 'لا توجد نتائج بعد',
    resultsSub: 'عندما تجهز نتائج المختبر أو الأشعة ستظهر هنا مباشرة وسنرسل لك إشعاراً.',
    settings: 'الإعدادات', notifications: 'الإشعارات', notifOn: 'تذكير بالمواعيد والنتائج',
    notifBlocked: 'محظورة من إعدادات المتصفح', aboutHospital: 'عن المستشفى',
    logout: 'تسجيل الخروج', logoutQ: 'تسجيل الخروج من هذا الجهاز؟',
    notesTitle: 'الإشعارات', noNotes: 'لا توجد إشعارات', markRead: 'تحديد الكل كمقروء',
    nWelcomeT: 'أهلاً بك في باشور', nWelcomeB: 'هنا تحجز مواعيدك وترى نتائجك وتصلك التذكيرات.',
    nBookedT: 'تم استلام طلبك', nConfirmedT: 'تم تأكيد موعدك ✓', nCancelledT: 'تم إلغاء موعدك',
    nReminderT: 'تذكير: موعدك قريب', nRateT: 'كيف كانت زيارتك؟', nRateB: 'قيّمها بلمسة واحدة.', nNewsT: 'أخبار المستشفى',
    allowNotifQ: 'هل تريد تذكيراً قبل موعدك؟', allowNotifSub: 'سنعلمك فوراً عندما يؤكد المستشفى موعدك.',
    allow: 'نعم، أعلمني', notNow: 'ليس الآن',
    healthTitle: 'صحتك', videos: 'فيديوهات', tips: 'نصائح صحية', news: 'الأخبار',
    readMin: 'دقيقة', whatToDo: 'ماذا تفعل', tipNote: 'هذه معلومات عامة ولا تغني عن استشارة الطبيب.',
    bookDept: 'احجز في هذا القسم', watch: 'مشاهدة',
    nextVisit: 'زيارتك القادمة', nextAvail: 'أقرب موعد', rate: 'تقييم', yourRating: 'تقييمك',
    rateComment: 'ملاحظة (اختياري)', thanksRate: 'شكراً لتقييمك', send: 'إرسال',
    chooseLang: 'اختر اللغة', start: 'ابدأ', bloodUnknown: 'لا أعرف', allergyAlert: 'حساسية',
  },
  en: {
    appName: 'Bashur Medical City', tagline: 'World-class care in Sulaymaniyah',
    welcome: 'Welcome', hello: 'Hi', heroTitle: 'Your care, one tap away',
    heroSub: 'Book with our specialists in seconds. No phone calls, no waiting.',
    bookNow: 'Book a visit', callUs: 'Call us', search: 'Search doctors or departments...',
    qaBook: 'Book', qaResults: 'Results', qaDirections: 'Directions', qaEmergency: 'Emergency',
    ourDoctors: 'Our doctors', seeAll: 'See all', available: 'Seeing patients', soon: 'Coming soon',
    departments: 'Departments', cathTitle: 'The largest cardiac cath lab in the city',
    cathSub: 'First biplane angiography system in Sulaymaniyah', theatres: 'Operating theatres',
    hotlineShort: 'Hotline', deptsCount: 'Specialties', visitUs: 'Visit us',
    address: 'Above Zargata Hill, opposite Karizawshk Apartments, Sulaymaniyah',
    tHome: 'Home', tDoctors: 'Doctors', tAppts: 'Visits', tHealth: 'Health', tAccount: 'Account',
    all: 'All', noResults: 'No results', about: 'About',
    clinicDays: 'Clinic days', hours: 'Hours', dept: 'Department', book: 'Book',
    notifyMe: 'Notify me', notifySaved: "We'll let you know when booking opens",
    soonNote: 'This doctor will soon start seeing patients at Bashur Medical City.',
    chooseDay: 'Choose a day', chooseTime: 'Choose a time', noSlots: 'The doctor is not in on this day',
    whoFor: 'Who is the visit for?', note: 'Note for the doctor (optional)',
    notePh: 'e.g. first visit, chest pain...', confirmBook: 'Confirm booking',
    pickFirst: 'Pick a day and time first', booked: "You're booked!",
    bookedSub: "The hospital will confirm shortly, and we'll send you a notification.",
    ref: 'Booking no.', doctor: 'Doctor', date: 'Date', time: 'Time', name: 'Name', patientL: 'Patient',
    addCal: 'Add to calendar', myAppts: 'My visits', upcoming: 'Upcoming', past: 'Past',
    noAppts: 'No visits yet', noApptsSub: 'Book a visit with a specialist in seconds.',
    cancel: 'Cancel', cancelQ: 'Cancel this visit?', cancelYes: 'Yes, cancel it',
    keep: 'Keep it', close: 'Close', cancelled: 'Visit cancelled', directions: 'Directions', call: 'Call',
    st_pending: 'Awaiting confirmation', st_confirmed: 'Confirmed', st_arrived: 'Visited', st_cancelled: 'Cancelled',
    facilities: 'Facilities', contact: 'Contact', hotline: '24/7 hotline',
    follow: 'Follow us', staffView: 'Reception view (staff)',
    staffNote: 'This is what reception sees: every new booking shows up here instantly.',
    confirm: 'Confirm', checkin: 'Check in', noStaff: 'No bookings yet. Book one in the app first.',
    language: 'Language', themeDark: 'Dark mode', themeLight: 'Light mode', theme: 'Appearance',
    deptDoctors: 'Doctors in this department', noDeptDoctors: 'Doctors for this department will be listed soon. Call us for details.',
    callHospital: 'Call the hospital', emergencyQ: 'Call the hospital hotline', emergencySub: 'For urgent cases, we are here 24 hours a day.',
    mins: '30 min', clinicLine: 'Clinic line', today: 'Today', tomorrow: 'Tomorrow',
    reqs: 'requests', pendingCount: 'pending', staffNotified: 'Patient notified',
    footer: 'Bashur Medical City · World-class care in Sulaymaniyah',
    installTitle: 'Install the Bashur app', installSub: 'Right on your home screen, like a real app', install: 'Install', installed: 'App installed', installHow: 'How to install', gotIt: 'Got it',
    iosStep1: 'Tap the Share button in Safari', iosStep2: 'Choose “Add to Home Screen”', andStep1: 'In Chrome, tap ⋮ at the top', andStep2: 'Choose “Install app” or “Add to Home screen”',
    loginTitle: 'Sign in', loginSub: "Enter your phone number and we'll text you a 4-digit code.",
    phone: 'Phone number', sendCode: 'Send code', codeTitle: 'Enter the code', codeSent: 'We sent a code to',
    smsMsg: 'Your sign-in code is ', wrongCode: 'Wrong code, please try again', resend: 'Resend code', changeNum: 'Change number',
    errPhone: 'Enter a valid number (7xx xxx xxxx)', aboutYou: 'Tell us about you',
    aboutYouSub: 'Just once, so your doctor knows you before your visit.',
    fullName: 'Full name', errName: 'Please enter your full name', gender: 'Gender', male: 'Male', female: 'Female',
    birthYear: 'Birth year', errBirth: 'Enter a valid year', continue: 'Continue', loginNeeded: 'Sign in first to book',
    guest: 'Guest', guestSub: 'Sign in to book and keep your records',
    medicalInfo: 'Medical info', bloodType: 'Blood type', allergies: 'Allergies', conditions: 'Chronic conditions',
    allergiesPh: 'e.g. penicillin, nuts...', conditionsPh: 'e.g. blood pressure, diabetes...',
    none: 'None', notSet: 'Not set', medShared: 'Only your doctor and reception see this, before your visit.',
    family: 'Family members', familySub: 'Book for your parents or children', addMember: 'Add member',
    relation: 'Relation', rel_child: 'Child', rel_parent: 'Parent', rel_spouse: 'Spouse', rel_other: 'Other',
    save: 'Save', saved: 'Saved', remove: 'Remove', me: 'Me', yrs: 'yrs', edit: 'Edit',
    myResults: 'My test results', resultsEmpty: 'No results yet',
    resultsSub: "When your lab or imaging results are ready, they'll appear here and we'll notify you.",
    settings: 'Settings', notifications: 'Notifications', notifOn: 'Visit reminders and results',
    notifBlocked: 'Blocked in your browser settings', aboutHospital: 'About the hospital',
    logout: 'Sign out', logoutQ: 'Sign out of this device?',
    notesTitle: 'Notifications', noNotes: 'No notifications', markRead: 'Mark all read',
    nWelcomeT: 'Welcome to Bashur', nWelcomeB: 'Book visits, see your results and get reminders, all in one place.',
    nBookedT: 'Booking received', nConfirmedT: 'Your visit is confirmed ✓', nCancelledT: 'Your visit was cancelled',
    nReminderT: 'Reminder: your visit is coming up', nRateT: 'How was your visit?', nRateB: 'Rate it in one tap.', nNewsT: 'Hospital news',
    allowNotifQ: 'Get a reminder before your visit?', allowNotifSub: "We'll also tell you the moment the hospital confirms it.",
    allow: 'Yes, remind me', notNow: 'Not now',
    healthTitle: 'Your health', videos: 'Videos', tips: 'Health tips', news: 'News',
    readMin: 'min read', whatToDo: 'What to do', tipNote: "General information, not a replacement for your doctor's advice.",
    bookDept: 'Book in this department', watch: 'Watch',
    nextVisit: 'Your next visit', nextAvail: 'Next available', rate: 'Rate visit', yourRating: 'Your rating',
    rateComment: 'Comment (optional)', thanksRate: 'Thanks for your feedback', send: 'Send',
    chooseLang: 'Choose your language', start: 'Get started', bloodUnknown: "Don't know", allergyAlert: 'Allergy',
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
const BLOOD = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

/* ======================================================================
   ICONS
   ====================================================================== */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  steth: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M4 3h4M12 3h4"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>',
  cal: '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  calPlus: '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M12 13v5M9.5 15.5h5"/>',
  building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h2a2 2 0 0 1 2 2v10M2 21h20M9 7h2M9 11h2M9 15h2"/><path d="M8.5 21v-3h3v3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart: '<path d="M19.5 12.6 12 20l-7.5-7.4A4.9 4.9 0 0 1 12 6a4.9 4.9 0 0 1 7.5 6.6Z"/><path d="M4 12h4l2-3 3 6 2-3h5"/>',
  baby: '<circle cx="12" cy="7" r="4"/><path d="M10.5 8.5c.8.6 2.2.6 3 0"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/>',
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
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  water: '<path d="M7 16.3c2.2 0 4-1.8 4-4 0-1.1-.6-2.2-1.7-3.1S7.3 7 7 5.5c-.3 1.5-1.2 2.9-2.3 3.8S3 11.1 3 12.3c0 2.2 1.8 4 4 4Z"/><path d="M12.6 6.6A11 11 0 0 0 14 3c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 0 1-11.9 4.9"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-4.5M12 8h0"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  share: '<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1"/>',
  dots: '<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  play: '<path d="M7 4.5v15l12.5-7.5Z" fill="currentColor"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9Z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h0"/>',
  msg: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.4A8.5 8.5 0 1 1 21 12Z"/>',
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
const MOUNT = `<svg class="mount" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M0 120 70 30l30 38 25-28 75 80Z"/></svg>`;

/* ======================================================================
   STATE
   ====================================================================== */
const LS = {
  get(k, d) { try { const v = localStorage.getItem('bmc_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('bmc_' + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem('bmc_' + k); } catch {} },
};
const state = {
  lang: LS.get('lang', 'ckb'),
  theme: LS.get('theme', 'dark'),
  bookings: LS.get('bookings', []),
  notify: LS.get('notify', []),
  user: LS.get('user', null),
  notes: LS.get('notes', null),
  doctorFilter: 'all',
  query: '',
  draft: null,
  login: null,
  staffFilter: 'all',
};
if (!state.notes) {
  state.notes = [
    { id: 'w1', kind: 'welcome', time: Date.now() - 60e3, read: false },
    { id: 'nn1', kind: 'news', news: 'n1', time: new Date(2026, 11, 5, 19, 33).getTime(), read: false },
  ];
  LS.set('notes', state.notes);
}

let deferredPrompt = null;
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installDismissed = () => { try { return sessionStorage.getItem('bmc_install_x') === '1'; } catch { return false; } };

const t = k => (T[state.lang] && T[state.lang][k]) || T.en[k] || k;
const L = o => (o && (o[state.lang] || o.en)) || '';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const saveBookings = () => LS.set('bookings', state.bookings);
const saveUser = () => LS.set('user', state.user);
const saveNotes = () => LS.set('notes', state.notes);
const doctorById = id => DOCTORS.find(d => d.id === id);
const deptById = id => DEPTS.find(d => d.id === id);
const tipById = id => TIPS.find(d => d.id === id);
const newsById = id => NEWS.find(d => d.id === id);
const telHref = p => 'tel:' + p.replace(/\s/g, '');
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const loggedIn = () => !!(state.user && state.user.phone && state.user.name);
const firstName = () => (state.user?.name || '').trim().split(/\s+/)[0] || '';
const initials = n => (n || '').trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase();
const fmtPhone = p => p.replace(/^0?(7\d{2})(\d{3})(\d{4})$/, '0$1 $2 $3');
const ageOf = y => y ? new Date().getFullYear() - Number(y) : '';

function fmtDate(s, withDay = true) {
  const d = parseYmd(s);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const diff = Math.round((d - today) / 864e5);
  const main = `${d.getDate()} ${MONTHS[state.lang][d.getMonth()]}`;
  if (!withDay) return main;
  const dn = diff === 0 ? t('today') : diff === 1 ? t('tomorrow') : DAY_NAMES[state.lang][d.getDay()];
  return `${dn}${state.lang === 'en' ? ', ' : '، '}${main}`;
}
function fmtWhen(ms) {
  const d = new Date(ms);
  const mins = Math.round((Date.now() - ms) / 60e3);
  if (mins < 1) return state.lang === 'en' ? 'now' : state.lang === 'ar' ? 'الآن' : 'ئێستا';
  if (mins < 60) return state.lang === 'en' ? `${mins} min ago` : state.lang === 'ar' ? `قبل ${mins} دقيقة` : `${mins} خولەک لەمەوبەر`;
  return `${fmtDate(ymd(d), true)} · ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function slotsFor(doc) {
  const out = [];
  for (let h = doc.from; h < doc.to; h++) { out.push(`${pad(h)}:00`); out.push(`${pad(h)}:30`); }
  return out;
}
function takenSlots(docId, date) {
  return state.bookings.filter(b => b.doctorId === docId && b.date === date && b.status !== 'cancelled').map(b => b.time);
}
function slotPast(date, slot) {
  const now = new Date();
  if (date !== ymd(now)) return false;
  const [hh, mm] = slot.split(':').map(Number);
  return (hh * 60 + mm) <= (now.getHours() * 60 + now.getMinutes() + 30);
}
function nextAvailable(doc) {
  if (doc.status === 'soon') return null;
  const d = new Date(); d.setHours(0, 0, 0, 0);
  for (let i = 0; i < 21; i++) {
    const x = new Date(d); x.setDate(d.getDate() + i);
    if (!doc.days.includes(x.getDay())) continue;
    const k = ymd(x); const taken = takenSlots(doc.id, k);
    const s = slotsFor(doc).find(sl => !taken.includes(sl) && !slotPast(k, sl));
    if (s) return { date: k, time: s };
  }
  return null;
}
function isUpcoming(b) {
  if (b.status === 'cancelled' || b.status === 'arrived') return false;
  const [hh, mm] = b.time.split(':').map(Number);
  const d = parseYmd(b.date); d.setHours(hh, mm);
  return d.getTime() > Date.now() - 30 * 60e3;
}
const myBookings = () => state.bookings.filter(b => !state.user || b.owner === state.user.phone || !b.owner);
const upcomingCount = () => myBookings().filter(isUpcoming).length;
const unreadNotes = () => state.notes.filter(n => !n.read).length;

/* ======================================================================
   NOTIFICATIONS
   ====================================================================== */
function noteText(n) {
  const b = n.ref ? state.bookings.find(x => x.ref === n.ref) : null;
  const d = b ? doctorById(b.doctorId) : null;
  const visit = b && d ? `${L(d.name)} · ${fmtDate(b.date)} · ${b.time}` : '';
  switch (n.kind) {
    case 'welcome': return { title: t('nWelcomeT'), body: t('nWelcomeB'), icon: 'shield' };
    case 'booked': return { title: t('nBookedT'), body: visit, icon: 'calPlus', link: '#/appts' };
    case 'confirmed': return { title: t('nConfirmedT'), body: visit, icon: 'check', link: '#/appts', good: true };
    case 'cancelled': return { title: t('nCancelledT'), body: visit, icon: 'x', link: '#/appts', bad: true };
    case 'reminder': return { title: t('nReminderT'), body: visit, icon: 'clock', link: '#/appts' };
    case 'rate': return { title: t('nRateT'), body: `${d ? L(d.name) : ''} · ${t('nRateB')}`, icon: 'star', link: '#/appts' };
    case 'news': { const nw = newsById(n.news); return { title: t('nNewsT'), body: nw ? L(nw.text) : '', icon: 'news', link: '#/health', img: nw?.img }; }
    default: return { title: '', body: '', icon: 'bell' };
  }
}
async function sysNotify(title, body, tag) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted' || state.user?.notifOff) return;
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    const opts = { body, icon: 'img/icon-192.png', badge: 'img/icon-192.png', tag, lang: state.lang, dir: state.lang === 'en' ? 'ltr' : 'rtl' };
    if (reg) reg.showNotification(title, opts); else new Notification(title, opts);
  } catch {}
}
function pushNote(kind, data = {}, { system = true } = {}) {
  const n = { id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), kind, time: Date.now(), read: false, ...data };
  state.notes.unshift(n);
  state.notes = state.notes.slice(0, 60);
  saveNotes();
  if (system) { const tx = noteText(n); sysNotify(tx.title, tx.body, n.ref || n.id); }
  return n;
}
function checkReminders() {
  let changed = false;
  const now = Date.now();
  state.bookings.forEach(b => {
    if (!isUpcoming(b) || b.reminded) return;
    const [hh, mm] = b.time.split(':').map(Number);
    const at = parseYmd(b.date); at.setHours(hh, mm);
    if (at - now < 24 * 3600e3 && now - b.created > 5 * 60e3) {
      b.reminded = true; changed = true;
      pushNote('reminder', { ref: b.ref });
    }
  });
  if (changed) saveBookings();
}

/* ======================================================================
   CHROME (top bar / tab bar)
   ====================================================================== */
function applyChrome() {
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = state.lang === 'en' ? 'ltr' : 'rtl';
  html.dataset.theme = state.theme;
  document.querySelector('meta[name=theme-color]').content = state.theme === 'dark' ? '#0a0d08' : '#f3f5f1';
  document.title = t('appName');
}
function topbar(route) {
  if (route.bare) return '';
  const root = ['home', 'doctors', 'appts', 'health', 'account'].includes(route.name);
  const langLabel = { ckb: 'کو', ar: 'ع', en: 'EN' }[state.lang];
  const n = unreadNotes();
  const right = `
    <a class="icon-btn bell" href="#/notes" aria-label="${esc(t('notesTitle'))}">${ic('bell')}${n ? `<span class="bdot">${n > 9 ? '9+' : n}</span>` : ''}</a>
    <button class="lang-btn" data-act="lang" aria-label="${esc(t('language'))}">${ic('globe')}<span>${langLabel}</span></button>`;
  if (root) {
    return `<div class="brand"><img src="img/logo.jpg" alt=""><div><b>${esc(t('appName'))}</b><small>${esc(t('tagline'))}</small></div></div>${right}`;
  }
  return `<button class="back-btn" data-act="back" aria-label="Back">${ic('back')}</button><div class="top-title">${esc(route.title || '')}</div>${right}`;
}
function tabbar(route) {
  if (route.bare) return '';
  const tabs = [
    ['home', '#/', 'home', t('tHome')],
    ['doctors', '#/doctors', 'steth', t('tDoctors')],
    ['appts', '#/appts', 'cal', t('tAppts')],
    ['health', '#/health', 'heart', t('tHealth')],
    ['account', '#/account', 'user', t('tAccount')],
  ];
  const n = upcomingCount();
  return tabs.map(([k, href, icon, label]) =>
    `<a class="tab ${route.tab === k ? 'on' : ''}" href="${href}" ${route.tab === k ? 'aria-current="page"' : ''}>${ic(icon)}<span>${esc(label)}</span>${k === 'appts' && n ? `<span class="dot">${n}</span>` : ''}</a>`
  ).join('');
}

/* ======================================================================
   SHARED PIECES
   ====================================================================== */
function availLine(d) {
  if (d.status === 'soon') return `<span class="tag amber">${esc(t('soon'))}</span>`;
  const na = nextAvailable(d);
  return na ? `<span class="avail">${ic('clock')}${esc(fmtDate(na.date).split(/[،,]/)[0])} <span dir="ltr" class="ltr">${na.time}</span></span>` : '';
}
function doctorCard(d) {
  return `<a class="dcard" href="#/doctor/${d.id}">
    <div class="ph"><img src="${d.img}" alt="${esc(L(d.name))}" loading="lazy"><span class="badge ${d.status === 'soon' ? 'soon' : ''}">${esc(d.status === 'soon' ? t('soon') : t('available'))}</span></div>
    <div class="meta"><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span><div class="mt8">${availLine(d)}</div></div></a>`;
}
function doctorRow(d) {
  return `<a class="drow" href="#/doctor/${d.id}">
    <img src="${d.img}" alt="" loading="lazy">
    <div class="info"><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span>
      <div class="row-badges">${availLine(d)}</div></div>
    ${ic('chev', 'chev')}</a>`;
}
function tipCard(tp) {
  return `<a class="tip ${tp.tone || ''}" href="#/tip/${tp.id}">
    <span class="tip-i">${ic(tp.icon)}</span>
    <b>${esc(L(tp.title))}</b>
    <span class="muted small">${tp.min} ${esc(t('readMin'))}</span></a>`;
}
function videoCard(v) {
  return `<a class="vcard" href="https://www.instagram.com/reel/${v.id}/" target="_blank" rel="noopener">
    <div class="vph"><img src="${v.img}" alt="" loading="lazy"></div>
    <b>${esc(L(v.title))}</b></a>`;
}
function emptyBlock(icon, title, sub, cta = '') {
  return `<div class="empty"><div class="ei">${ic(icon)}</div><h2 class="h-md">${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}${cta}</div>`;
}
function nextVisitCard() {
  const up = myBookings().filter(isUpcoming).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  if (!up) return '';
  const d = doctorById(up.doctorId);
  return `<a class="next-visit" href="#/appts">
    <div class="nv-head"><span class="muted small">${esc(t('nextVisit'))}</span><span class="status ${up.status}">${esc(t('st_' + up.status))}</span></div>
    <div class="nv-body"><img src="${d.img}" alt=""><div><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span></div></div>
    <div class="nv-when"><span>${ic('cal')}${esc(fmtDate(up.date))}</span><span>${ic('clock')}<span dir="ltr" class="ltr">${up.time}</span></span></div>
  </a>`;
}

/* ======================================================================
   VIEWS
   ====================================================================== */
function viewWelcome() {
  const opts = [['ckb', 'کوردی', 'Sorani'], ['ar', 'العربية', 'Arabic'], ['en', 'English', 'English']];
  return `<div class="welcome">
    <div class="w-glow"></div>
    <img class="w-logo" src="img/icon-512.png" alt="">
    <h1>شاری پزیشکیی باشوور</h1>
    <p class="w-sub">مدينة باشور الطبية · Bashur Medical City</p>
    <div class="w-langs">
      ${opts.map(([k, n, s]) => `<button class="w-lang" data-pick="${k}"><b>${n}</b><span>${s}</span></button>`).join('')}
    </div>
    <p class="w-foot">ئاستێکی جیهانی لە سلێمانی</p>
  </div>`;
}

function viewHome() {
  const hi = loggedIn() ? `${t('hello')} ${firstName()} 👋` : `${t('welcome')} 👋`;
  return `
  <section class="hero">
    ${MOUNT}
    <div class="eyebrow">${esc(hi)}</div>
    <h1>${esc(t('heroTitle'))}</h1>
    <p>${esc(t('heroSub'))}</p>
    <div class="cta-row">
      <a class="btn btn-light" href="#/doctors">${ic('calPlus')}${esc(t('bookNow'))}</a>
      <a class="btn btn-ghost" href="${telHref(HOSPITAL.phones[0])}">${ic('phone')}${esc(t('callUs'))}</a>
    </div>
  </section>

  ${nextVisitCard()}

  <label class="search">${ic('search')}<input type="search" id="q" placeholder="${esc(t('search'))}" autocomplete="off" value="${esc(state.query)}"></label>
  <div id="qres"></div>

  <div class="quick">
    <a class="qa" href="#/doctors"><span class="qi">${ic('calPlus')}</span>${esc(t('qaBook'))}</a>
    <a class="qa" href="#/results"><span class="qi">${ic('flask')}</span>${esc(t('qaResults'))}</a>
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
      ${DEPTS.slice(0, 6).map(d => `<a class="dept" href="#/dept/${d.id}">${ic(d.icon)}<b>${esc(L(d.name))}</b></a>`).join('')}
    </div>
    <a class="feature" href="#/dept/cardio">
      <div class="big">${ic('heart')}</div>
      <div><b class="h-md">${esc(t('cathTitle'))}</b><div class="muted small mt8">${esc(t('cathSub'))}</div></div>
    </a>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="h-lg">${esc(t('tips'))}</h2><a class="link" href="#/health">${esc(t('seeAll'))}</a></div>
    <div class="hscroll">${TIPS.slice(0, 4).map(tipCard).join('')}</div>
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
    <a class="photo-card" href="#/hospital"><img src="img/building.jpg" alt=""><div class="pc-txt"><b>${esc(t('appName'))}</b><span>${esc(t('address'))}</span></div></a>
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
  const tips = TIPS.filter(d => match(d.title));
  if (!docs.length && !deps.length && !tips.length) return `<p class="muted small mt12">${esc(t('noResults'))}</p>`;
  const iconRow = (href, icon, title, sub) => `<a class="drow" href="${href}"><span class="row-ic">${ic(icon)}</span><div class="info"><b>${esc(title)}</b><span>${esc(sub)}</span></div>${ic('chev', 'chev')}</a>`;
  return `<div class="mt12">${docs.map(doctorRow).join('')}${deps.map(d => iconRow('#/dept/' + d.id, d.icon, L(d.name), t('dept'))).join('')}${tips.map(d => iconRow('#/tip/' + d.id, d.icon, L(d.title), t('tips'))).join('')}</div>`;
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
  const na = nextAvailable(d);
  return `
  <div class="profile-top">
    <img src="${d.img}" alt="${esc(L(d.name))}">
    <div><h1>${esc(L(d.name))}</h1><p>${esc(L(d.spec))}</p>
      <div class="mt8">${soon ? `<span class="tag amber">${esc(t('soon'))}</span>` : `<span class="tag">${esc(t('available'))}</span>`}</div></div>
  </div>
  <div class="facts">
    <div class="fact"><b>${esc(L(dep.name))}</b><span>${esc(t('dept'))}</span></div>
    <div class="fact"><b dir="ltr" class="ltr">${soon ? '—' : `${pad(d.from)}:00–${pad(d.to)}:00`}</b><span>${esc(t('hours'))}</span></div>
    <div class="fact"><b>${esc(t('mins'))}</b><span>${esc(t('time'))}</span></div>
  </div>
  ${na ? `<a class="next-slot" href="#/book/${d.id}?date=${na.date}&time=${na.time}">${ic('clock')}<div class="grow"><span class="muted small">${esc(t('nextAvail'))}</span><b>${esc(fmtDate(na.date))} · <span dir="ltr" class="ltr">${na.time}</span></b></div>${ic('chev', 'chev')}</a>` : ''}
  <section class="section">
    <h2 class="h-md">${esc(t('about'))}</h2>
    <p class="para">${esc(L(d.about))}</p>
    ${soon ? `<p class="para">${esc(t('soonNote'))}</p>` : ''}
  </section>
  ${soon ? '' : `<section class="section"><h2 class="h-md">${esc(t('clinicDays'))}</h2>
    <div class="weekdays mt12">${[6, 0, 1, 2, 3, 4, 5].map(x => `<span class="wd ${d.days.includes(x) ? 'on' : ''}">${esc(DAY_SHORT[state.lang][x])}</span>`).join('')}</div></section>`}
  <section class="section">
    <div class="info-card">
      <a class="info-line" href="${telHref(d.phone)}">${ic('phone')}<div class="t"><b>${esc(t('clinicLine'))}</b><span dir="ltr" class="ltr">${d.phone}${d.phone2 ? ' · ' + d.phone2 : ''}</span></div>${ic('chev', 'chev')}</a>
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

function nextDays(n = 14) {
  const out = []; const d = new Date(); d.setHours(0, 0, 0, 0);
  for (let i = 0; i < n; i++) { const x = new Date(d); x.setDate(d.getDate() + i); out.push(x); }
  return out;
}
function patientsList() {
  const u = state.user;
  return [{ id: 'me', name: u.name, rel: 'me', birthYear: u.birthYear }, ...(u.family || [])];
}
function viewBook(id, q) {
  const d = doctorById(id);
  if (!d || d.status === 'soon') return viewNotFound();
  if (!state.draft || state.draft.doctorId !== id) {
    const na = nextAvailable(d);
    state.draft = { doctorId: id, date: q.date || (na ? na.date : null), time: q.time || null, who: 'me', note: '' };
  }
  const dr = state.draft;
  const taken = dr.date ? takenSlots(d.id, dr.date) : [];
  const slots = slotsFor(d).map(s => {
    const cls = taken.includes(s) || slotPast(dr.date, s) ? 'taken' : dr.time === s ? 'on' : '';
    return `<button class="slot ${cls}" data-slot="${s}" ${cls === 'taken' ? 'disabled' : ''}>${s}</button>`;
  });
  const working = dr.date && d.days.includes(parseYmd(dr.date).getDay());
  const people = patientsList();
  return `
  <div class="summary"><img src="${d.img}" alt=""><div><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span></div></div>

  <section class="section">
    <div class="section-head" style="margin-bottom:0"><h2 class="h-md">${esc(t('chooseDay'))}</h2><span class="muted small">${esc(dr.date ? MONTHS[state.lang][parseYmd(dr.date).getMonth()] + ' ' + parseYmd(dr.date).getFullYear() : '')}</span></div>
    <div class="days mt12">
      ${nextDays().map(x => { const k = ymd(x); const off = !d.days.includes(x.getDay()); const full = !off && slotsFor(d).every(s => takenSlots(d.id, k).includes(s) || slotPast(k, s)); return `<button class="day ${dr.date === k ? 'on' : ''} ${off || full ? 'off' : ''}" data-day="${k}" ${off || full ? 'disabled' : ''}><span>${esc(DAY_SHORT[state.lang][x.getDay()])}</span><b>${x.getDate()}</b></button>`; }).join('')}
    </div>
  </section>

  <section class="section">
    <h2 class="h-md">${esc(t('chooseTime'))}</h2>
    ${working ? `<div class="slots mt12">${slots.join('')}</div>` : `<p class="muted small">${esc(t('noSlots'))}</p>`}
  </section>

  <section class="section">
    <h2 class="h-md">${esc(t('whoFor'))}</h2>
    <div class="who mt12">
      ${people.map(p => `<button class="who-c ${dr.who === p.id ? 'on' : ''}" data-who="${esc(p.id)}"><span class="av">${esc(initials(p.name))}</span><b>${esc(p.rel === 'me' ? t('me') : p.name.split(' ')[0])}</b><span>${esc(p.rel === 'me' ? '' : t('rel_' + p.rel))}</span></button>`).join('')}
      <button class="who-c add" data-act="addMember">${ic('plus')}<b>${esc(t('addMember'))}</b></button>
    </div>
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
      <div class="kv"><span>${esc(t('time'))}</span><b dir="ltr" class="ltr">${esc(b.time)}</b></div>
      <div class="kv"><span>${esc(t('patientL'))}</span><b>${esc(b.patient)}</b></div>
    </div>
  </div>
  <div class="mt16 list-gap">
    <button class="btn btn-soft btn-block" data-act="ics" data-ref="${esc(b.ref)}">${ic('calPlus')}${esc(t('addCal'))}</button>
    <a class="btn btn-primary btn-block" href="#/appts">${ic('cal')}${esc(t('myAppts'))}</a>
  </div>`;
}

function stars(n, big = false, attr = '') {
  return `<span class="stars ${big ? 'big' : ''}">${[1, 2, 3, 4, 5].map(i => `<span class="st ${i <= n ? 'on' : ''}" ${attr ? `${attr}="${i}"` : ''} role="${attr ? 'button' : 'img'}" aria-label="${i}">${ic('star')}</span>`).join('')}</span>`;
}
function apptCard(b) {
  const d = doctorById(b.doctorId);
  const up = isUpcoming(b);
  return `<div class="appt ${up ? '' : 'past'}">
    <div class="a-top"><img src="${d.img}" alt=""><div class="t"><b>${esc(L(d.name))}</b><span>${esc(L(d.spec))}</span></div><span class="status ${b.status}">${esc(t('st_' + b.status))}</span></div>
    <div class="a-when"><div>${ic('cal')}${esc(fmtDate(b.date))}</div><div>${ic('clock')}<span dir="ltr" class="ltr">${esc(b.time)}</span></div><div>${ic('user')}${esc(b.patient)}</div></div>
    ${up ? `<div class="a-act">
      <a href="${MAPS_DIR}" target="_blank" rel="noopener">${ic('nav')}${esc(t('directions'))}</a>
      <a href="${telHref(d.phone)}">${ic('phone')}${esc(t('call'))}</a>
      <button class="cancel" data-act="cancel" data-ref="${esc(b.ref)}">${ic('x')}${esc(t('cancel'))}</button>
    </div>` : b.status === 'arrived' ? `<div class="a-act">${b.rating
      ? `<div class="rated"><span class="muted small">${esc(t('yourRating'))}</span>${stars(b.rating)}</div>`
      : `<button data-act="rate" data-ref="${esc(b.ref)}" class="rate-btn">${ic('star')}${esc(t('rate'))}</button>`}</div>` : ''}
  </div>`;
}
function viewAppts() {
  const mine = myBookings();
  const sorted = [...mine].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const up = sorted.filter(isUpcoming);
  const past = sorted.filter(b => !isUpcoming(b)).reverse();
  if (!sorted.length) {
    return `<h1 class="h-xl">${esc(t('myAppts'))}</h1>${emptyBlock('cal', t('noAppts'), t('noApptsSub'), `<a class="btn btn-primary" href="#/doctors">${ic('calPlus')}${esc(t('bookNow'))}</a>`)}`;
  }
  return `<h1 class="h-xl">${esc(t('myAppts'))}</h1>
  ${up.length ? `<section class="section"><h2 class="h-md sec-t">${esc(t('upcoming'))}</h2>${up.map(apptCard).join('')}</section>` : ''}
  ${past.length ? `<section class="section"><h2 class="h-md sec-t">${esc(t('past'))}</h2>${past.map(apptCard).join('')}</section>` : ''}
  <a class="btn btn-soft btn-block mt20" href="#/doctors">${ic('calPlus')}${esc(t('bookNow'))}</a>`;
}

function viewHealth() {
  return `<h1 class="h-xl">${esc(t('healthTitle'))}</h1>
  <section class="section">
    <div class="section-head"><h2 class="h-lg">${esc(t('videos'))}</h2><a class="link" href="${HOSPITAL.instagram}" target="_blank" rel="noopener">Instagram</a></div>
    <div class="hscroll">${VIDEOS.map(videoCard).join('')}</div>
  </section>
  <section class="section">
    <h2 class="h-lg sec-t">${esc(t('tips'))}</h2>
    <div class="tip-grid">${TIPS.map(tipCard).join('')}</div>
  </section>
  <section class="section">
    <h2 class="h-lg sec-t">${esc(t('news'))}</h2>
    <div class="info-card">${NEWS.map(n => `<div class="news-row"><img src="${n.img}" alt="" loading="lazy"><div><span class="muted small">${esc(fmtDate(n.date, false))}</span><p>${esc(L(n.text))}</p></div></div>`).join('')}</div>
  </section>`;
}

function viewTip(id) {
  const tp = tipById(id);
  if (!tp) return viewNotFound();
  const dep = deptById(tp.dept);
  return `<div class="article">
    <span class="tip-i lg ${tp.tone || ''}">${ic(tp.icon)}</span>
    <h1 class="h-xl mt12">${esc(L(tp.title))}</h1>
    <p class="lead">${esc(L(tp.lead))}</p>
    <ul class="points">${tp.points[state.lang].map(p => `<li>${ic('check')}<span>${esc(p)}</span></li>`).join('')}</ul>
    <div class="callout ${tp.tone || ''}">${ic(tp.tone === 'danger' ? 'alert' : 'info')}<div><b>${esc(t('whatToDo'))}</b><p>${esc(L(tp.action))}</p></div></div>
    ${tp.tone === 'danger' ? `<button class="btn btn-block mt16" style="background:var(--danger);color:#fff" data-act="emergency">${ic('siren')}${esc(t('qaEmergency'))}</button>` : ''}
    <a class="btn btn-primary btn-block mt12" href="#/dept/${dep.id}">${ic('calPlus')}${esc(t('bookDept'))}: ${esc(L(dep.name))}</a>
    <p class="muted small mt16">${esc(t('tipNote'))}</p>
  </div>`;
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
  const tips = TIPS.filter(x => x.dept === id);
  return `
  <div class="feature" style="margin-top:0"><div class="big">${ic(d.icon)}</div><div><h1 class="h-lg">${esc(L(d.name))}</h1>${d.soon ? `<span class="tag amber mt8">${esc(t('soon'))}</span>` : ''}</div></div>
  <p class="para mt16">${esc(L(d.desc))}</p>
  <section class="section">
    <h2 class="h-md sec-t">${esc(t('deptDoctors'))}</h2>
    ${docs.length ? docs.map(doctorRow).join('') : `<div class="info-card"><div class="info-line">${ic('info')}<div class="t"><span>${esc(t('noDeptDoctors'))}</span></div></div></div>`}
  </section>
  ${tips.length ? `<section class="section"><h2 class="h-md sec-t">${esc(t('tips'))}</h2><div class="tip-grid">${tips.map(tipCard).join('')}</div></section>` : ''}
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
  <section class="photo-hero"><img src="img/building.jpg" alt=""><div class="ph-txt">
    <span class="eyebrow">${esc(t('tagline'))}</span>
    <h1>${esc(t('appName'))}</h1>
    <p>${esc(t('address'))}</p>
    <a class="btn btn-light mt12" href="${MAPS_DIR}" target="_blank" rel="noopener">${ic('nav')}${esc(t('directions'))}</a>
  </div></section>
  <section class="section"><div class="info-card"><iframe class="map" title="map" loading="lazy" src="${MAPS_EMBED}"></iframe></div></section>
  <section class="section">
    <div class="section-head"><h2 class="h-lg">${esc(t('contact'))}</h2><span class="tag">${esc(t('hotline'))}</span></div>
    <div class="info-card">${HOSPITAL.phones.map(p => `<a class="info-line" href="${telHref(p)}">${ic('phone')}<div class="t"><b dir="ltr" class="ltr">${p}</b></div>${ic('chev', 'chev')}</a>`).join('')}</div>
  </section>
  <section class="section">
    <h2 class="h-lg sec-t">${esc(t('facilities'))}</h2>
    <div class="info-card">${fac.map(([i, txt]) => `<div class="info-line">${ic(i)}<div class="t"><b>${esc(L(txt))}</b></div></div>`).join('')}</div>
  </section>
  <section class="section">
    <h2 class="h-lg sec-t">${esc(t('follow'))}</h2>
    <div class="row">
      <a class="btn btn-soft" href="${HOSPITAL.instagram}" target="_blank" rel="noopener">${ic('ig')}Instagram</a>
      <a class="btn btn-soft" href="${HOSPITAL.facebook}" target="_blank" rel="noopener">${ic('fb')}Facebook</a>
    </div>
  </section>
  <div class="foot">${esc(t('footer'))}</div>`;
}

/* ---------- Login ---------- */
function viewLogin(q) {
  if (!state.login) state.login = { step: 'phone', phone: '', next: q.next || '' };
  const lg = state.login;
  if (q.next) lg.next = q.next;
  if (lg.step === 'phone') {
    return `<div class="auth">
      <div class="auth-i">${ic('phone')}</div>
      <h1 class="h-xl">${esc(t('loginTitle'))}</h1>
      <p class="muted">${esc(lg.next ? t('loginNeeded') : t('loginSub'))}</p>
      <label class="field" id="f-phone"><span>${esc(t('phone'))}</span>
        <div class="phone-in" dir="ltr"><span class="cc">🇮🇶 +964</span><input id="i-phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="770 123 4567" value="${esc(lg.phone)}" maxlength="13"></div>
        <div class="err-msg">${esc(t('errPhone'))}</div></label>
      <button class="btn btn-primary btn-block mt16" data-act="sendCode">${esc(t('sendCode'))}</button>
    </div>`;
  }
  if (lg.step === 'code') {
    return `<div class="auth">
      <div class="auth-i">${ic('msg')}</div>
      <h1 class="h-xl">${esc(t('codeTitle'))}</h1>
      <p class="muted">${esc(t('codeSent'))} <b dir="ltr" class="ltr">+964 ${esc(fmtPhone(lg.phone).replace(/^0/, ''))}</b></p>
      <div class="otp" dir="ltr">${[0, 1, 2, 3].map(i => `<input class="otp-i" data-otp="${i}" inputmode="numeric" maxlength="1" autocomplete="${i === 0 ? 'one-time-code' : 'off'}" aria-label="digit ${i + 1}">`).join('')}</div>
      <p class="err-line" id="otp-err" hidden>${esc(t('wrongCode'))}</p>
      <div class="row mt16"><button class="btn btn-soft" data-act="changeNum">${esc(t('changeNum'))}</button><button class="btn btn-soft" data-act="resend">${esc(t('resend'))}</button></div>
    </div>`;
  }
  const u = state.user || {};
  return `<div class="auth">
    <div class="auth-i">${ic('user')}</div>
    <h1 class="h-xl">${esc(t('aboutYou'))}</h1>
    <p class="muted">${esc(t('aboutYouSub'))}</p>
    <label class="field" id="f-name"><span>${esc(t('fullName'))}</span><input id="i-name" autocomplete="name" value="${esc(u.name || '')}"><div class="err-msg">${esc(t('errName'))}</div></label>
    <div class="field"><span>${esc(t('gender'))}</span><div class="seg"><button data-gender="m" class="${u.gender === 'm' ? 'on' : ''}">${esc(t('male'))}</button><button data-gender="f" class="${u.gender === 'f' ? 'on' : ''}">${esc(t('female'))}</button></div></div>
    <label class="field" id="f-birth"><span>${esc(t('birthYear'))}</span><input id="i-birth" type="number" inputmode="numeric" dir="ltr" placeholder="1995" value="${esc(u.birthYear || '')}"><div class="err-msg">${esc(t('errBirth'))}</div></label>
    <button class="btn btn-primary btn-block mt16" data-act="saveProfile">${esc(t('continue'))}</button>
  </div>`;
}

/* ---------- Account ---------- */
function viewAccount() {
  const u = state.user;
  const notifState = !('Notification' in window) ? 'na' : Notification.permission === 'denied' ? 'blocked' : (Notification.permission === 'granted' && !u?.notifOff) ? 'on' : 'off';
  const row = (href, icon, title, sub = '', extra = '') => `<a class="menu-row" href="${href}">${ic(icon)}<div class="t"><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</div>${extra || ic('chev', 'chev')}</a>`;
  const head = loggedIn()
    ? `<div class="acc-head"><span class="av lg">${esc(initials(u.name))}</span><div><b>${esc(u.name)}</b><span dir="ltr" class="ltr">+964 ${esc(fmtPhone(u.phone).replace(/^0/, ''))}</span></div></div>`
    : `<div class="acc-head"><span class="av lg">${ic('user')}</span><div><b>${esc(t('guest'))}</b><span>${esc(t('guestSub'))}</span></div></div>
       <a class="btn btn-primary btn-block mt12" href="#/login">${esc(t('loginTitle'))}</a>`;
  const med = loggedIn() ? `
    <section class="section">
      <div class="section-head"><h2 class="h-md">${esc(t('medicalInfo'))}</h2><button class="link" data-act="editMed">${esc(t('edit'))}</button></div>
      <div class="med-grid">
        <div class="med"><span>${esc(t('bloodType'))}</span><b dir="ltr" class="ltr">${esc(u.blood || t('notSet'))}</b></div>
        <div class="med"><span>${esc(t('birthYear'))}</span><b>${esc(u.birthYear ? `${u.birthYear} · ${ageOf(u.birthYear)} ${t('yrs')}` : t('notSet'))}</b></div>
        <div class="med wide ${u.allergies ? 'alert' : ''}"><span>${esc(t('allergies'))}</span><b>${esc(u.allergies || t('none'))}</b></div>
        <div class="med wide"><span>${esc(t('conditions'))}</span><b>${esc(u.conditions || t('none'))}</b></div>
      </div>
      <p class="muted small mt8 shared">${ic('shield')}<span>${esc(t('medShared'))}</span></p>
    </section>
    <section class="section">
      <div class="section-head"><div><h2 class="h-md">${esc(t('family'))}</h2><span class="muted small">${esc(t('familySub'))}</span></div><button class="link" data-act="addMember">${esc(t('addMember'))}</button></div>
      ${(u.family || []).length ? `<div class="info-card">${u.family.map(f => `<div class="info-line"><span class="av">${esc(initials(f.name))}</span><div class="t"><b>${esc(f.name)}</b><span>${esc(t('rel_' + f.rel))}${f.birthYear ? ` · ${ageOf(f.birthYear)} ${t('yrs')}` : ''}</span></div><button class="icon-btn sm" data-act="delMember" data-id="${esc(f.id)}" aria-label="${esc(t('remove'))}">${ic('x')}</button></div>`).join('')}</div>` : ''}
    </section>` : '';
  return `${head}${med}
  <section class="section">
    <div class="info-card menu">
      ${row('#/results', 'flask', t('myResults'))}
      ${row('#/appts', 'cal', t('myAppts'))}
      ${row('#/notes', 'bell', t('notesTitle'), '', unreadNotes() ? `<span class="count">${unreadNotes()}</span>` : '')}
    </div>
  </section>
  <section class="section">
    <h2 class="h-md sec-t">${esc(t('settings'))}</h2>
    <div class="info-card menu">
      ${notifState !== 'na' ? `<button class="menu-row" data-act="toggleNotif">${ic('bell')}<div class="t"><b>${esc(t('notifications'))}</b><span>${esc(notifState === 'blocked' ? t('notifBlocked') : t('notifOn'))}</span></div><span class="switch ${notifState === 'on' ? 'on' : ''}"></span></button>` : ''}
      <button class="menu-row" data-act="lang">${ic('globe')}<div class="t"><b>${esc(t('language'))}</b><span>${{ ckb: 'کوردی', ar: 'العربية', en: 'English' }[state.lang]}</span></div>${ic('chev', 'chev')}</button>
      <button class="menu-row" data-act="theme">${ic(state.theme === 'dark' ? 'moon' : 'sun')}<div class="t"><b>${esc(t('theme'))}</b><span>${esc(state.theme === 'dark' ? t('themeDark') : t('themeLight'))}</span></div><span class="switch ${state.theme === 'dark' ? 'on' : ''}"></span></button>
      ${isStandalone() ? '' : `<button class="menu-row" data-act="install">${ic('download')}<div class="t"><b>${esc(t('installTitle'))}</b><span>${esc(t('installSub'))}</span></div>${ic('chev', 'chev')}</button>`}
    </div>
  </section>
  <section class="section">
    <div class="info-card menu">
      ${row('#/hospital', 'building', t('aboutHospital'))}
      ${row('#/staff', 'users', t('staffView'))}
    </div>
  </section>
  ${loggedIn() ? `<button class="btn btn-danger btn-block mt20" data-act="logout">${ic('logout')}${esc(t('logout'))}</button>` : ''}
  <div class="foot">${esc(t('footer'))}</div>`;
}

function viewResults() {
  return `<h1 class="h-xl">${esc(t('myResults'))}</h1>${emptyBlock('flask', t('resultsEmpty'), t('resultsSub'), `<a class="btn btn-soft" href="${telHref(HOSPITAL.phones[0])}">${ic('phone')}${esc(t('callHospital'))}</a>`)}`;
}

function viewNotes() {
  if (!state.notes.length) return `<h1 class="h-xl">${esc(t('notesTitle'))}</h1>${emptyBlock('bell', t('noNotes'), '')}`;
  return `<div class="section-head"><h1 class="h-xl">${esc(t('notesTitle'))}</h1>${unreadNotes() ? `<button class="link" data-act="readAll">${esc(t('markRead'))}</button>` : ''}</div>
  <div class="notes">${state.notes.map(n => {
    const x = noteText(n);
    return `<a class="note ${n.read ? '' : 'unread'} ${x.good ? 'good' : ''} ${x.bad ? 'bad' : ''}" href="${x.link || '#/notes'}" data-note="${n.id}">
      ${x.img ? `<img src="${x.img}" alt="">` : `<span class="n-ic">${ic(x.icon)}</span>`}
      <div class="t"><b>${esc(x.title)}</b><span>${esc(x.body)}</span><small>${esc(fmtWhen(n.time))}</small></div></a>`;
  }).join('')}</div>`;
}

/* ---------- Staff ---------- */
function viewStaff() {
  const today = ymd(new Date());
  let list = [...state.bookings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  if (state.staffFilter === 'today') list = list.filter(b => b.date === today);
  if (state.staffFilter === 'pending') list = list.filter(b => b.status === 'pending');
  const pending = state.bookings.filter(b => b.status === 'pending').length;
  return `
  <div class="staff-bar">${ic('users')}<span>${esc(t('staffNote'))}</span></div>
  <div class="stats">
    <div class="stat"><b>${state.bookings.length}</b><span>${esc(t('reqs'))}</span></div>
    <div class="stat"><b>${pending}</b><span>${esc(t('pendingCount'))}</span></div>
    <div class="stat"><b>${state.bookings.filter(b => b.date === today && b.status !== 'cancelled').length}</b><span>${esc(t('today'))}</span></div>
  </div>
  <div class="chips mt16">
    ${[['all', t('all')], ['pending', t('st_pending')], ['today', t('today')]].map(([k, l]) => `<button class="chip ${state.staffFilter === k ? 'on' : ''}" data-sfilter="${k}">${esc(l)}</button>`).join('')}
  </div>
  <div class="mt12">
  ${list.length ? list.map(b => {
    const d = doctorById(b.doctorId);
    return `<div class="srow">
      <div class="s1"><b>${esc(b.patient)}${b.age ? ` <span class="muted small">· ${b.age} ${esc(t('yrs'))}</span>` : ''}</b><span class="status ${b.status}">${esc(t('st_' + b.status))}</span></div>
      <div class="s2">${esc(L(d.name))} · ${esc(fmtDate(b.date))} · <span dir="ltr" class="ltr">${esc(b.time)}</span></div>
      <div class="s2"><span dir="ltr" class="ltr">${esc(b.phone)}</span> · <span dir="ltr" class="ltr">#${esc(b.ref)}</span>${b.blood ? ` · ${esc(t('bloodType'))}: <span dir="ltr" class="ltr">${esc(b.blood)}</span>` : ''}</div>
      ${b.allergies ? `<div class="s-alert">${ic('alert')}<span>${esc(t('allergyAlert'))}: ${esc(b.allergies)}</span></div>` : ''}
      ${b.note ? `<div class="s2">“${esc(b.note)}”</div>` : ''}
      ${b.rating ? `<div class="s2">${stars(b.rating)} ${b.comment ? esc(b.comment) : ''}</div>` : ''}
      ${b.status === 'pending' || b.status === 'confirmed' ? `<div class="s3">
        ${b.status === 'pending' ? `<button class="go" data-staff="confirmed" data-ref="${esc(b.ref)}">${esc(t('confirm'))}</button>` : `<button class="go" data-staff="arrived" data-ref="${esc(b.ref)}">${esc(t('checkin'))}</button>`}
        <a class="s3-call" href="${telHref(b.phone)}">${esc(t('call'))}</a>
        <button data-staff="cancelled" data-ref="${esc(b.ref)}">${esc(t('cancel'))}</button>
      </div>` : ''}
    </div>`;
  }).join('') : emptyBlock('cal', t('noStaff'), '', `<a class="btn btn-primary" href="#/doctors">${esc(t('bookNow'))}</a>`)}
  </div>`;
}

function viewNotFound() {
  return emptyBlock('info', t('noResults'), '', `<a class="btn btn-primary" href="#/">${esc(t('tHome'))}</a>`);
}

/* ======================================================================
   ROUTER
   ====================================================================== */
function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs] = raw.split('?');
  const q = Object.fromEntries(new URLSearchParams(qs || ''));
  const [a, b] = path.split('/');
  if (!LS.get('onboarded', false)) return { name: 'welcome', bare: true, render: viewWelcome };
  switch (a) {
    case '': case undefined: return { name: 'home', tab: 'home', render: viewHome };
    case 'doctors': return { name: 'doctors', tab: 'doctors', render: viewDoctors };
    case 'doctor': { const d = doctorById(b); return { name: 'doctor', tab: 'doctors', title: d ? L(d.name) : '', render: () => viewDoctor(b) }; }
    case 'book':
      if (!loggedIn()) return { redirect: `#/login?next=${encodeURIComponent('book/' + b + (qs ? '?' + qs : ''))}` };
      return { name: 'book', tab: 'doctors', title: t('bookNow'), render: () => viewBook(b, q) };
    case 'done': return { name: 'done', tab: 'appts', title: t('myAppts'), render: () => viewDone(decodeURIComponent(b || '')) };
    case 'appts': return { name: 'appts', tab: 'appts', render: viewAppts };
    case 'health': return { name: 'health', tab: 'health', render: viewHealth };
    case 'tip': { const tp = tipById(b); return { name: 'tip', tab: 'health', title: tp ? L(tp.title) : '', render: () => viewTip(b) }; }
    case 'account': return { name: 'account', tab: 'account', render: viewAccount };
    case 'results': return { name: 'results', tab: 'account', title: t('myResults'), render: viewResults };
    case 'notes': return { name: 'notes', tab: '', title: t('notesTitle'), render: viewNotes };
    case 'login': return { name: 'login', tab: 'account', title: t('loginTitle'), render: () => viewLogin(q) };
    case 'depts': return { name: 'depts', tab: 'home', title: t('departments'), render: viewDepts };
    case 'dept': { const d = deptById(b); return { name: 'dept', tab: 'home', title: d ? L(d.name) : '', render: () => viewDept(b) }; }
    case 'hospital': return { name: 'hospital', tab: 'home', title: t('aboutHospital'), render: viewHospital };
    case 'staff': return { name: 'staff', tab: 'account', title: t('staffView'), render: viewStaff };
    default: return { name: '404', tab: 'home', title: '', render: viewNotFound };
  }
}

function render(keepScroll = false) {
  applyChrome();
  checkReminders();
  const route = parseRoute();
  if (route.redirect) { toast(t('loginNeeded')); location.replace(route.redirect); return; }
  $('#app').classList.toggle('bare', !!route.bare);
  $('#topbar').innerHTML = topbar(route);
  $('#tabbar').innerHTML = tabbar(route);
  const view = $('#view');
  const y = window.scrollY;
  view.innerHTML = route.render();
  if (keepScroll) window.scrollTo(0, y);
  else { view.style.animation = 'none'; void view.offsetWidth; view.style.animation = ''; window.scrollTo(0, 0); }
  if (route.name === 'home' && state.query) $('#qres').innerHTML = searchResults(state.query);
  if (route.name === 'login' && state.login?.step === 'code' && !keepScroll) setTimeout(() => $('[data-otp="0"]')?.focus(), 60);
}

/* ======================================================================
   SHEETS / TOAST
   ====================================================================== */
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
function toast(msg, opts = {}) {
  const el = $('#toast');
  el.className = 'toast' + (opts.top ? ' top' : '');
  el.innerHTML = opts.html || esc(msg);
  void el.offsetWidth; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), opts.ms || 2600);
}
function langSheet() {
  const opts = [['ckb', 'کوردی', 'Sorani'], ['ar', 'العربية', 'Arabic'], ['en', 'English', 'English']];
  openSheet(`<h3>${esc(t('language'))}</h3>${opts.map(([k, n, s]) =>
    `<button class="opt ${state.lang === k ? 'on' : ''}" data-setlang="${k}">${ic('globe')}<span class="grow">${n}</span><span class="muted small">${s}</span>${state.lang === k ? ic('check') : ''}</button>`).join('')}`);
}
function memberSheet() {
  openSheet(`<h3>${esc(t('addMember'))}</h3>
    <label class="field" id="f-mname"><span>${esc(t('fullName'))}</span><input id="m-name" autocomplete="off"><div class="err-msg">${esc(t('errName'))}</div></label>
    <div class="field"><span>${esc(t('relation'))}</span><div class="seg four">${['child', 'parent', 'spouse', 'other'].map((r, i) => `<button data-rel="${r}" class="${i === 0 ? 'on' : ''}">${esc(t('rel_' + r))}</button>`).join('')}</div></div>
    <label class="field" id="f-mbirth"><span>${esc(t('birthYear'))}</span><input id="m-birth" type="number" inputmode="numeric" dir="ltr" placeholder="2015"><div class="err-msg">${esc(t('errBirth'))}</div></label>
    <button class="btn btn-primary btn-block mt16" data-act="saveMember">${esc(t('save'))}</button>`);
  setTimeout(() => $('#m-name')?.focus(), 250);
}
function medSheet() {
  const u = state.user;
  const cur = u.blood || '?';
  openSheet(`<h3>${esc(t('medicalInfo'))}</h3><p class="muted small">${esc(t('medShared'))}</p>
    <div class="field"><span>${esc(t('bloodType'))}</span><div class="blood">${[...BLOOD, '?'].map(b => `<button data-blood="${b}" class="${cur === b ? 'on' : ''}">${b === '?' ? esc(t('bloodUnknown')) : b}</button>`).join('')}</div></div>
    <label class="field"><span>${esc(t('allergies'))}</span><input id="m-all" placeholder="${esc(t('allergiesPh'))}" value="${esc(u.allergies || '')}"></label>
    <label class="field"><span>${esc(t('conditions'))}</span><input id="m-cond" placeholder="${esc(t('conditionsPh'))}" value="${esc(u.conditions || '')}"></label>
    <button class="btn btn-primary btn-block mt16" data-act="saveMed">${esc(t('save'))}</button>`);
}
function rateSheet(ref) {
  const b = state.bookings.find(x => x.ref === ref); if (!b) return;
  const d = doctorById(b.doctorId);
  openSheet(`<h3>${esc(t('nRateT'))}</h3><p class="muted small">${esc(L(d.name))} · ${esc(fmtDate(b.date))}</p>
    <div class="rate-wrap">${stars(0, true, 'data-star')}</div>
    <label class="field"><span>${esc(t('rateComment'))}</span><textarea id="r-comment"></textarea></label>
    <button class="btn btn-primary btn-block mt16" data-act="sendRate" data-ref="${esc(ref)}" disabled>${esc(t('send'))}</button>`);
}
function notifAsk() {
  if (!('Notification' in window) || Notification.permission !== 'default' || LS.get('askedNotif', false)) return;
  LS.set('askedNotif', true);
  setTimeout(() => openSheet(`<div class="ask-ic">${ic('bell')}</div><h3 style="text-align:center">${esc(t('allowNotifQ'))}</h3><p class="muted small" style="text-align:center">${esc(t('allowNotifSub'))}</p>
    <button class="btn btn-primary btn-block mt16" data-act="allowNotif">${esc(t('allow'))}</button>
    <button class="btn btn-soft btn-block mt8" data-act="close">${esc(t('notNow'))}</button>`), 900);
}

/* ======================================================================
   ICS
   ====================================================================== */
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

/* ======================================================================
   EVENTS
   ====================================================================== */
function newRef() {
  const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let r = 'BMC-'; for (let i = 0; i < 5; i++) r += c[Math.floor(Math.random() * c.length)];
  return r;
}
function normPhone(v) {
  let p = String(v || '').replace(/[^\d]/g, '');
  if (p.startsWith('964')) p = p.slice(3);
  if (p.startsWith('0')) p = p.slice(1);
  return /^7[3-9]\d{8}$/.test(p) ? '0' + p : null;
}
function sendCode() {
  const lg = state.login;
  lg.code = String(Math.floor(1000 + Math.random() * 9000));
  // Demo: the real version sends this by SMS / WhatsApp
  setTimeout(() => toast('', { top: true, ms: 8000, html: `<span class="sms">${ic('msg')}<span><b>Bashur</b>${esc(t('smsMsg'))}<b dir="ltr" class="ltr code">${lg.code}</b></span></span>` }), 700);
}
function verifyOtp() {
  const digits = [...document.querySelectorAll('.otp-i')].map(i => i.value).join('');
  if (digits.length < 4) return;
  const lg = state.login;
  if (digits === lg.code) {
    const existing = LS.get('accounts', {})[lg.phone];
    state.user = existing || { phone: lg.phone, family: [] };
    saveUser();
    $('#toast').classList.remove('show');
    if (state.user.name) finishLogin(); else { lg.step = 'profile'; render(); }
  } else {
    $('#otp-err').hidden = false;
    document.querySelectorAll('.otp-i').forEach(i => { i.value = ''; i.classList.add('shake'); });
    setTimeout(() => document.querySelectorAll('.otp-i').forEach(i => i.classList.remove('shake')), 400);
    $('[data-otp="0"]').focus();
  }
}
function persistAccount() {
  if (!state.user?.phone) return;
  const acc = LS.get('accounts', {}); acc[state.user.phone] = state.user; LS.set('accounts', acc);
}
function finishLogin() {
  persistAccount();
  const next = state.login?.next;
  state.login = null;
  toast(`${t('hello')} ${firstName()} 👋`);
  location.replace('#/' + (next || ''));
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act],[data-filter],[data-sfilter],[data-day],[data-slot],[data-who],[data-setlang],[data-staff],[data-pick],[data-gender],[data-rel],[data-blood],[data-star],[data-note]');
  if (!el) { if (e.target.id === 'backdrop') closeSheet(); return; }
  const act = el.dataset.act;
  const keepNote = () => { if (state.draft && $('#i-note')) state.draft.note = $('#i-note').value; };

  if (el.dataset.pick) {
    state.lang = el.dataset.pick; LS.set('lang', state.lang); LS.set('onboarded', true);
    if (location.hash && location.hash !== '#/') location.hash = '#/'; else render();
    return;
  }
  if (el.dataset.setlang) { state.lang = el.dataset.setlang; LS.set('lang', state.lang); closeSheet(); render(true); return; }
  if (el.dataset.filter) { state.doctorFilter = el.dataset.filter; render(true); return; }
  if (el.dataset.sfilter) { state.staffFilter = el.dataset.sfilter; render(true); return; }
  if (el.dataset.day) { keepNote(); state.draft.date = el.dataset.day; state.draft.time = null; render(true); return; }
  if (el.dataset.slot) { keepNote(); state.draft.time = el.dataset.slot; render(true); return; }
  if (el.dataset.who) { keepNote(); state.draft.who = el.dataset.who; render(true); return; }
  if (el.dataset.gender) {
    state.user = state.user || {};
    if ($('#i-name')) state.user.name = $('#i-name').value;
    if ($('#i-birth')) state.user.birthYear = $('#i-birth').value;
    state.user.gender = el.dataset.gender; render(true); return;
  }
  if (el.dataset.rel || el.dataset.blood) { el.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); return; }
  if (el.dataset.star) {
    const n = Number(el.dataset.star);
    const wrap = el.closest('.stars');
    wrap.querySelectorAll('.st').forEach((s, i) => s.classList.toggle('on', i < n));
    wrap.dataset.val = n;
    $('[data-act="sendRate"]').disabled = false; return;
  }
  if (el.dataset.note) { const n = state.notes.find(x => x.id === el.dataset.note); if (n && !n.read) { n.read = true; saveNotes(); } return; }
  if (el.dataset.staff) {
    const b = state.bookings.find(x => x.ref === el.dataset.ref);
    if (b) {
      b.status = el.dataset.staff; saveBookings();
      if (b.status === 'confirmed') pushNote('confirmed', { ref: b.ref });
      if (b.status === 'cancelled') pushNote('cancelled', { ref: b.ref });
      if (b.status === 'arrived') pushNote('rate', { ref: b.ref });
      toast(t('staffNotified') + ' 🔔');
      render(true);
    }
    return;
  }

  switch (act) {
    case 'back':
      if (navStack.length > 1) history.back(); else location.hash = '#/';
      break;
    case 'theme': state.theme = state.theme === 'dark' ? 'light' : 'dark'; LS.set('theme', state.theme); render(true); break;
    case 'lang': langSheet(); break;
    case 'close': closeSheet(); break;
    case 'emergency':
      openSheet(`<h3>${esc(t('emergencyQ'))}</h3><p class="muted">${esc(t('emergencySub'))}</p>
        <a class="btn btn-block mt12" style="background:var(--danger);color:#fff" href="${telHref(HOSPITAL.phones[0])}">${ic('phone')}<span dir="ltr" class="ltr">${HOSPITAL.phones[0]}</span></a>
        ${HOSPITAL.phones.slice(1).map(p => `<a class="btn btn-soft btn-block mt8" href="${telHref(p)}">${ic('phone')}<span dir="ltr" class="ltr">${p}</span></a>`).join('')}
        <button class="btn btn-block mt8" data-act="close">${esc(t('close'))}</button>`);
      break;
    case 'notify':
      if (!state.notify.includes(el.dataset.id)) { state.notify.push(el.dataset.id); LS.set('notify', state.notify); }
      toast(t('notifySaved')); render(true); break;
    case 'install':
      if (deferredPrompt) {
        const p = deferredPrompt; deferredPrompt = null;
        p.prompt(); p.userChoice.then(c => { if (c.outcome === 'accepted') toast(t('installed')); render(true); }).catch(() => {});
      } else {
        const steps = isIOS ? [['share', t('iosStep1')], ['calPlus', t('iosStep2')]] : [['dots', t('andStep1')], ['download', t('andStep2')]];
        openSheet(`<h3>${esc(t('installHow'))}</h3><p class="muted small">${esc(t('installSub'))}</p>
          ${steps.map(([i, txt], n) => `<div class="opt"><span class="step-n">${n + 1}</span><span class="grow">${esc(txt)}</span>${ic(i)}</div>`).join('')}
          <button class="btn btn-primary btn-block mt16" data-act="close">${esc(t('gotIt'))}</button>`);
      }
      break;
    case 'installClose':
      try { sessionStorage.setItem('bmc_install_x', '1'); } catch {}
      document.querySelector('.install-bar')?.remove(); break;

    /* login */
    case 'sendCode': {
      const p = normPhone($('#i-phone').value);
      if (!p) { $('#f-phone').classList.add('err'); $('#i-phone').focus(); return; }
      state.login.phone = p; state.login.step = 'code'; sendCode(); render(); break;
    }
    case 'resend': sendCode(); break;
    case 'changeNum': state.login.step = 'phone'; render(); break;
    case 'saveProfile': {
      const name = $('#i-name').value.trim(); const by = Number($('#i-birth').value);
      const yNow = new Date().getFullYear();
      const okName = name.length >= 3, okBy = by > 1900 && by <= yNow;
      $('#f-name').classList.toggle('err', !okName);
      $('#f-birth').classList.toggle('err', !okBy);
      if (!okName || !okBy) return;
      Object.assign(state.user, { name, birthYear: by, gender: state.user.gender || '' });
      saveUser(); finishLogin(); break;
    }
    case 'logout':
      openSheet(`<h3>${esc(t('logoutQ'))}</h3><button class="btn btn-danger btn-block mt16" data-act="logoutYes">${esc(t('logout'))}</button><button class="btn btn-soft btn-block mt8" data-act="close">${esc(t('keep'))}</button>`);
      break;
    case 'logoutYes': persistAccount(); state.user = null; LS.del('user'); closeSheet(); render(); break;

    /* account */
    case 'addMember':
      if (!loggedIn()) { location.hash = '#/login'; return; }
      keepNote(); memberSheet(); break;
    case 'saveMember': {
      const name = $('#m-name').value.trim(); const by = Number($('#m-birth').value);
      const rel = $('#sheet [data-rel].on')?.dataset.rel || 'other';
      const byOk = !$('#m-birth').value || (by > 1900 && by <= new Date().getFullYear());
      $('#f-mname').classList.toggle('err', name.length < 2);
      $('#f-mbirth').classList.toggle('err', !byOk);
      if (name.length < 2 || !byOk) return;
      const m = { id: 'f' + Date.now().toString(36), name, rel, birthYear: by || '' };
      state.user.family = [...(state.user.family || []), m]; saveUser(); persistAccount();
      if (state.draft) state.draft.who = m.id;
      closeSheet(); toast(t('saved')); render(true); break;
    }
    case 'delMember':
      state.user.family = (state.user.family || []).filter(f => f.id !== el.dataset.id); saveUser(); persistAccount(); render(true); break;
    case 'editMed': medSheet(); break;
    case 'saveMed': {
      const bl = $('#sheet [data-blood].on')?.dataset.blood;
      state.user.blood = bl && bl !== '?' ? bl : '';
      state.user.allergies = $('#m-all').value.trim();
      state.user.conditions = $('#m-cond').value.trim();
      saveUser(); persistAccount(); closeSheet(); toast(t('saved')); render(true); break;
    }
    case 'toggleNotif':
      if (!('Notification' in window)) return;
      if (Notification.permission === 'default') Notification.requestPermission().then(() => { if (state.user) { state.user.notifOff = false; saveUser(); } render(true); });
      else if (Notification.permission === 'granted' && state.user) { state.user.notifOff = !state.user.notifOff; saveUser(); render(true); }
      else toast(t('notifBlocked'));
      break;
    case 'allowNotif':
      closeSheet();
      Notification.requestPermission().then(() => render(true));
      break;
    case 'readAll': state.notes.forEach(n => { n.read = true; }); saveNotes(); render(true); break;

    /* booking */
    case 'confirm': {
      const dr = state.draft; const u = state.user;
      if (!dr || !dr.date || !dr.time) return;
      if (takenSlots(dr.doctorId, dr.date).includes(dr.time)) { dr.time = null; render(true); return; }
      const who = patientsList().find(p => p.id === dr.who) || patientsList()[0];
      const b = {
        ref: newRef(), doctorId: dr.doctorId, date: dr.date, time: dr.time,
        patient: who.name, patientId: who.id, age: ageOf(who.birthYear), owner: u.phone,
        phone: fmtPhone(u.phone), note: ($('#i-note')?.value || '').trim(),
        blood: who.id === 'me' ? u.blood || '' : '', allergies: who.id === 'me' ? u.allergies || '' : '',
        status: 'pending', created: Date.now(),
      };
      state.bookings.push(b); saveBookings();
      pushNote('booked', { ref: b.ref }, { system: false });
      state.draft = null;
      location.replace('#/done/' + encodeURIComponent(b.ref));
      notifAsk();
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
    case 'rate': rateSheet(el.dataset.ref); break;
    case 'sendRate': {
      const b = state.bookings.find(x => x.ref === el.dataset.ref);
      const v = Number($('#sheet .stars').dataset.val || 0);
      if (b && v) { b.rating = v; b.comment = $('#r-comment').value.trim(); saveBookings(); }
      closeSheet(); toast(t('thanksRate') + ' ⭐'); render(true); break;
    }
  }
});

document.addEventListener('input', e => {
  const tg = e.target;
  if (tg.id === 'q') { state.query = tg.value; $('#qres').innerHTML = searchResults(state.query); }
  if (tg.closest('.field.err')) tg.closest('.field.err').classList.remove('err');
  if (tg.classList.contains('otp-i')) {
    const v = tg.value.replace(/\D/g, '');
    if ($('#otp-err')) $('#otp-err').hidden = true;
    if (v.length > 1) { // pasted / autofilled full code
      const boxes = [...document.querySelectorAll('.otp-i')];
      v.slice(0, 4).split('').forEach((ch, i) => { if (boxes[i]) boxes[i].value = ch; });
      verifyOtp(); return;
    }
    tg.value = v;
    if (v) { const nx = document.querySelector(`[data-otp="${Number(tg.dataset.otp) + 1}"]`); if (nx) nx.focus(); else verifyOtp(); }
  }
  if (tg.id === 'i-phone' && state.login) state.login.phone = tg.value;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
  if (e.key === 'Backspace' && e.target.classList?.contains('otp-i') && !e.target.value) {
    const pv = document.querySelector(`[data-otp="${Number(e.target.dataset.otp) - 1}"]`); if (pv) { pv.focus(); pv.value = ''; }
  }
  if (e.key === 'Enter' && e.target.id === 'i-phone') document.querySelector('[data-act="sendCode"]')?.click();
});

const navStack = [];
window.addEventListener('hashchange', () => { navStack.push(location.hash); closeSheet(); render(); });
// Staff view in another tab / device updates live
window.addEventListener('storage', e => {
  if (e.key === 'bmc_bookings') state.bookings = LS.get('bookings', []);
  else if (e.key === 'bmc_notes') state.notes = LS.get('notes', []);
  else if (e.key === 'bmc_user') state.user = LS.get('user', null);
  else return;
  render(true);
});
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
window.addEventListener('appinstalled', () => { deferredPrompt = null; toast(t('installed')); render(true); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if ($('#sheet').hidden && !document.activeElement?.matches('input,textarea')) render(true);
});

navStack.push(location.hash);
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
})();
