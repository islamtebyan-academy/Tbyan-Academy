export const scholarsDataFallback: Record<
  string,
  Record<'ar' | 'en' | 'fr', { name: string; title: string; specialty: string; education: string; languages: string; bio: string }>
> = {
  'ahmed-yahya-zakaria': {
    ar: {
      name: 'الشيخ أحمد يحيى زكريا',
      title: 'معلم القرآن الكريم واللغة العربية لغير الناطقين بها',
      specialty: 'تعليم القرآن والتجويد واللغة العربية',
      education: 'ليسانس أصول الدين من جامعة الأزهر الشريف',
      languages: 'العربية، الإنجليزية، الفرنسية، التركية',
      bio: 'معلم قرآن كريم ولغة عربية لغير الناطقين بها يجمع بين الأصالة والوسائل التعليمية الحديثة، ويمتلك خبرة واسعة في التدريس المباشر عبر الإنترنت وتطوير مهارات الطلاب اللغوية والدينية.',
    },
    en: {
      name: 'Sheikh Ahmed Yahya Zakaria',
      title: 'Quran & Arabic Scholar',
      specialty: 'Quran, Tajweed & Classical Arabic',
      education: 'Bachelor in Usul al-Din, Al-Azhar University',
      languages: 'Arabic, English, French, Turkish',
      bio: 'A dedicated educator specializing in Quranic studies and classical Arabic for non-Arabic speakers. He blends traditional methodology with interactive tools and holds multiple connected Ijazat.',
    },
    fr: {
      name: 'Cheikh Ahmed Yahya Zakaria',
      title: 'Enseignant du Saint Coran et de la Langue Arabe',
      specialty: 'Coran, Tajwid et Arabe Classique',
      education: "Licence en Oussoul al-Din, Université d'Al-Azhar",
      languages: 'Arabe, Anglais, Français, Turc',
      bio: "Enseignant dévoué du Coran et de la langue arabe pour les non-arabophones, alliant authenticité traditionnelle et pédagogie interactive.",
    },
  },
  'mohamed-badr': {
    ar: {
      name: 'الشيخ محمد بدر عبد المرضي حسين',
      title: 'باحث أزهري ومعلم العلوم الشرعية واللغوية',
      specialty: 'التفسير وعلوم القرآن، الفقه المالكي، واللغة العربية',
      education: 'ماجستير في التفسير وعلوم القرآن — جامعة الأزهر الشريف',
      languages: 'العربية، الإنجليزية',
      bio: 'باحث أزهري متخصص في التفسير وعلوم القرآن والفقه المالكي، يجمع في تدريسه بين أصالة المنهج الأزهري القائم على ضبط المتون والشروح وبين أساليب التقديم الحديثة الواضحة.',
    },
    en: {
      name: 'Sheikh Mohamed Badr',
      title: 'Islamic Sciences Scholar',
      specialty: 'Tafsir, Maliki Fiqh & Logic',
      education: 'MA in Tafsir & Quranic Sciences, Al-Azhar University',
      languages: 'Arabic, English',
      bio: 'An Al-Azhar graduate specializing in Quranic exegesis and Maliki jurisprudence, pairing classical text mastery with clear structured instruction for international students.',
    },
    fr: {
      name: 'Cheikh Mohamed Badr',
      title: "Diplômé d'Al-Azhar & Enseignant en Sciences Islamiques",
      specialty: 'Tafsir, Fiqh Malékite et Logique',
      education: "Master en Tafsir, Université d'Al-Azhar",
      languages: 'Arabe, Anglais',
      bio: "Chercheur diplômé d'Al-Azhar spécialisé en exégèse coranique et jurisprudence malékite, conjuguant maîtrise des textes classiques et pédagogie claire.",
    },
  },
  'hamada-attia-nady': {
    ar: {
      name: 'د. حمادة عطية نادي أحمد',
      title: 'باحث دكتوراه في المناهج وطرق التدريس ومعلم الخط العربي',
      specialty: 'المناهج وطرق التدريس، اللغة العربية، والخط العربي',
      education: 'باحث دكتوراه بجامعة الأزهر الشريف',
      languages: 'العربية، الإنجليزية',
      bio: 'باحث دكتوراه في المناهج وطرق التدريس متخصص في تعليم اللغة العربية لغير الناطقين بها وتحقيق التراث والخط العربي مع خبرة أكاديمية ممتدة.',
    },
    en: {
      name: 'Dr. Hamada Attia Nady',
      title: 'Arabic Pedagogy Specialist',
      specialty: 'Curriculum Design, Classical Arabic & Calligraphy',
      education: 'PhD Researcher, Al-Azhar University',
      languages: 'Arabic, English',
      bio: 'A PhD researcher in Arabic curriculum and instructional methodology specializing in classical Arabic literacy, manuscript heritage, and structured pedagogy for non-native speakers.',
    },
    fr: {
      name: 'Dr. Hamada Attia Nady',
      title: 'Doctorant en Didactique et Spécialiste en Arabe Classique',
      specialty: 'Didactique, Arabe Classique et Calligraphie',
      education: "Doctorant, Université d'Al-Azhar",
      languages: 'Arabe, Anglais',
      bio: "Chercheur en didactique de l'arabe spécialisé dans l'enseignement aux non-arabophones, la calligraphie et l'étude des manuscrits.",
    },
  },
};
