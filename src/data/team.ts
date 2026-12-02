export interface ViaaraTeamMember {
  id: string;
  photo: string;
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  description: { ar: string; en: string };
}

export const VIAARA_TEAM: ViaaraTeamMember[] = [
  {
    id: 'yasser-elfassi',
    photo: '/team/yasser-elfassi.webp',
    name: { ar: 'ياسر الفاسي', en: 'Yasser ElFassi' },
    role: { ar: 'الرئيس التنفيذي والمؤسس', en: 'CEO & Founder' },
    description: {
      ar: 'مستثمر عقاري ذو خبرة ومؤسس صاحب رؤية، يقود رؤية الشركة ونموها.',
      en: "A seasoned real estate investor and visionary founder, leading the company's vision and growth.",
    },
  },
  {
    id: 'amr-hossam',
    photo: '/team/amr-hossam.webp',
    name: { ar: 'عمرو حسام', en: 'Amr Hossam' },
    role: { ar: 'مهندس تطبيقات الموبايل', en: 'Mobile Engineer' },
    description: {
      ar: 'مهندس موبايل محترف، متميز في تطوير تطبيقات موبايل عالية الجودة.',
      en: 'A proficient mobile engineer who excels at developing high-quality mobile applications.',
    },
  },
  {
    id: 'abdelrahman-tarek',
    photo: '/team/abdelrahman-tarek.webp',
    name: { ar: 'عبدالرحمن طارق', en: 'Abdelrahman Tarek' },
    role: { ar: 'مصمم UI/UX', en: 'UI/UX Designer' },
    description: {
      ar: 'مصمم UI/UX وجرافيك متفانٍ، يصنع واجهات وتصاميم واضحة وسهلة الاستخدام.',
      en: 'A dedicated UI/UX and graphic designer crafting clear, user-friendly interfaces and visuals.',
    },
  },
  {
    id: 'ahmed-ali',
    photo: '/team/ahmed-ali.webp',
    name: { ar: 'أحمد علي', en: 'Ahmed Ali' },
    role: { ar: 'مهندس Backend', en: 'Backend Engineer' },
    description: {
      ar: 'مهندس Backend ماهر، يركز على بناء معمارية قوية وخدمات موثوقة تدعم منتجاتنا.',
      en: 'A skilled backend engineer focused on solid architecture and reliable services behind our products.',
    },
  },
  {
    id: 'abdaulluh-essam',
    photo: '/team/abdaulluh-essam.webp',
    name: { ar: 'عبدالله عصام', en: 'Abdalluh Essam' },
    role: { ar: 'المدير التقني والمؤسس', en: 'CTO & Founder' },
    description: {
      ar: 'مؤسس والمدير التقني، يقود الرؤية التقنية والهندسة وراء منتجاتنا.',
      en: 'Founder and CTO, leading the technology vision and engineering behind our products.',
    },
  },
  {
    id: 'mohamed-reda',
    photo: '/team/mohamed-reda.webp',
    name: { ar: 'محمد رضا', en: 'Mohamed Reda' },
    role: { ar: 'مطور Frontend', en: 'Frontend Developer' },
    description: {
      ar: 'مطور Frontend خبير، مكرّس لبناء واجهات سريعة ومصقولة.',
      en: 'An expert frontend developer dedicated to creating fast, polished user interfaces.',
    },
  },
];
