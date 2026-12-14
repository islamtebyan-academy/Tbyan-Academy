'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import React, { useRef } from 'react';
import Link from '@/components/ui/PublicLink';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Award,
  BookOpen,
  Shield,
  GraduationCap,
  Briefcase,
  Languages,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ScrollText,
  Clock,
} from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { CalendarCheckSvg } from '@/components/ui/AcademyIcons';
import { resolveOptimizedImage } from '@/lib/images';
import { localePath } from '@/lib/seo';

// Animations matching the institutional About page rhythm
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

interface TeacherProfileClientProps {
  settings: Record<string, Record<string, string> | undefined>;
  locale: string;
  slug: string;
}

// Complete fallback defaults mapping directly from original hardcoded values
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const FALLBACK_DEFAULTS: Record<string, Record<string, any>> = {
  'ahmed-yahya-zakaria': {
    index: 1,
    ar: {
      name: 'الشيخ أحمد يحيى زكريا',
      title: 'معلم القرآن الكريم واللغة العربية لغير الناطقين بها',
      education: 'ليسانس أصول الدين من جامعة الأزهر الشريف',
      specialty: 'تعليم القرآن، أحكام التجويد، واللغة العربية الفصحى',
      languages: 'العربية (اللغة الأم)، الإنجليزية (جيد جداً)، الفرنسية (جيد)، التركية (جيد)',
      bio: 'معلم قرآن كريم ولغة عربية لغير الناطقين بها، يسعى إلى تقديم تعليم متميز يجمع بين الأصالة والوسائل التعليمية الحديثة. يمتلك خبرة واسعة في التدريس والتعليم عبر الإنترنت، ويعمل بشغف لتطوير مهارات الطلاب ومساعدتهم على تحقيق أهدافهم اللغوية والدينية في بيئة تعليمية تفاعلية وممتعة.',
      ijazas: [
        'إجازة برواية حفص عن عاصم بالسند المتصل من فضيلة الشيخ نبيل محمد علي.',
        'إجازة قرآنية معتمدة من فضيلة الشيخ سيد بعبولة.'
      ],
      qualifications: [
        'ليسانس من كلية أصول الدين - جامعة الأزهر الشريف بالقاهرة.',
        'دورات متخصصة في طرق تعليم اللغة العربية لغير الناطقين بها.',
        'دورات تدريبية متقدمة في مجالات التعليم الإلكتروني وإدارة الصفوف الافتراضية.'
      ],
      experiences: [
        'خبرة عملية تزيد عن خمس سنوات في تدريس اللغة العربية والقرآن الكريم والدراسات الإسلامية عبر الإنترنت.',
        'تدريب وتوجيه الطلاب من مختلف الأعمار والجنسيات والخلفيات الثقافية.',
        'إعداد وتطوير مناهج مخصصة للطلاب الناطقين بغير العربية لتسهيل الفهم والتحصيل.',
        'تبسيط أحكام التجويد للطلاب وتطبيقها العملي أثناء التلاوة بأساليب شيقة.'
      ],
      skills: [
        'تصميم الخطط والبرامج التعليمية الفردية',
        'إدارة الفصول الافتراضية بمهارة عبر Zoom وGoogle Meet',
        'استخدام برامج Microsoft Office والوسائط التفاعلية في التعليم',
        'التواصل التربوي الفعال مع الطلاب وأولياء الأمور'
      ]
    },
    en: {
      name: 'Sheikh Ahmed Yahya Zakaria',
      title: 'Instructor of Quranic Recitation & Arabic for Non-Native Speakers',
      education: 'Bachelor in Usul al-Din, Al-Azhar University',
      specialty: 'Quranic Recitation, Tajweed Rules, & Classical Arabic',
      languages: 'Arabic (Native), English (Very Good), French (Good), Turkish (Good)',
      bio: 'A dedicated educator specializing in Quranic studies and classical Arabic for non-Arabic speakers. He blends traditional methodology with modern interactive tools to foster deep comprehension. Ahmed holds multiple Ijazas and aims to guide students toward their linguistic and spiritual goals in an engaging, supportive environment.',
      ijazas: [
        'Verified Quranic Recitation Ijaza (Hafs \'an \'Asim) with connected Isnad from Sheikh Nabil Muhammad Ali.',
        'Quranic Recitation Ijaza from Sheikh Sayyid Babola.'
      ],
      qualifications: [
        'Bachelor\'s Degree in Usul al-Din (Fundamentals of Religion) from Al-Azhar University, Cairo.',
        'Specialized qualifications in Arabic as a Second Language (ASL) instruction.',
        'Certified online education and virtual learning environments management trainer.'
      ],
      experiences: [
        'Over 5 years of online teaching experience in Arabic, Quranic sciences, and Islamic studies.',
        'Mentored students of various age groups and nationalities, crafting customized lesson plans.',
        'Developed tailored curricula for non-Arabic speakers to facilitate smooth language acquisition.',
        'Taught Tajweed rules through interactive, practical, and highly simplified methodologies.'
      ],
      skills: [
        'Custom Curriculum Engineering & Progress Tracking',
        'Interactive Classroom Management (Zoom, Google Meet)',
        'Educational Content Design & Microsoft Office Applications',
        'Effective Parent-Student Pedagogical Communication'
      ]
    },
    fr: {
      name: 'Cheikh Ahmed Yahya Zakaria',
      title: 'Enseignant du Saint Coran et de la Langue Arabe pour les Non-Arabophones',
      education: 'Licence en Oussoul al-Din, Université d\'Al-Azhar',
      specialty: 'Récitation du Coran, Règles de Tajwid & Arabe Classique',
      languages: 'Arabe (Maternelle), Anglais (Très bon niveau), Français (Bien), Turc (Bien)',
      bio: 'Enseignant dévoué du Coran et de la langue arabe pour les non-arabophones, Ahmed s\'efforce d\'offrir un enseignement d\'excellence alliant authenticité traditionnelle et outils modernes. Il met à profit son expertise pédagogique pour aider les étudiants à atteindre leurs objectifs linguistiques et spirituels dans un cadre interactif et stimulant.',
      ijazas: [
        'Ijaza de récitation coranique (Hafs \'an \'Asim) avec Isnad connecté du Cheikh Nabil Muhammad Ali.',
        'Ijaza coranique validée par le Cheikh Sayyid Babola.'
      ],
      qualifications: [
        'Licence de la Faculté d\'Oussoul al-Din (Fondements de la Religion), Université d\'Al-Azhar, Le Caire.',
        'Formations spécialisées dans les méthodes d\'enseignement de l\'arabe langue étrangère.',
        'Certifications en administration de classes virtuelles et pédagogie interactive en ligne.'
      ],
      experiences: [
        'Plus de 5 ans d\'enseignement en ligne de l\'arabe classique, du Coran et des sciences de la Shariah.',
        'Accompagnement d\'élèves de divers âges et nationalités avec des programmes personnalisés.',
        'Développement de supports pédagogiques simplifiés pour les apprenants non-arabophones.',
        'Enseignement des règles de Tajwid par des méthodes actives et interactives.'
      ],
      skills: [
        'Conception de programmes académiques personnalisés',
        'Maîtrise des classes numériques (Zoom, Google Meet)',
        'Création de supports éducatifs multimédias',
        'Communication interculturelle efficace avec les élèves et parents'
      ]
    }
  },
  'mohamed-badr': {
    index: 2,
    ar: {
      name: 'الشيخ محمد بدر عبد المرضي حسين',
      title: 'واعظ بالأزهر الشريف ومدرس العلوم الشرعية واللغوية',
      education: 'ماجستير التفسير وعلوم القرآن، كلية أصول الدين بجامعة الأزهر',
      specialty: 'تفسير القرآن الكريم، الفقه المالكي، واللغة العربية',
      languages: 'العربية (اللغة الأم)، الإنجليزية (أساسي)',
      bio: 'واعظ وباحث أزهري متخصص في التفسير وعلوم القرآن والفقه المالكي. يجمع في تدريسه بين أصالة المنهج الأزهري القائم على حفظ المتون وضبط الشروح، وبين أساليب التقديم الحديثة عبر الإعلام والمواقع الرقمية. يسعى لنشر الفكر الديني الوسطي المعتدل وخدمة طلاب العلم في مشارق الأرض ومغاربها.',
      ijazas: [
        'إجازة بالقرآن الكريم بالقراءات المتواترة (ورش عن نافع، حفص عن عاصم، وشعبة عن عاصم) بالسند المتصل إلى رسول الله ﷺ.',
        'إجازات علمية مسندة في تدريس وقراءة متون النحو والصرف والبلاغة والمنطق والفقه المالكي والعقيدة.'
      ],
      qualifications: [
        'ماجستير في التفسير وعلوم القرآن - كلية أصول الدين بالقاهرة (عنوان الرسالة: "علم المناسبات وأثره في تفسير المنار للشيخ محمد رشيد رضا - دراسة تطبيقية مقارنة").',
        'ليسانس أصول الدين من جامعة الأزهر الشريف.'
      ],
      experiences: [
        'مدرس للغة العربية والفقه المالكي والمنطق بالجامع الأزهر الشريف وأروقته العلمية.',
        'واعظ رسمي بالأزهر الشريف ووزارة الأوقاف لنشر الوعي الديني والمنهج الوسطي المعتدل.',
        'لقاءات تلفزيونية متعددة (منها برنامج "جوهر الإسلام" على قناة الناس).',
        'تأسيس وإدارة قناة يوتيوب "محمد بدر المالكي" لتدريس أمهات الكتب والشروحات العلمية لطلاب العلم عالمياً.'
      ],
      skills: [
        'تحفيظ القرآن الكريم وتجويده بالقراءات المتواترة بالرواية والسند',
        'تدريس الفقه المالكي وأصوله للطلاب المبتدئين والمتقدمين',
        'تدريس النحو والصرف والبلاغة القديمة والمنطق والعقيدة',
        'إعداد وتقديم المحتوى الإعلامي والدعوي المرئي الهادف'
      ],
      scholarlyTextTitle: 'أبرز المتون والكتب التي يدرسها الشيخ',
      scholarlyTexts: [
        'العلوم العربية: الآجرومية، الأزهرية، تنقيح الأزهرية، قطر الندى، شذور الذهب، ألفية ابن مالك، لامية الأفعال، شذا العرف، اللؤلؤ المكنون في البلاغة.',
        'الفقه المالكي: متن الأخضري، العشماوية، العزية، نظم ابن عاشر، الرسالة لابن أبي زيد القيرواني، أقرب المسالك، أسهل المسالك.',
        'العقيدة والمنطق: عقيدة العوام، السنوسية، جوهرة التوحيد، الخريدة البهية، السلم المنورق في المنطق، إيساغوجي.'
      ]
    },
    en: {
      name: 'Sheikh Mohamed Badr',
      title: 'Al-Azhar Emissary & Instructor of Islamic Sciences & Arabic',
      education: 'MA in Tafsir, Faculty of Usul al-Din, Al-Azhar University',
      specialty: 'Tafsir (Exegesis), Maliki Fiqh, & Arabic Sciences',
      languages: 'Arabic (Native), English (Basic)',
      bio: 'A scholarly Al-Azhar preacher and researcher specializing in Quranic exegesis and Maliki jurisprudence. Sheikh Mohamed combines the rigor of the traditional Azhari method—focused on memorization of classical texts and precise textual commentary—with modern media outreach, advocating for moderate Islamic teachings globally.',
      ijazas: [
        'Connected chain (Isnad) to the Prophet ﷺ in multiple Qira\'at (Warsh \'an Nafi\', Hafs \'an \'Asim, Shu\'bah \'an \'Asim).',
        'Verified scholarly Ijazat to transmit and teach major classical texts in Arabic grammar, rhetoric, logic, theology, and law.'
      ],
      qualifications: [
        'Master’s Degree (MA) in Tafsir & Quranic Sciences, Faculty of Usul al-Din, Al-Azhar University, Cairo (Thesis: "The Science of Occasions & Its Impact on Al-Manar Tafsir").',
        'Bachelor\'s Degree in Usul al-Din from Al-Azhar University.'
      ],
      experiences: [
        'Instructor of Arabic grammar, Maliki jurisprudence, and logic at the Grand Al-Azhar Mosque circles.',
        'Official Al-Azhar preacher promoting moderate and balanced Islamic guidance.',
        'Featured guest on national television programs (Al-Nas TV) discussing contemporary Islamic affairs.',
        'Founder of "Mohamed Badr Al-Maliki" YouTube channel, delivering free classical video lectures globally.'
      ],
      skills: [
        'Teaching Quranic memorization and Tajweed in canonical Qira\'at',
        'Traditional instruction of Maliki jurisprudence from primary to advanced texts',
        'Teaching classical Arabic linguistics, logic (Mantiq), and theology (Aqidah)',
        'Content production and broadcasting for television and digital media'
      ],
      scholarlyTextTitle: 'Key Classical Manuals & Treatises Taught',
      scholarlyTexts: [
        'Arabic Grammar & Linguistics: Al-Ajrumiyyah, Al-Azhariyyah, Qatr al-Nada, Alfiyyah Ibn Malik, Lamiyat al-Af\'al, Shadha al-\'Arf.',
        'Maliki Fiqh (Law): Al-Akhdari, Al-Ashmawiya, Al-\'Iziyyah, Matn Ibn Ashir, Al-Risalah of Ibn Abi Zayd, Aqrab al-Masalik.',
        'Theology & Logic: Aqidat al-\'Awwam, Al-Sanusiyyah, Jawharat al-Tawhid, Al-Sullam al-Munawraq in Logic, Isagoge.'
      ]
    },
    fr: {
      name: 'Cheikh Mohamed Badr',
      title: 'Prédicateur d\'Al-Azhar & Enseignant des Sciences Islamiques et de l\'Arabe',
      education: 'Master en Tafsir, Université d\'Al-Azhar, Le Caire',
      specialty: 'Tafsir (Exégèse), Fiqh Malékite & Logique',
      languages: 'Arabe (Maternelle), Anglais (Basique)',
      bio: 'Prédicateur et chercheur d\'Al-Azhar, spécialisé dans l\'exégèse coranique et le droit malékite. Le Cheikh Mohamed allie la rigueur de la méthode traditionnelle d\'Al-Azhar—basée sur l\'apprentissage par cœur des textes de référence et leur explication minutieuse—à une pédagogie active pour transmettre un savoir religieux authentique et modéré.',
      ijazas: [
        'Chaîne de transmission (Isnad) remontant au Prophète ﷺ dans les lectures de Warsh, Hafs et Shu\'bah.',
        'Ijazas d\'enseignement dans les traités majeurs de grammaire arabe, rhétorique, logique, jurisprudence malékite et Aqida.'
      ],
      qualifications: [
        'Master en Tafsir et Sciences du Coran, Université d\'Al-Azhar, Le Caire (Mémoire sur "L\'impact de la science des occasions dans le Tafsir Al-Manar").',
        'Licence en Oussoul al-Din de l\'Université d\'Al-Azhar.'
      ],
      experiences: [
        'Enseignant de grammaire arabe, droit malékite et logique dans les cercles d\'études de la Mosquée d\'Al-Azhar.',
        'Prédicateur officiel d\'Al-Azhar pour la diffusion d\'un discours religieux équilibré.',
        'Intervenant télévisé sur des chaînes éducatives (notamment la chaîne Al-Nas).',
        'Fondateur de la chaîne YouTube académique "Mohamed Badr Al-Maliki" pour l\'enseignement du patrimoine islamique.'
      ],
      skills: [
        'Récitation coranique et enseignement du Tajwid selon plusieurs Qira\'at',
        'Enseignement progressif du droit malékite, du niveau débutant à avancé',
        'Explication des traités arabes classiques, de logique et de théologie',
        'Production de contenus éducatifs audiovisuels pour les médias'
      ],
      scholarlyTextTitle: 'Principaux Traités Classiques Enseignés',
      scholarlyTexts: [
        'Grammaire et Linguistique: Al-Ajroumiyyah, Qatr al-Nada, Alfiyyah Ibn Malik, Lamiyat al-Af\'al, Shadha al-\'Arf.',
        'Droit Malékite: Matn Al-Akhdari, Al-Ashmawiya, Al-Risalah d\'Ibn Abi Zayd, Aqrab al-Masalik.',
        'Théologie & Logique: Aqidat al-\'Awwam, Al-Sanusiyyah, Jawharat al-Tawhid, Al-Sullam al-Munawraq, Isagoge.'
      ]
    }
  },
  'hamada-attia-nady': {
    index: 3,
    ar: {
      name: 'د. حمادة عطية نادي',
      title: 'باحث دكتوراه في المناهج وطرق التدريس ومطور الخط العربي',
      education: 'باحث دكتوراه في المناهج وطرق التدريس بجامعة الأزهر',
      specialty: 'المناهج وطرق التدريس، العلوم الشرعية، والخط العربي الكلاسيكي',
      languages: 'العربية (اللغة الأم)، الإنجليزية (جيد)',
      bio: 'باحث دكتوراه ومطور مناهج تعليمية يجمع بين العلوم الشرعية وعلم المناهج التربوية الحديثة. يتميز بخبرته العميقة في تحقيق المخطوطات والتراث العربي الإسلامي، وتصميم النماذج التعليمية التي تيسر دراسة العلوم الإسلامية واللغة العربية، بالإضافة إلى شغفه بتعليم وتحسين الخط العربي كجزء من الهوية الإسلامية.',
      ijazas: [
        'دورة وتأهيل متقدم في تحقيق التراث العربي بمعهد المخطوطات العربية التابع لجامعة الدول العربية والجامع الأزهر.',
        'شهادة إعداد معلمي اللغة العربية للناطقين بغيرها من الجامع الأزهر الشريف.'
      ],
      qualifications: [
        'باحث دكتوراه في المناهج وطرق التدريس بجامعة الأزهر الشريف.',
        'ماجستير المناهج وطرق التدريس.',
        'الدبلوم الخاص (تمهيدي ماجستير) في الإدارة والتخطيط والمناهج التربوية من معهد البحوث والدراسات العربية.',
        'دبلوم الدراسات العليا في التربية من جامعة الأزهر.',
        'ليسانس أصول الدين (تخصص عقيدة وفلسفة) من جامعة الأزهر الشريف.',
        'دبلوم الخط العربي والزخرفة الإسلامية.'
      ],
      experiences: [
        'تحقيق التراث العربي والإشراف العلمي على طبع المخطوطات بعدة دور نشر معتمدة.',
        'مدرس المواد الشرعية واللغة العربية وقواعد الخط العربي.',
        'تطوير وتصميم ونمذجة المناهج والخطط الأكاديمية بمؤسسات شرعية تعليمية رائدة.',
        'باحث شرعي متخصص في إعداد المحتوى الأكاديمي وصياغة المعايير التربوية.'
      ],
      skills: [
        'تطوير وتصميم ونمذجة المناهج الدراسية الشرعية واللغوية',
        'تحقيق المخطوطات الإسلامية وضبط النصوص التراثية',
        'تعليم الخط العربي بكافة أنواعه (النسخ، الرقعة، الديواني، الثلث)',
        'تطبيق نظريات التربية ومناهج التدريس الحديثة'
      ],
      specialSectionTitle: 'نشاط تحقيق التراث والخط العربي',
      specialSectionText: 'يقوم الدكتور حمادة بدمج الفن الإسلامي بالبحث الأكاديمي، حيث يُدرس جماليات الخط العربي كأحد أركان الهوية الإسلامية واللغوية، بجانب عمله الدقيق في إحياء التراث المخطوط وتحقيقه علمياً لإخراجه لطلاب العلم بأعلى درجات الضبط والتحقيق.'
    },
    en: {
      name: 'Dr. Hamada Attia Nady',
      title: 'PhD Researcher in Curriculum & Instruction & Calligrapher',
      education: 'PhD Candidate in Curriculum & Instruction, Al-Azhar University',
      specialty: 'Curriculum & Instruction, Shariah Sciences, and Arabic Calligraphy',
      languages: 'Arabic (Native), English (Good)',
      bio: 'A doctoral researcher and educational designer who bridges Islamic theology with contemporary curriculum development. Specializing in ethical philosophy, pedagogy, and manuscript editing, he is dedicated to building structured learning paths. Hamada is also an accomplished calligrapher, teaching the classical script as an essential pillar of Islamic art and identity.',
      ijazas: [
        'Manuscript Editing & Heritage Preservation credentials from the Institute of Arabic Manuscripts and Al-Azhar Grand Mosque.',
        'Professional Training Certificate in Teaching Arabic to Non-Native Speakers, Al-Azhar Mosque.'
      ],
      qualifications: [
        'PhD Candidate in Curriculum & Instruction, Al-Azhar University, Cairo.',
        'Master’s Degree (MA) in Curriculum and Instruction Methods.',
        'Postgraduate Special Diploma in Educational Administration & Planning, Arab League University.',
        'Postgraduate General Diploma in Education, Al-Azhar University.',
        'Bachelor\'s Degree in Usul al-Din (Creed & Philosophy), Al-Azhar University.',
        'Diploma in Arabic Calligraphy & Islamic Ornamentation.'
      ],
      experiences: [
        'Active manuscript editor and scholarly reviewer for several Islamic publishing houses.',
        'Instructor of Islamic law, Arabic linguistics, and classical Arabic calligraphy.',
        'Senior curriculum developer, designing educational frameworks and modeling systems for modern Islamic schools.',
        'Academic researcher in Shariah education standards and pedagogy.'
      ],
      skills: [
        'Pedagogical Design & Modern Curriculum Modeling',
        'Scholarly Manuscript Editing (Tahqiq) & Heritage Analysis',
        'Classical Arabic Calligraphy Instruction (Naskh, Ruq\'ah, Thuluth, Diwani)',
        'Implementation of Educational Theories & Interactive Learning Methods'
      ],
      specialSectionTitle: 'Heritage Editing & Calligraphy Practice',
      specialSectionText: 'Dr. Hamada integrates Islamic art with academic research. He teaches classical Arabic calligraphy as a vital component of Islamic cultural identity and works on reviving classical manuscripts, ensuring they are edited with the highest academic standards before publication.'
    },
    fr: {
      name: 'Dr. Hamada Attia Nady',
      title: 'Chercheur Doctorant en Didactique & Calligraphe',
      education: 'Doctorant en Didactique et Méthodologies de l\'Enseignement, Université d\'Al-Azhar',
      specialty: 'Didactique, Sciences Islamiques et Calligraphie Arabe',
      languages: 'Arabe (Maternelle), Anglais (Bien)',
      bio: 'Chercheur et concepteur de programmes, Hamada relie la théologie islamique traditionnelle aux théories modernes de l\'éducation. Spécialisé en philosophie morale et didactique, il élabore des structures d\'apprentissage claires. Il également passionné par la calligraphie arabe, qu\'il enseigne comme un art spirituel et un pilier de l\'identité islamique.',
      ijazas: [
        'Certifications en Édition de Manuscrits délivrées par l\'Institut des Manuscrits Arabes et la Grande Mosquée d\'Al-Azhar.',
        'Certificat d\'aptitude à l\'enseignement de l\'arabe langue étrangère de la Mosquée d\'Al-Azhar.'
      ],
      qualifications: [
        'Doctorant en Didactique et Méthodes d\'Enseignement, Université d\'Al-Azhar, Le Caire.',
        'Master en Didactique et Méthodes d\'Enseignement.',
        'Diplôme Spécialisé en Administration Éducative de la Ligue Arabe.',
        'Diplôme Général en Éducation, Université d\'Al-Azhar.',
        'Licence en Oussoul al-Din (Théologie & Philosophie), Université d\'Al-Azhar.',
        'Diplôme d\'État de Calligraphie Arabe et d\'Ornementation Islamique.'
      ],
      experiences: [
        'Éditeur de manuscrits et chercheur auprès de maisons d\'édition arabes réputées.',
        'Enseignant de théologie islamique, de langue arabe et de calligraphie d\'art.',
        'Concepteur de programmes scolaires et modélisateur de parcours d\'apprentissage pour les écoles islamiques.',
        'Chercheur académique en théologie appliquée et éducation morale.'
      ],
      skills: [
        'Ingénierie pédagogique et élaboration de programmes éducatifs',
        'Édition critique de manuscrits islamiques (Tahqiq) et recherche scientifique',
        'Enseignement de la calligraphie classique (Naskh, Ruq\'ah, Diwani, Thuluth)',
        'Application des théories contemporaines de l\'éducation'
      ],
      specialSectionTitle: 'Édition du Patrimoine & Calligraphie Artistique',
      specialSectionText: 'Le Dr Hamada associe la recherche académique à l\'expression artistique. Il enseigne la calligraphie comme un art sacré et une manifestation de l\'identité linguistique, tout en consacrant ses travaux à la préservation et à l\'édition de manuscrits anciens.'
    }
  }
};

