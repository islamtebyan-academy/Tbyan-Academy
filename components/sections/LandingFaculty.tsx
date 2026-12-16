import Image from 'next/image';
import Link from '@/components/ui/PublicLink';
import { localePath } from '@/lib/seo';
import { pageText, teacherKeys } from '@/lib/public-content';
import { resolveOptimizedImage } from '@/lib/images';
import { scholarsDataFallback } from '@/lib/faculty-fallback';

type Locale = 'ar' | 'en' | 'fr';
type Track = 'quran' | 'arabic' | 'islamic';

const faculty = {
  quran: { index: 1, slug: 'ahmed-yahya-zakaria', image: '/images/teacher_ahmed_yahya.webp' },
  arabic: { index: 3, slug: 'hamada-attia-nady', image: '/images/teacher_hamada_attia.webp' },
  islamic: { index: 2, slug: 'mohamed-badr', image: '/images/teacher_mohamed_badr.webp' },
} as const;

export default async function LandingFaculty({ loc, track }: { loc: Locale; track: Track }) {
  const { index, slug, image } = faculty[track];
  const fallback = scholarsDataFallback[slug][loc];
  const settings = await pageText(teacherKeys(index).filter(key => !key.endsWith('_bio') && !key.endsWith('_languages') && !key.endsWith('_title')), loc);
  const value = (field: string, defaultValue: string) => settings[`teacher${index}_${field}`]?.[loc] || defaultValue;
  const name = value('name', fallback.name);
  return (
    <Link href={localePath(loc, '/teachers/' + slug)} prefetch={false}
      className={`mt-3 mx-auto lg:mx-0 flex max-w-xl items-center gap-3 rounded-2xl border border-[#D4A843]/30 bg-white/[0.06] p-2.5 text-start text-[#FDFAF3] transition-colors hover:border-[#D4A843]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C66C] ${loc === 'ar' ? 'font-cairo' : 'font-dm'}`}>
      <Image src={resolveOptimizedImage(value('image', ''), image)} alt={name} width={64} height={64}
        sizes="64px" loading="eager" quality={65} className="h-16 w-16 shrink-0 rounded-xl object-cover object-top" />
      <div className="min-w-0 space-y-0.5">
        <p className="text-sm font-bold leading-snug text-[#E9C66C]">{name}</p>
        <p className="text-xs sm:text-sm leading-snug">{value('specialty', fallback.specialty)}</p>
        <p className="text-xs leading-snug text-[#FDFAF3]/85">{value('education', fallback.education)}</p>
      </div>
    </Link>
  );
}
