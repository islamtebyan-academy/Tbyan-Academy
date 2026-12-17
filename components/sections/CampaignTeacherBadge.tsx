import Image from 'next/image';

// Existing faculty profiles; this compact badge is only mounted by campaign routes.
const teachers = {
  quran: {
    image: '/images/teacher_ahmed_yahya.webp',
    en: { name: 'Sheikh Ahmed Yahya Zakaria', specialty: 'Quran & Arabic · Al-Azhar' },
    ar: { name: 'الشيخ أحمد يحيى زكريا', specialty: 'القرآن والعربية · جامعة الأزهر' },
    fr: { name: 'Cheikh Ahmed Yahya Zakaria', specialty: 'Coran et arabe · Al-Azhar' },
  },
  islamic: {
    image: '/images/teacher_mohamed_badr.webp',
    en: { name: 'Sheikh Mohamed Badr', specialty: 'Islamic Sciences · Al-Azhar' },
    ar: { name: 'الشيخ محمد بدر عبد المرضي حسين', specialty: 'العلوم الشرعية · جامعة الأزهر' },
    fr: { name: 'Cheikh Mohamed Badr', specialty: 'Sciences islamiques · Al-Azhar' },
  },
} as const;

export default function CampaignTeacherBadge({ locale, islamic = false }: { locale: string; islamic?: boolean }) {
  const language = locale === 'ar' ? 'ar' : locale === 'fr' ? 'fr' : 'en';
  const teacher = teachers[islamic ? 'islamic' : 'quran'];
  const copy = teacher[language];
  return (
    <div className={`inline-flex max-w-full items-center gap-2.5 lg:gap-3 rounded-2xl border border-[#D4A843]/35 bg-[#122038] px-2.5 py-2 lg:px-4 lg:py-3 text-start text-[#FDFAF3] ${language === 'ar' ? 'font-cairo' : 'font-dm'}`}>
      <Image src={teacher.image} alt="" width={56} height={56} sizes="(min-width: 1024px) 56px, (min-width: 768px) 44px, 52px" loading="eager" className="h-[52px] w-[52px] md:h-11 md:w-11 lg:h-14 lg:w-14 shrink-0 rounded-full border border-[#D4A843]/50 object-cover object-top" />
      <div className="min-w-0">
        <p className="text-sm lg:text-base font-semibold leading-snug">{copy.name}</p>
        <p className="text-xs lg:text-sm leading-snug text-[#E9C66C]">{copy.specialty}</p>
      </div>
    </div>
  );
}
