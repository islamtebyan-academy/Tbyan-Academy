import Image from 'next/image';
import Link from '@/components/ui/PublicLink';
import { localePath } from '@/lib/seo';

// Existing faculty profiles; this compact badge is only mounted by campaign routes.
const teachers = {
  quran: {
    slug: 'ahmed-yahya-zakaria',
    languages: { en: 'Arabic, English, French', ar: 'العربية، الإنجليزية، الفرنسية', fr: 'Arabe, anglais, français' },
    image: '/images/teacher_ahmed_yahya.webp',
    en: { name: 'Sheikh Ahmed Yahya Zakaria', specialty: 'Quran & Arabic · Al-Azhar' },
    ar: { name: 'الشيخ أحمد يحيى زكريا', specialty: 'القرآن والعربية · جامعة الأزهر' },
    fr: { name: 'Cheikh Ahmed Yahya Zakaria', specialty: 'Coran et arabe · Al-Azhar' },
  },
  islamic: {
    slug: 'mohamed-badr',
    languages: { en: 'Arabic, English', ar: 'العربية، الإنجليزية', fr: 'Arabe, anglais' },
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
      <Image src={teacher.image} alt={copy.name + " — " + copy.specialty} width={96} height={96} sizes="96px" loading="eager" className="size-24 shrink-0 rounded-xl border border-[#D4A843]/50 object-cover object-top" />
      <div className="min-w-0">
        <p className="text-sm lg:text-base font-semibold leading-snug">{copy.name}</p>
        <p className="text-xs lg:text-sm leading-snug text-[#E9C66C]">{copy.specialty}</p>
        <p className="text-xs lg:text-sm leading-snug">{teacher.languages[language]}</p>
        <Link href={localePath(language, '/teachers/' + teacher.slug)} prefetch={false}
          className="inline-flex min-h-6 items-center text-sm font-semibold text-[#E9C66C] underline underline-offset-4 hover:text-white">
          {language === 'ar' ? 'الملف الشخصي' : language === 'fr' ? 'Voir le profil' : 'View profile'}
        </Link>
      </div>
    </div>
  );
}