export default function TeacherProfileClient({ settings, locale, slug }: TeacherProfileClientProps) {
  const isRtl = locale === 'ar';
  
  // Resolve dynamic fields from DB settings or fallback to standard initial defaults
  const fallbackObj = FALLBACK_DEFAULTS[slug];
  if (!fallbackObj) {
    notFound();
  }

  const idx = fallbackObj.index;
  const fallbackLocale = fallbackObj[locale] || fallbackObj['ar'];

  const getVal = (key: string, defaultVal: string) => {
    return settings[key]?.[locale] || settings[key]?.[locale.toLowerCase()] || defaultVal;
  };

  const name = getVal(`teacher${idx}_name`, fallbackLocale.name);
  const title = getVal(`teacher${idx}_title`, fallbackLocale.title);
  const education = getVal(`teacher${idx}_education`, fallbackLocale.education);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const specialty = getVal(`teacher${idx}_specialty`, fallbackLocale.specialty);
  const languages = getVal(`teacher${idx}_languages`, fallbackLocale.languages);
  const rawImage = getVal(
    `teacher${idx}_image`,
    `/images/teacher_${idx === 1 ? 'ahmed_yahya' : idx === 2 ? 'mohamed_badr' : 'hamada_attia'}.webp`,
  );
  const image = resolveOptimizedImage(rawImage, '/images/teacher_ahmed_yahya.webp');
  const bio = getVal(`teacher${idx}_bio`, fallbackLocale.bio);

  // Helper function to split database lists (newline \n) safely
  const parseList = (key: string, fallbackArr: string[]): string[] => {
    const rawVal = getVal(key, '');
    if (rawVal && rawVal.trim() !== '') {
      return rawVal.split('\n').map((item: string) => item.trim()).filter(Boolean);
    }
    return fallbackArr;
  };

  const ijazas = parseList(`teacher${idx}_ijazas`, fallbackLocale.ijazas);
  const qualifications = parseList(`teacher${idx}_qualifications`, fallbackLocale.qualifications);
  const experiences = parseList(`teacher${idx}_experiences`, fallbackLocale.experiences);
  const skills = parseList(`teacher${idx}_skills`, fallbackLocale.skills);

  // Custom section for teacher 2 (Mohamed Badr)
  const scholarlyTextTitle = idx === 2 ? getVal('teacher2_scholarlyTextTitle', fallbackLocale.scholarlyTextTitle) : '';
  const scholarlyTexts = idx === 2 ? parseList('teacher2_scholarlyTexts', fallbackLocale.scholarlyTexts) : [];

  // Custom section for teacher 3 (Hamada Attia)
  const specialSectionTitle = idx === 3 ? getVal('teacher3_specialSectionTitle', fallbackLocale.specialSectionTitle) : '';
  const specialSectionText = idx === 3 ? getVal('teacher3_specialSectionText', fallbackLocale.specialSectionText) : '';

  const scrollToSection = (sectionId: string) => {
    const container = scrollContainerRef.current;
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (container && window.innerWidth >= 1024) {
      const top = el.offsetTop - container.offsetTop - 16;
      container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const quickTabs = [
    { id: 'cv-bio', label: isRtl ? 'النبذة' : locale === 'fr' ? 'Biographie' : 'Bio' },
    ...(qualifications.length > 0
      ? [{ id: 'cv-qualifications', label: isRtl ? 'المؤهلات' : locale === 'fr' ? 'Diplômes' : 'Education' }]
      : []),
    ...(ijazas.length > 0
      ? [{ id: 'cv-ijazas', label: isRtl ? 'الإجازات' : locale === 'fr' ? 'Ijazat' : 'Ijazat' }]
      : []),
    ...(experiences.length > 0
      ? [{ id: 'cv-experience', label: isRtl ? 'الخبرات' : locale === 'fr' ? 'Expérience' : 'Experience' }]
      : []),
    ...(skills.length > 0
      ? [{ id: 'cv-skills', label: isRtl ? 'المهارات' : locale === 'fr' ? 'Compétences' : 'Skills' }]
      : []),
    { id: 'cv-schedule', label: isRtl ? 'المواعيد' : locale === 'fr' ? 'Horaires' : 'Schedule' },
  ];

  return (
    <section className="relative min-h-screen bg-[#091521] pt-24 lg:pt-28 pb-14 lg:pb-16 overflow-x-clip">
      {/* Deep midnight atmospheric gradient & geometric pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#101E35] to-[#091521] pointer-events-none z-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:70px_70px] opacity-[0.045] filter invert pointer-events-none z-0" aria-hidden="true" />
      <MotionLoop className="absolute top-16 left-10 w-80 h-80 bg-[#D4A843]/[0.09] blur-[120px] rounded-full animate-soft-pulse pointer-events-none z-0" aria-hidden="true" />
      <MotionLoop className="absolute bottom-10 right-10 w-80 h-80 bg-[#3A68B8]/[0.14] blur-[120px] rounded-full animate-soft-pulse pointer-events-none z-0" aria-hidden="true" />

      <div className="pf-wrap relative z-10">
        {/* Back to Faculty Navigation */}
        <div className="mb-5 text-start">
          <Link
            href={localePath(locale, '/teachers')}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#D4A843] hover:text-[#FDFAF3] transition-colors duration-200 group"
          >
            <span className="w-7 h-7 rounded-full border border-[#D4A843]/35 bg-white/[0.06] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              {isRtl ? (
                <ChevronRight size={14} className="text-[#D4A843]" aria-hidden="true" />
              ) : (
                <ChevronLeft size={14} className="text-[#D4A843]" aria-hidden="true" />
              )}
            </span>
            <span className={isRtl ? 'font-cairo' : 'font-dm'}>
              {isRtl ? 'العودة لقائمة العلماء' : locale === 'fr' ? 'Retour à la Faculté' : 'Back to Faculty'}
            </span>
          </Link>
        </div>

        {/* Unified Dual-Panel Scholar Dossier (Left Sticky Identity Card + Right Fixed Scrollable CV Card) */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch text-start"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* LEFT COLUMN: Sticky Crisp Scholar Identity Card (Refined rounded-2xl, Zero Gray Wash, Clear Z-Index) */}
          <motion.div variants={slideInLeft} className="lg:col-span-4 relative z-20">
            <div className="lg:sticky lg:top-24 bg-white border border-[#D4A843]/35 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.38)] overflow-hidden flex flex-col lg:h-[calc(100vh-10.5rem)] lg:max-h-[690px] lg:min-h-[580px]">
              {/* Top Gold Accent Hairline */}
              <div className="h-[3px] w-full bg-gradient-to-r from-[#B8841A] via-[#E8C97A] to-[#B8841A] shrink-0" aria-hidden="true" />

              {/* Clean Unobstructed Portrait Frame (Zero Gray Overlay!) */}
              <div className="relative w-full h-56 sm:h-60 lg:h-52 xl:h-56 shrink-0 bg-[#0D1B2E] overflow-hidden">
                <Image
                  src={image}
                  alt={name}
                  fill
                  sizes="(max-width: 1024px) 92vw, 380px"
                  quality={80}
                  className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  preload
                  fetchPriority="high"
                />
              </div>

              {/* High-Contrast Midnight Nameplate (Clean Separation, Zero Overlap) */}
              <div className="bg-[#091521] px-5 py-3.5 border-y border-[#D4A843]/35 text-center shrink-0">
                <h1 className={`text-[21px] leading-snug font-bold text-[#FDFAF3] mb-0.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {name}
                </h1>
                <p className={`text-[12px] text-[#D4A843] font-semibold leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  {title}
                </p>
              </div>

              {/* Crisp Structured Scholar Metadata + CTA */}
              <div className="p-4 lg:p-5 flex-1 flex flex-col justify-between gap-4 bg-white overflow-y-auto cv-scroll">
                <div className={`space-y-2.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-[#FDFAF3] border border-[#7A5C12]/15">
                    <div className="w-7 h-7 rounded-lg bg-[#D4A843]/15 border border-[#D4A843]/30 flex items-center justify-center text-[#7A5C12] shrink-0 mt-0.5">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] uppercase tracking-wider text-[#7A5C12] font-bold block leading-tight mb-0.5">
                        {isRtl ? 'المؤهل والدراسة' : locale === 'fr' ? 'Formation' : 'Education'}
                      </span>
                      <span className="text-[13px] text-[#091521] font-semibold leading-snug block">
                        {education}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-[#FDFAF3] border border-[#7A5C12]/15">
                    <div className="w-7 h-7 rounded-lg bg-[#D4A843]/15 border border-[#D4A843]/30 flex items-center justify-center text-[#7A5C12] shrink-0 mt-0.5">
                      <Award className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] uppercase tracking-wider text-[#7A5C12] font-bold block leading-tight mb-0.5">
                        {isRtl ? 'التخصص الدقيق' : locale === 'fr' ? 'Spécialité' : 'Specialization'}
                      </span>
                      <span className="text-[13px] text-[#091521] font-semibold leading-snug block">
                        {specialty}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-[#FDFAF3] border border-[#7A5C12]/15">
                    <div className="w-7 h-7 rounded-lg bg-[#D4A843]/15 border border-[#D4A843]/30 flex items-center justify-center text-[#7A5C12] shrink-0 mt-0.5">
                      <Languages className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] uppercase tracking-wider text-[#7A5C12] font-bold block leading-tight mb-0.5">
                        {isRtl ? 'لغات التدريس' : locale === 'fr' ? 'Langues' : 'Instruction Languages'}
                      </span>
                      <span className="text-[13px] text-[#091521] font-semibold leading-snug block">
                        {languages}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-[#FDFAF3] border border-[#7A5C12]/15">
                    <div className="w-7 h-7 rounded-lg bg-[#D4A843]/15 border border-[#D4A843]/30 flex items-center justify-center text-[#7A5C12] shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] uppercase tracking-wider text-[#7A5C12] font-bold block leading-tight mb-0.5">
                        {isRtl ? 'الجدول المتاح' : locale === 'fr' ? 'Disponibilité' : 'Schedule Availability'}
                      </span>
                      <span className="text-[13px] text-[#091521] font-semibold leading-snug block">
                        {isRtl
                          ? 'مرن 24/7 حسب منطقتك الزمنية'
                          : locale === 'fr'
                            ? 'Flexible 24h/24 selon votre fuseau'
                            : '24/7 Flexible by Student Timezone'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary CTA Booking Button */}
                <Link
                  href={localePath(locale, '/book')}
                  className={`btn-gold pf-control w-full rounded-full uppercase tracking-wider font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shrink-0 ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  <CalendarCheckSvg className="w-4 h-4 text-[#091521] shrink-0" />
                  <span>{isRtl ? 'حجز حصة تقييم مع المعلم' : locale === 'fr' ? 'Réserver un Essai' : 'Book Assessment Session'}</span>
                  {isRtl ? <ArrowLeft size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
                </Link>
                {/* 7. Teaching Schedule & Timezone Coordination */}
                <div id="cv-schedule" className="pt-6">
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                      <Clock size={15} aria-hidden="true" />
                    </div>
                    <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {isRtl ? 'جدولة الحصص والمناطق الزمنية' : locale === 'fr' ? 'Horaires & Fuseaux Horaires' : 'Teaching Schedule & Time Zones'}
                    </h2>
                  </div>
                  <div className="bg-[#FDFAF3] border border-[#7A5C12]/20 rounded-2xl p-4 space-y-2">
                    <p className={`text-[14px] text-[#091521] font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {isRtl
                        ? 'مواعيد مرنة على مدار 24 ساعة في جميع المناطق الزمنية (أمريكا، كندا، أوروبا، والخليج).'
                        : locale === 'fr'
                          ? 'Créneaux flexibles 24h/24 dans tous les fuseaux horaires (Amérique du Nord, Europe, Golfe).'
                          : '24/7 Flexible 1-on-1 Scheduling Matched to US, Canada, UK, Europe & Global Time Zones'}
                    </p>
                    <p className={`text-[13.5px] text-[#4A4035] leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {isRtl
                        ? 'تُحدد الحصص مباشرة بما يناسب وقتك المحلي بعد جلسة التقييم المجانية مع إمكانية الإلغاء أو إعادة الجدولة قبل 24 ساعة.'
                        : locale === 'fr'
                          ? 'Vos créneaux hebdomadaires sont fixés à votre heure locale juste après l’évaluation gratuite, avec report gratuit 24h à l’avance.'
                          : 'Private weekly Zoom slots are coordinated to fit your exact local schedule immediately after your complimentary diagnostic session, with free rescheduling up to 24 hours in advance.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: ONE Unified Fixed-Frame Scrollable CV Dossier Card (Refined rounded-2xl) */}
          <motion.div variants={fadeInUp} className="lg:col-span-8 relative z-10 flex">
            <div className="w-full bg-white border border-[#D4A843]/35 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.38)] overflow-hidden flex flex-col lg:h-[calc(100vh-10.5rem)] lg:max-h-[690px] lg:min-h-[580px]">
              {/* Top Gold Accent Hairline */}
              <div className="h-[3px] w-full bg-gradient-to-r from-[#B8841A] via-[#E8C97A] to-[#B8841A] shrink-0" aria-hidden="true" />

              {/* Pinned CV Dossier Top Bar with Section Quick-Jump Pills */}
              <div className="bg-[#FDFAF3] border-b border-[#7A5C12]/18 px-5 lg:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#091521] text-[#D4A843] flex items-center justify-center shrink-0">
                    <ScrollText size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <span className={`block text-[11px] uppercase tracking-[0.16em] text-[#7A5C12] font-bold leading-none mb-0.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {isRtl ? 'الملف الأكاديمي المعتمد' : locale === 'fr' ? 'DOSSIER ACADÉMIQUE' : 'VERIFIED ACADEMIC DOSSIER'}
                    </span>
                    <span className={`block text-[15px] font-bold text-[#091521] leading-tight ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                      {isRtl ? 'السيرة الذاتية والعلمية الكاملة' : locale === 'fr' ? 'Curriculum Vitae Complet' : 'Full Curriculum Vitae'}
                    </span>
                  </div>
                </div>

                <div className={`flex flex-wrap items-center gap-1.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  {quickTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => scrollToSection(tab.id)}
                      className="px-2.5 py-1 rounded-lg text-[12px] font-semibold text-[#4A4035] bg-white border border-[#7A5C12]/20 hover:border-[#D4A843] hover:text-[#091521] hover:bg-[#F2ECD8]/60 transition-colors cursor-pointer"
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Unified CV Content Area (Text Scrolls Smoothly Inside Stationary Card!) */}
              <div
                ref={scrollContainerRef}
                className="flex-1 lg:overflow-y-auto cv-scroll px-5 lg:px-7 py-6 divide-y divide-[#7A5C12]/15"
              >
                {/* 1. Academic Biography */}
                <div id="cv-bio" className="pb-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                      <BookOpen size={15} aria-hidden="true" />
                    </div>
                    <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {isRtl ? 'السيرة الأكاديمية والمهنية' : locale === 'fr' ? 'Biographie Académique' : 'Academic Biography'}
                    </h2>
                  </div>
                  <p className={`text-[14.5px] text-[#3A332A] leading-relaxed border-s-2 border-[#D4A843] ps-4 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                    {bio}
                  </p>
                </div>

                {/* 2. Academic Qualifications */}
                {qualifications && qualifications.length > 0 && (
                  <div id="cv-qualifications" className="py-6">
                    <div className="flex items-center gap-2.5 mb-3.5">
                      <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                        <GraduationCap size={15} aria-hidden="true" />
                      </div>
                      <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {isRtl ? 'المؤهلات العلمية والدراسة' : locale === 'fr' ? 'Qualifications Académiques' : 'Academic Qualifications'}
                      </h2>
                    </div>
                    <ul className="space-y-2.5">
                      {qualifications.map((qual, i) => (
                        <li key={i} className="flex items-start gap-3 text-[14px] text-[#3A332A]">
                          <CheckCircle size={15} className="text-[#7A5C12] shrink-0 mt-1" aria-hidden="true" />
                          <span className={`leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>{qual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 3. Certifications & Ijazat (Traditional Chains — Highlighted Panel) */}
                {ijazas && ijazas.length > 0 && (
                  <div id="cv-ijazas" className="py-6">
                    <div className="flex items-center gap-2.5 mb-3.5">
                      <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                        <Award size={15} aria-hidden="true" />
                      </div>
                      <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {isRtl ? 'الإجازات والأسانيد المعتمدة' : locale === 'fr' ? 'Certifications & Ijazat' : 'Certifications & Ijazat'}
                      </h2>
                    </div>
                    <div className="rounded-xl bg-[#FDFAF3] border border-[#D4A843]/30 p-4 space-y-2.5">
                      {ijazas.map((ijaza, i) => (
                        <div key={i} className="flex items-start gap-3 text-[14px] text-[#091521]">
                          <Shield size={15} className="text-[#7A5C12] shrink-0 mt-1" aria-hidden="true" />
                          <span className={`font-medium leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>{ijaza}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Professional Experience */}
                {experiences && experiences.length > 0 && (
                  <div id="cv-experience" className="py-6">
                    <div className="flex items-center gap-2.5 mb-3.5">
                      <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                        <Briefcase size={15} aria-hidden="true" />
                      </div>
                      <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {isRtl ? 'الخبرات العلمية والعملية' : locale === 'fr' ? 'Expérience Professionnelle' : 'Professional Experience'}
                      </h2>
                    </div>
                    <ul className="space-y-2.5">
                      {experiences.map((exp, i) => (
                        <li key={i} className="flex items-start gap-3 text-[14px] text-[#3A332A]">
                          <span className="w-2 h-2 rounded-full bg-[#D4A843] mt-2 shrink-0" aria-hidden="true" />
                          <span className={`leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>{exp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 5A. Custom Scholarly Textbooks list (Only for Mohamed Badr) */}
                {idx === 2 && scholarlyTexts && scholarlyTexts.length > 0 && (
                  <div className="py-6">
                    <div className="flex items-center gap-2.5 mb-3.5">
                      <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                        <BookOpen size={15} aria-hidden="true" />
                      </div>
                      <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {scholarlyTextTitle}
                      </h2>
                    </div>
                    <ul className="space-y-3">
                      {scholarlyTexts.map((text, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-[14px] text-[#3A332A] bg-[#FDFAF3] border border-[#7A5C12]/15 rounded-xl p-3.5"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#7A5C12] mt-2 shrink-0" aria-hidden="true" />
                          <span className={`leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 5B. Custom Heritage Section (Only for Hamada Attia) */}
                {idx === 3 && specialSectionText && (
                  <div className="py-6">
                    <div className="flex items-center gap-2.5 mb-3.5">
                      <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                        <Award size={15} aria-hidden="true" />
                      </div>
                      <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {specialSectionTitle}
                      </h2>
                    </div>
                    <p className={`text-[14.5px] text-[#3A332A] leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {specialSectionText}
                    </p>
                  </div>
                )}

                {/* 6. Core Pedagogical Skills */}
                {skills && skills.length > 0 && (
                  <div id="cv-skills" className="pt-6">
                    <div className="flex items-center gap-2.5 mb-3.5">
                      <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                        <CheckCircle size={15} aria-hidden="true" />
                      </div>
                      <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {isRtl ? 'المهارات والقدرات التربوية' : locale === 'fr' ? 'Compétences Pédagogiques' : 'Core Pedagogical Skills'}
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, i) => (
                        <span
                          key={i}
                          className={`text-[13px] bg-[#FDFAF3] text-[#091521] border border-[#7A5C12]/25 py-1.5 px-3.5 rounded-xl font-medium hover:border-[#D4A843] hover:bg-[#F2ECD8]/60 transition-colors ${
                            isRtl ? 'font-cairo' : 'font-dm'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {/* 7. Teaching Schedule & Timezone Coordination */}
                <div id="cv-schedule" className="pt-6">
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <div className="w-7 h-7 rounded-lg bg-gold/12 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                      <Clock size={15} aria-hidden="true" />
                    </div>
                    <h2 className={`text-[15px] font-bold text-[#091521] uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {isRtl ? 'جدولة الحصص والمناطق الزمنية' : locale === 'fr' ? 'Horaires & Fuseaux Horaires' : 'Teaching Schedule & Time Zones'}
                    </h2>
                  </div>
                  <div className="bg-[#FDFAF3] border border-[#7A5C12]/20 rounded-2xl p-4 space-y-2">
                    <p className={`text-[14px] text-[#091521] font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {isRtl
                        ? 'مواعيد مرنة على مدار 24 ساعة في جميع المناطق الزمنية (أمريكا، كندا، أوروبا، والخليج).'
                        : locale === 'fr'
                          ? 'Créneaux flexibles 24h/24 dans tous les fuseaux horaires (Amérique du Nord, Europe, Golfe).'
                          : '24/7 Flexible 1-on-1 Scheduling Matched to US, Canada, UK, Europe & Global Time Zones'}
                    </p>
                    <p className={`text-[13.5px] text-[#4A4035] leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {isRtl
                        ? 'تُحدد الحصص مباشرة بما يناسب وقتك المحلي بعد جلسة التقييم المجانية مع إمكانية الإلغاء أو إعادة الجدولة قبل 24 ساعة.'
                        : locale === 'fr'
                          ? 'Vos créneaux hebdomadaires sont fixés à votre heure locale juste après l’évaluation gratuite, avec report gratuit 24h à l’avance.'
                          : 'Private weekly Zoom slots are coordinated to fit your exact local schedule immediately after your complimentary diagnostic session, with free rescheduling up to 24 hours in advance.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
