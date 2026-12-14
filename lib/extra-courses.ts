export interface ExtraCourseOutcome {
  title: string;
  desc: string;
}

export interface ExtraCourseStudyPlanItem {
  title: string;
  desc: string;
}

export interface ExtraCourseEntry {
  title: string;
  tagline: string;
  path: string;
  image: string;
  duration: string;
  level: string;
  syllabus: string;
  importance: string;
  whatYouLearn: string[];
  outcomes: ExtraCourseOutcome[];
  relatedSlugs: string[];
  studyPlan: ExtraCourseStudyPlanItem[];
}

export const EXTRA_COURSE_SLUGS = [
  'hadith-sciences',
  'arabic-philology',
  'arabic-metrics',
  'creative-writing',
  'qaida-nuraniyyah',
  'juz-amma',
  'kids-salah',
  'prophet-stories',
  'kids-adhkar',
  'kids-ethics',
] as const;

export type ExtraCourseSlug = (typeof EXTRA_COURSE_SLUGS)[number];

export const EXTRA_COURSES_BY_LOCALE: Record<'ar' | 'en' | 'fr', Record<ExtraCourseSlug, ExtraCourseEntry>> = {
  en: {
    'hadith-sciences': {
      title: 'Hadith Sciences & Terminology',
      tagline: 'Critical study of hadith classification, chains of narrators (Isnad), grading standards, narrator reliability, and textual critique.',
      path: 'Shariah Path',
      image: '/images/course_hadith.png',
      duration: '40 Hrs',
      level: 'Core / Academic',
      syllabus: 'Al-Bayquniyyah & Nukhbat al-Fikar',
      importance:
        'Mustalah al-Hadith is the rigorous scholarly discipline developed by Muslim scholars to verify prophetic narrations, inspect chains of transmission (Isnad), and protect the Sunnah from fabrication or error. Studying this science equips students to read classical hadith collections with precision and authentic methodology.',
      whatYouLearn: [
        'Foundations of Hadith terminology: Sanad (chain), Matn (text), and the historical preservation of the Sunnah.',
        'Classification of narrations by transmission paths: Mutawatir and Ahad (Mashhur, Aziz, Gharib).',
        'Grading criteria for accepted and rejected narrations: Sahih, Hasan, Daif, Mursal, Munqati, and Mawdu.',
        'Narrator criticism (Al-Jarh wa al-Ta’dil), hidden defects (Ilal), and resolving apparent contradictions in reports.',
      ],
      outcomes: [
        {
          title: 'Hadith Grading Literacy',
          desc: 'Distinguish accurately between authentic, sound, weak, and fabricated narrations using classical criteria.',
        },
        {
          title: 'Isnad & Narrator Analysis',
          desc: 'Understand how muhaddithun evaluated continuity of chains, narrator precision (Dabt), and integrity (Adalah).',
        },
        {
          title: 'Mastery of Foundational Texts',
          desc: 'Study Al-Manzumah al-Bayquniyyah and Ibn Hajar’s Nukhbat al-Fikar with guided scholarly commentary.',
        },
      ],
      relatedSlugs: ['prophetic-seerah', 'principles-of-fiqh', 'islamic-fiqh'],
      studyPlan: [
        {
          title: 'Introduction to Hadith Preservation & Key Terms',
          desc: 'Overview of the compilation of the Sunnah, core definitions (Hadith, Khabar, Athar, Sanad, Matn), and Al-Bayquniyyah.',
        },
        {
          title: 'Categories of Accepted Narrations (Sahih & Hasan)',
          desc: 'Conditions of authenticity, Mutawatir vs. Ahad chains, Sahih li-Dhatihi and li-Ghayrihi, and Hasan gradings.',
        },
        {
          title: 'Categories of Weak & Rejected Narrations',
          desc: 'Breaks in the chain (Mursal, Mu’allaq, Mu’dal, Munqati), narrator defects, Shadh, Munkar, and identifying fabrications.',
        },
        {
          title: 'Al-Jarh wa al-Ta’dil, Takhrij & Applied Verification',
          desc: 'Methodology of narrator evaluation, major hadith collections (Kutub al-Sittah), and practical hadith verification.',
        },
      ],
    },
    'arabic-philology': {
      title: 'Arabic Philology & Semantics',
      tagline: 'Exploring the origins of Arabic, its unique semantic roots, word derivations, synonyms, and classical lexicology.',
      path: 'Classical Arabic Path',
      image: '/images/course_arabic.png',
      duration: '36 Hrs',
      level: 'Core / Advanced',
      syllabus: 'Fiqh al-Lughah (Al-Tha’alibi)',
      importance:
        'Arabic Philology (Fiqh al-Lughah) reveals why Arabic expresses subtle shades of meaning with extraordinary precision. By studying root families, semantic distinctions, and classical lexicons, students sharpen their comprehension of the Quran, Hadith, and classical literary works.',
      whatYouLearn: [
        'Origins and characteristics of Classical Arabic, dialects of the Arabs, and phonetic harmony in roots.',
        'Semantic precision: subtle differences between apparent synonyms (Al-Furuq al-Lughawiyyah) and polysemy.',
        'Word derivation systems (Ishtiqaq), morphological patterns, Arabization (Ta’rib), and semantic shift.',
        'Navigating classical Arabic dictionaries such as Lisan al-Arab, Al-Qamus al-Muhit, and Mu’jam Maqayis al-Lughah.',
      ],
      outcomes: [
        {
          title: 'Semantic Precision',
          desc: 'Discern fine distinctions between closely related Arabic terms in Quranic and literary contexts.',
        },
        {
          title: 'Lexicographical Independence',
          desc: 'Research roots and meanings directly in major classical Arabic lexicons with confidence.',
        },
        {
          title: 'Deeper Textual Insight',
          desc: 'Connect morphological derivations to core root meanings across classical Islamic texts.',
        },
      ],
      relatedSlugs: ['arabic-grammar', 'arabic-literature', 'quranic-arabic'],
      studyPlan: [
        {
          title: 'Foundations of Fiqh al-Lughah & Arabic Characteristics',
          desc: 'Scope of Arabic philology, phonetic expressiveness, and the major classical treatises in the field.',
        },
        {
          title: 'Root Derivation (Ishtiqaq) & Lexical Expansion',
          desc: 'Major types of derivation, root-meaning patterns in Ibn Faris’s Maqayis al-Lughah, and coinage.',
        },
        {
          title: 'Semantics, Synonyms, Antonyms & Nuances',
          desc: 'Study of Al-Taraduf, Al-Mushtarak al-Lafzi, Al-Addad, and Al-Furuq al-Lughawiyyah with Quranic examples.',
        },
        {
          title: 'Classical Dictionaries & Applied Lexical Analysis',
          desc: 'Hands-on training in searching classical lexicons and analyzing nuanced vocabulary in primary texts.',
        },
      ],
    },
    'arabic-metrics': {
      title: 'Arabic Metrics (Arud) & Poetics',
      tagline: 'Study of the 16 classical Arabic poetic meters established by Al-Khalil bin Ahmad, including practical scanning and rhyme rules.',
      path: 'Classical Arabic Path',
      image: '/images/course_literature.png',
      duration: '30 Hrs',
      level: 'Intermediate / Advanced',
      syllabus: 'Al-Kafi fi al-Arud wa al-Qawafi',
      importance:
        'Ilm al-Arud is the science of rhythmic structure in classical Arabic poetry codified by Al-Khalil ibn Ahmad al-Farahidi. Mastering poetic meters and rhyme empowers students to read classical didactic poems (Mutun), appreciate Arabic literary heritage, and detect rhythmic precision effortlessly.',
      whatYouLearn: [
        'Prosodic writing (Al-Kitabah al-Arudiyyah), syllabic units (Asbab and Awtad), and rhythmic feet (Tafa’il).',
        'Practical scansion (Taqti’) of classical verses across the 16 Arabic poetic meters (Buhur).',
        'Permissible rhythmic variations (Zihafat and Ilal) and how poets maintain musical balance.',
        'Science of rhyme (Ilm al-Qafiyah): rhyme letters, movements, types, and avoiding rhyme defects.',
      ],
      outcomes: [
        {
          title: 'Accurate Verse Scansion',
          desc: 'Transcribe and scan classical lines of poetry and identify their exact meter systematically.',
        },
        {
          title: 'Confidence with Didactic Poems',
          desc: 'Read and memorize scholarly Mutun such as Al-Alfiyyah and Al-Shatibiyyah with natural rhythmic flow.',
        },
        {
          title: 'Rhyme & Poetic Appreciation',
          desc: 'Recognize poetic structures, musical cadence, and classical rhyme rules in Arabic verse.',
        },
      ],
      relatedSlugs: ['arabic-literature', 'creative-writing', 'alfiya-ibn-malik'],
      studyPlan: [
        {
          title: 'Prosodic Script & Building Blocks of Meter',
          desc: 'Rules of Kitabah Arudiyyah, Asbab, Awtad, and the eight foundational rhythmic feet (Tafa’il).',
        },
        {
          title: 'Core Classical Meters (Tawil, Kamil, Basit, Wafir)',
          desc: 'Applied scansion of the most celebrated meters in classical Arabic poetry and scholarly verse.',
        },
        {
          title: 'Remaining Meters, Zihafat & Ilal',
          desc: 'Completing the 16 Buhur, recognizing permissible variations, and diagnosing metrical breaks.',
        },
        {
          title: 'Science of Rhyme (Qafiyah) & Applied Poetics',
          desc: 'Rhyme components, classical defects (Uyub al-Qafiyah), and live scansion workshops.',
        },
      ],
    },
    'creative-writing': {
      title: 'Eloquent Prose & Creative Writing',
      tagline: 'Practical training in composing eloquent Arabic prose, academic essays, and mastering classical public speaking and arguments.',
      path: 'Classical Arabic Path',
      image: '/images/course_arabic.png',
      duration: '32 Hrs',
      level: 'Intermediate / Advanced',
      syllabus: 'Classical Prose Models & Applied Insha’',
      importance:
        'Expressing ideas with clarity, grammatical precision, and rhetorical grace is the fruit of Arabic study. This course moves students from passive reading to confident composition of structured essays, formal letters, reflections, and articulate speeches in eloquent Fusha.',
      whatYouLearn: [
        'Structuring clear Arabic paragraphs, cohesive transitions, and logical essay architecture.',
        'Selecting precise vocabulary, classical collocations, and balanced sentence rhythms in Fusha.',
        'Drafting diverse genres: academic essays, formal correspondence, summaries, and persuasive speeches.',
        'Editing, self-revision, punctuation discipline, and avoiding literal translation patterns from English or French.',
      ],
      outcomes: [
        {
          title: 'Natural Fusha Expression',
          desc: 'Write fluent, idiomatic Arabic prose free of awkward calques and structural errors.',
        },
        {
          title: 'Structured Academic Essays',
          desc: 'Plan, draft, and polish well-argued Arabic articles and analytical summaries.',
        },
        {
          title: 'Articulate Oratory Skills',
          desc: 'Prepare and deliver clear, persuasive speeches and presentations in Classical Arabic.',
        },
      ],
      relatedSlugs: ['arabic-literature', 'modern-standard-arabic', 'arabic-grammar'],
      studyPlan: [
        {
          title: 'Sentence Craft & Stylistic Clarity',
          desc: 'Building strong nominal and verbal sentences, choosing accurate verbs, and eliminating repetition.',
        },
        {
          title: 'Paragraph Cohesion & Classical Prose Models',
          desc: 'Analyzing passages from master Arabic stylists and practicing coherent paragraph construction.',
        },
        {
          title: 'Essay Composition & Analytical Writing',
          desc: 'Writing structured introductions, evidence-backed arguments, summaries, and balanced conclusions.',
        },
        {
          title: 'Rhetoric, Oratory (Khatabah) & Live Critique',
          desc: 'Composing and delivering short speeches with direct 1-on-1 editorial feedback from your teacher.',
        },
      ],
    },
    'qaida-nuraniyyah': {
      title: 'Qaida Nuraniyyah & Reading Basics',
      tagline: 'Learn letters, correct points of articulation, and fluent Quran spelling using the Qaida Nuraniyyah methodology.',
      path: 'Youth Path',
      image: '/images/article_kids.png',
      duration: '24 Hrs',
      level: 'Beginner / Kids & Youth',
      syllabus: 'Al-Qaida al-Nuraniyyah',
      importance:
        'A strong start in letter recognition and pronunciation prevents years of reading hesitation later. Using the time-tested Qaida Nuraniyyah sequence in warm 1-on-1 Zoom lessons, young learners build accurate letter sounds, vowel reading, and smooth connection into real Quranic words.',
      whatYouLearn: [
        'Recognizing all 28 Arabic letters individually and in connected beginning, middle, and ending shapes.',
        'Pronouncing every letter clearly from its proper articulation point with child-friendly guided repetition.',
        'Reading short vowels (Fathah, Kasrah, Dammah), Tanwin, and long vowels (Madd) smoothly.',
        'Mastering Sukun, Shaddah, connecting letters into full words, and reading short Quranic verses independently.',
      ],
      outcomes: [
        {
          title: 'Accurate Letter Pronunciation',
          desc: 'Pronounce distinct Arabic sounds clearly without mixing similar letters.',
        },
        {
          title: 'Confident Word Blending',
          desc: 'Decode and join vowelized Arabic words accurately without guessing.',
        },
        {
          title: 'Readiness for the Mushaf',
          desc: 'Transition smoothly from Qaida lessons into reading short surahs directly from the Quran.',
        },
      ],
      relatedSlugs: ['juz-amma', 'quran-reading', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'Single Letters & Clear Articulation',
          desc: 'Mastering letter names, sounds, and visual shapes through engaging 1-on-1 practice.',
        },
        {
          title: 'Connected Forms & Short Vowels (Harakat)',
          desc: 'Joining letters inside words and reading Fathah, Kasrah, Dammah, and Tanwin accurately.',
        },
        {
          title: 'Madd Letters, Sukun & Shaddah',
          desc: 'Practicing stretched vowels, paused consonants, doubled letters, and smooth rhythm.',
        },
        {
          title: 'Applied Quranic Words & Short Verses',
          desc: 'Reading real Quranic words and transitioning confidently into Surah Al-Fatihah and Juz Amma.',
        },
      ],
    },
    'juz-amma': {
      title: 'Juz Amma Memorization & Tajweed',
      tagline: 'Memorize and perfect short chapters of the Quran (Juz Amma) with basic practical Tajweed and consolidation loops.',
      path: 'Youth Path',
      image: '/images/course_quran.png',
      duration: '32 Hrs',
      level: 'Beginner / Youth',
      syllabus: 'Juz Amma & Practical Tajweed',
      importance:
        'Juz Amma contains the short surahs recited daily in prayer and forms the cornerstone of a young Muslim’s connection with the Quran. Our patient Azhari teachers combine accurate recitation, age-appropriate Tajweed habits, and steady revision loops so memorized surahs stay firm.',
      whatYouLearn: [
        'Listening to modeled recitation and repeating each verse with clear pronunciation before memorizing.',
        'Structured memorization of Juz Amma surahs from Surah An-Nas through Surah An-Naba at the child’s pace.',
        'Core practical Tajweed habits: Ghunnah, Qalqalah, Madd timing, and clear stops at verse endings.',
        'Consistent review cycles pairing new verses with previously memorized surahs for lasting retention.',
      ],
      outcomes: [
        {
          title: 'Firm Memorization of Juz Amma',
          desc: 'Recite memorized short surahs accurately from memory for daily prayers and family review.',
        },
        {
          title: 'Natural Practical Tajweed',
          desc: 'Apply foundational pronunciation and elongation habits naturally without overwhelming theory.',
        },
        {
          title: 'Love & Routine with the Quran',
          desc: 'Build a joyful, steady revision routine guided by gentle encouragement and tracking.',
        },
      ],
      relatedSlugs: ['qaida-nuraniyyah', 'kids-salah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'Surah Al-Fatihah & Short Closing Surahs',
          desc: 'Perfecting Al-Fatihah and Surahs An-Nas through Al-Qari’ah with clear pronunciation and revision.',
        },
        {
          title: 'Mid-Juz Surahs & Practical Tajweed Habits',
          desc: 'Memorizing Surahs Al-Adiyat through Al-Balad while practicing Ghunnah, Qalqalah, and Madd.',
        },
        {
          title: 'Longer Juz Amma Surahs & Verse Linking',
          desc: 'Progressing from Surah Al-Fajr through Surah An-Naba using structured verse-linking techniques.',
        },
        {
          title: 'Full Juz Amma Consolidation & Review',
          desc: 'Cumulative recitation checkpoints to strengthen fluency, recall, and readiness for the next Juz.',
        },
      ],
    },
    'kids-salah': {
      title: 'Salah, Wudu & Practical Daily Adab',
      tagline: 'Step-by-step practical training for Wudu, Salah, daily remembrance, and good manners at home and school.',
      path: 'Youth Path',
      image: '/images/course_fiqh.png',
      duration: '28 Hrs',
      level: 'Beginner / Kids & Youth',
      syllabus: 'Practical Worship & Adab Guide',
      importance:
        'Teaching children how to purify themselves and pray properly builds a lifelong pillar of faith with love rather than pressure. This practical course guides children step by step through Wudu, the movements and words of Salah, and everyday Islamic manners at home and in the mosque.',
      whatYouLearn: [
        'Cleanliness (Taharah) and step-by-step Wudu: order, sunnah actions, and what breaks ablution.',
        'How to perform the five daily prayers: Qiblah, Takbir, standing, bowing (Ruku), prostration (Sujud), and Tashahhud.',
        'Accurate pronunciation and simple meanings of every phrase spoken inside Salah.',
        'Practical daily Adab: mosque etiquette, Friday prayer awareness, respecting parents, and cleanliness.',
      ],
      outcomes: [
        {
          title: 'Independent Wudu & Salah',
          desc: 'Perform ablution and daily prayers accurately in sequence with calm focus.',
        },
        {
          title: 'Understanding Prayer Words',
          desc: 'Recite prayer invocations properly while knowing their simple, uplifting meanings.',
        },
        {
          title: 'Consistent Daily Adab',
          desc: 'Practice Islamic manners naturally at home, school, and when visiting the mosque.',
        },
      ],
      relatedSlugs: ['juz-amma', 'kids-adhkar', 'kids-ethics'],
      studyPlan: [
        {
          title: 'Purification (Taharah) & Step-by-Step Wudu',
          desc: 'Learning cleanliness habits, Wudu steps in order, and the supplication after Wudu.',
        },
        {
          title: 'Postures & Sequence of Salah',
          desc: 'Guided walkthrough of standing, Ruku, Sujud, sitting between prostrations, and Taslim.',
        },
        {
          title: 'Words of Prayer & Five Daily Times',
          desc: 'Practicing opening dua, Tashahhud, Salawat, and learning the rak’ahs and times of each prayer.',
        },
        {
          title: 'Everyday Worship Habits & Practical Adab',
          desc: 'Mosque manners, congregational prayer etiquette, and building a joyful daily prayer routine.',
        },
      ],
    },
    'prophet-stories': {
      title: "Stories of the Prophets & Qur'anic Tales",
      tagline: 'Exploring the lives of Prophets from Adam to Muhammad ﷺ, told in a captivating way to build role models for children.',
      path: 'Youth Path',
      image: '/images/article_kids.png',
      duration: '30 Hrs',
      level: 'Kids & Youth',
      syllabus: 'Authentic Prophetic & Quranic Stories',
      importance:
        'Stories shape a young Muslim’s imagination, faith, and moral compass. Through engaging, authentic narration drawn from the Quran and Sunnah, children meet the Prophets as living models of trust in Allah, courage, patience, gratitude, and honesty.',
      whatYouLearn: [
        'Stories of the early Prophets: Adam, Nuh, Hud, Salih, and Ibrahim (peace be upon them) and lessons of faith.',
        'Stories of patience and trust: Yusuf, Ayyub, Yunus, and Musa (peace be upon them) in clear age-appropriate language.',
        'Stories of Dawud, Sulayman, Isa (peace be upon them), and highlights from the life of Prophet Muhammad ﷺ.',
        'Interactive discussions connecting each Quranic story to everyday choices, character, and gratitude.',
      ],
      outcomes: [
        {
          title: 'Strong Islamic Role Models',
          desc: 'Know the Prophets and look to their courage, truthfulness, and patience as personal examples.',
        },
        {
          title: 'Connection to Quranic Stories',
          desc: 'Recognize prophetic names and stories whenever hearing or reading them in the Quran.',
        },
        {
          title: 'Practical Faith Reflections',
          desc: 'Draw clear, everyday lessons about trust in Allah, kindness, and perseverance from each story.',
        },
      ],
      relatedSlugs: ['kids-ethics', 'prophetic-seerah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'Creation & Early Prophets (Adam, Nuh, Ibrahim)',
          desc: 'Obedience, repentance, patience during hardship, and devotion to Allah alone.',
        },
        {
          title: 'Trials, Forgiveness & Trust (Yusuf, Ayyub, Yunus)',
          desc: 'Forgiving others, staying patient in difficulty, and turning back to Allah in dua.',
        },
        {
          title: 'Courage & Gratitude (Musa, Dawud, Sulayman, Isa)',
          desc: 'Standing up for truth, thanking Allah for blessings, and showing mercy and humility.',
        },
        {
          title: 'Seal of the Prophets ﷺ & Key Quranic Tales',
          desc: 'Beloved moments from the Seerah along with lessons from Companions of the Cave and Luqman.',
        },
      ],
    },
    'kids-adhkar': {
      title: "Daily Adhkar & Prophet's Supplications",
      tagline: "Memorizing and practicing daily prayers (eating, sleeping, travel, morning/evening) to connect the child's heart to the Sunnah.",
      path: 'Youth Path',
      image: '/images/course_quran.png',
      duration: '20 Hrs',
      level: 'Beginner / Kids & Youth',
      syllabus: 'Hisn al-Muslim (Youth Selection)',
      importance:
        'Remembering Allah throughout the day turns ordinary moments—waking up, eating, leaving home, and going to sleep—into sources of calm and gratitude. This gentle, interactive course helps children memorize authentic prophetic duas with accurate Arabic pronunciation and clear meanings.',
      whatYouLearn: [
        'Daily routine duas: waking up, entering and leaving the home, eating, drinking, and bedtime.',
        'Selected authentic morning and evening Adhkar plus protective surahs (Al-Mu’awwidhat).',
        'Duas for specific moments: travel, rain, entering the mosque, visiting the sick, and thanking others.',
        'Clear pronunciation, simple meanings, and joyful weekly habit-building with parents and teachers.',
      ],
      outcomes: [
        {
          title: 'Living the Daily Sunnah',
          desc: 'Recite authentic duas naturally at mealtime, bedtime, travel, and morning/evening routines.',
        },
        {
          title: 'Accurate Arabic Pronunciation',
          desc: 'Say each supplication clearly with proper wording and vowel endings.',
        },
        {
          title: 'Heartfelt Connection to Allah',
          desc: 'Understand what each dua means so remembrance feels sincere and comforting.',
        },
      ],
      relatedSlugs: ['kids-salah', 'juz-amma', 'kids-ethics'],
      studyPlan: [
        {
          title: 'Morning, Waking Up & Mealtime Duas',
          desc: 'Duas for waking up, dressing, starting and finishing meals, and thanking Allah.',
        },
        {
          title: 'Home, Mosque & Travel Supplications',
          desc: 'Entering and leaving the house and mosque, riding transport, and greeting with Salam.',
        },
        {
          title: 'Evening, Bedtime & Protective Adhkar',
          desc: 'Authentic bedtime remembrance, Ayat al-Kursi awareness, and morning/evening essentials.',
        },
        {
          title: 'Everyday Moments & Habit Review',
          desc: 'Duas for rain, distress, gratitude, and parents, plus cumulative interactive review.',
        },
      ],
    },
    'kids-ethics': {
      title: 'Islamic Ethics & Noble Character',
      tagline: 'Instilling essential moral values (honesty, truthfulness, respecting parents, kindness) using interactive stories and exercises.',
      path: 'Youth Path',
      image: '/images/course_fiqh.png',
      duration: '24 Hrs',
      level: 'Kids & Youth',
      syllabus: 'Prophetic Manners & Youth Adab',
      importance:
        'Noble character (Akhlaq) is at the heart of the Prophet’s ﷺ message. Through age-appropriate stories, short hadiths, and real-life scenarios, children learn to practice honesty, respect for parents, kindness to siblings and friends, responsibility, and self-control every day.',
      whatYouLearn: [
        'Honesty, trustworthiness (Amanah), keeping promises, and speaking kindly with everyone.',
        'Honoring parents (Birr al-Walidayn), respecting elders, and showing gentleness toward younger siblings.',
        'Good friendship, sharing, patience, apologizing sincerely, and avoiding teasing or anger.',
        'Gratitude, caring for animals and nature, digital etiquette, and short memorized hadiths on character.',
      ],
      outcomes: [
        {
          title: 'Practical Noble Character',
          desc: 'Translate prophetic teachings on honesty, kindness, and respect into daily behavior.',
        },
        {
          title: 'Positive Family & Peer Manners',
          desc: 'Communicate respectfully with parents, teachers, siblings, and classmates.',
        },
        {
          title: 'Grounded Moral Awareness',
          desc: 'Recognize right choices in everyday school and home situations with confidence.',
        },
      ],
      relatedSlugs: ['prophet-stories', 'kids-salah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'Truthfulness, Trustworthiness & Kind Speech',
          desc: 'Stories and short hadiths teaching honesty, keeping promises, and choosing good words.',
        },
        {
          title: 'Honoring Parents & Family Harmony',
          desc: 'Practical ways to show love, obedience, gratitude, and helpfulness at home.',
        },
        {
          title: 'Friendship, Empathy & Managing Anger',
          desc: 'Sharing, fairness, forgiving others, controlling anger, and avoiding hurtful speech.',
        },
        {
          title: 'Responsibility, Gratitude & Community Care',
          desc: 'Taking care of belongings, helping neighbors, kindness to creation, and personal reflection.',
        },
      ],
    },
  },
  ar: {
    'hadith-sciences': {
      title: 'مصطلح الحديث وعلوم الأثر الشريف',
      tagline: 'دراسة تصنيف الأحاديث من حيث القبول والرد، وفهم مناهج المحدثين في الجرح والتعديل وتخريج الأسانيد النبوية وصون السنة من الشبهات.',
      path: 'مسار العلوم الشرعية',
      image: '/images/course_hadith.png',
      duration: '40 ساعة',
      level: 'تأصيلي / أكاديمي',
      syllabus: 'البيقونية ونخبة الفكر',
      importance:
        'علم مصطلح الحديث هو الميزان العلمي الدقيق الذي وضعه أئمة المحدثين لتمحيص المرويات النبوية وفحص الأسانيد والمتون وصون السنة المشرفة من الخطأ والوضع. ودراسته تؤهل الطالب لفهم أحكام المحدثين وقراءة كتب السنة بمنهجية أزهرية رصينة.',
      whatYouLearn: [
        'مقدمات علم المصطلح وتاريخ تدوين السنة النبوية ومفاهيم السند والمتن والراوي.',
        'أقسام الخبر باعتبار وصوله إلينا: المتواتر والآحاد (المشهور والعزيز والغريب).',
        'أقسام الحديث المقبول والمردود: الصحيح والحسن والضعيف والمرسل والمنقطع والموضوع.',
        'قواعد الجرح والتعديل، وعلم العلل، وأصول تخريج الأحاديث والتعرف على الكتب الستة.',
      ],
      outcomes: [
        {
          title: 'التمييز المنهجي بين درجات الحديث',
          desc: 'معرفة ضوابط الصحيح والحسن والضعيف والموضوع وفق قواعد أئمة الحديث المعتمدين.',
        },
        {
          title: 'فهم منهجية الإسناد والرواة',
          desc: 'إدراك شروط اتصال السند وعدالة الرواة وضبطهم وأسباب رد المرويات أو قبولها.',
        },
        {
          title: 'إتقان المتون التأسيسية',
          desc: 'دراسة المنظومة البيقونية ومتن نخبة الفكر للحافظ ابن حجر بشرح تطبيقي واضح.',
        },
      ],
      relatedSlugs: ['prophetic-seerah', 'principles-of-fiqh', 'islamic-fiqh'],
      studyPlan: [
        {
          title: 'مدخل إلى علوم الحديث وتاريخ تدوين السنة',
          desc: 'تعريف الحديث والخبر والأثر والسند والمتن، واستعراض جهود الأئمة في حفظ السنة ودراسة البيقونية.',
        },
        {
          title: 'أقسام الحديث المقبول (المتواتر والصحيح والحسن)',
          desc: 'شروط الحديث الصحيح لذاته ولغيره، والحديث الحسن، ومراتب الصحيح والكتب المصنفة فيه.',
        },
        {
          title: 'الحديث المردود والضعيف وأنواع الانقطاع',
          desc: 'السقط في الإسناد (المعلق والمرسل والمعضل والمنقطع والمدلس) والطعن في الراوي والشاذ والمنكر والموضوع.',
        },
        {
          title: 'الجرح والتعديل وتخريج الحديث والتطبيق العملي',
          desc: 'مراتب الجرح والتعديل، والتعريف بالكتب الستة، وتدريبات عملية على فهم الأسانيد وتخريج النصوص.',
        },
      ],
    },
    'arabic-philology': {
      title: 'فقه اللغة وأسرار العربية',
      tagline: 'دراسة خصائص اللغة العربية، ونشأة الألفاظ، والترادف والمشترك اللفظي، ودراسة معجمية متقدمة لتوسيع الفهم الدلالي وبلاغة المفردات.',
      path: 'مسار اللغة العربية',
      image: '/images/course_arabic.png',
      duration: '36 ساعة',
      level: 'تأصيلي / متقدم',
      syllabus: 'فقه اللغة للثعالبي ومقاييس اللغة',
      importance:
        'فقه اللغة يكشف أسرار العبقرية البيانية في اللسان العربي ودقة توظيف المفردات في القرآن الكريم والحديث النبوي والتراث الأدبي. وبدراسته يمتلك الطالب حسًا دلاليًا رفيعًا ومهارة أصيلة في التعامل مع المعاجم العربية الكبرى.',
      whatYouLearn: [
        'خصائص اللغة العربية ولهجات العرب وتناسق الأصوات مع المعاني في الجذور العربية.',
        'دقة الدلالة: الفروق اللغوية بين الألفاظ المتقاربة، والترادف، والمشترك اللفظي، والأضداد.',
        'الاشتقاق بأنواعه، والنحت، والتعريب، وتطور دلالة الألفاظ عبر العصور.',
        'منهجية البحث في المعاجم التراثية الكبرى مثل لسان العرب والقاموس المحيط ومقاييس اللغة.',
      ],
      outcomes: [
        {
          title: 'دقة الفهم الدلالي',
          desc: 'التمييز الدقيق بين المفردات المتقاربة في المعنى داخل السياق القرآني والأدبي.',
        },
        {
          title: 'مهارة البحث المعجمي',
          desc: 'استخراج معاني الكلمات وجذورها من أمهات المعاجم العربية بثقة واستقلال.',
        },
        {
          title: 'إدراك أسرار الاشتقاق',
          desc: 'ربط الفروع اللغوية بالمعاني المحورية للجذر العربي لتعميق الفهم النصي.',
        },
      ],
      relatedSlugs: ['arabic-grammar', 'arabic-literature', 'quranic-arabic'],
      studyPlan: [
        {
          title: 'مقدمات فقه اللغة وخصائص اللسان العربي',
          desc: 'نشأة علم فقه اللغة، وأهم مصنفاته، ومزايا العربية في الأصوات والأبنية والتعبير.',
        },
        {
          title: 'الاشتقاق والنمو اللغوي وتوليد الألفاظ',
          desc: 'أنواع الاشتقاق الصغير والكبير والأكبر، ومعاني الجذور عند ابن فارس، والتعريب.',
        },
        {
          title: 'الظواهر الدلالية والفروق اللغوية',
          desc: 'دراسة الترادف والمشترك اللفظي والأضداد والفروق اللغوية الدقيقة مع شواهد قرآنية.',
        },
        {
          title: 'المدارس المعجمية والتطبيق الدلالي',
          desc: 'التدرب العملي على مدارس المعاجم العربية وتحليل ألفاظ مختارة من النصوص التراثية.',
        },
      ],
    },
    'arabic-metrics': {
      title: 'علم العروض والقوافي وموسيقى الشعر',
      tagline: 'دراسة البحور الشعرية الستة عشر التي وضعها الخليل بن أحمد، وتدرب الطلاب على التقطيع العروضي وضبط القوافي الشعرية ونظم الأبيات.',
      path: 'مسار اللغة العربية',
      image: '/images/course_literature.png',
      duration: '30 ساعة',
      level: 'متوسط / متقدم',
      syllabus: 'الكافي في العروض والقوافي',
      importance:
        'علم العروض هو ميزان الشعر العربي الذي ابتكره الإمام الخليل بن أحمد الفراهيدي لصون موسيقى الأبيات وكشف صحة الأوزان. وإتقانه يعين طالب العلم على قراءة المنظومات العلمية كالألفية والشاطبية وتذوق الشعر العربي الأصيل.',
      whatYouLearn: [
        'قواعد الكتابة العروضية، والأسباب والأوتاد، والتفعيلات الثماني الأساسية في الشعر العربي.',
        'التقطيع العروضي العملي للأبيات ومعرفة البحور الشعرية الستة عشر ومفاتيحها.',
        'الزحافات والعلل الجائزة في الأوزان الشعرية وكيفية تمييز البيت السليم من المكسور.',
        'علم القافية: حروف القافية وحركاتها وأنواعها، وتجنب عيوب القافية الشائعة.',
      ],
      outcomes: [
        {
          title: 'إتقان التقطيع العروضي',
          desc: 'تقطيع الأبيات الشعرية عمليًا وتحديد البحر الشعري وتفعيلاته بدقة.',
        },
        {
          title: 'سلاسة قراءة المنظومات العلمية',
          desc: 'ضبط قراءة وحفظ المتون المنظومة بوزن سليم وإيقاع لغوي منضبط.',
        },
        {
          title: 'تذوق موسيقى الشعر والقافية',
          desc: 'تمييز جماليات الإيقاع الشعري وضوابط القافية في القصائد الكلاسيكية.',
        },
      ],
      relatedSlugs: ['arabic-literature', 'creative-writing', 'alfiya-ibn-malik'],
      studyPlan: [
        {
          title: 'الكتابة العروضية والمقاطع والتفعيلات',
          desc: 'التفريق بين الكتابة الإملائية والعروضية، ودراسة الأسباب والأوتاد والتفعيلات الأساسية.',
        },
        {
          title: 'أشهر البحور الشعرية وتطبيقات التقطيع',
          desc: 'تطبيق عملي على بحور الطويل والكامل والبسيط والوافر والرجز من عيون الشعر والمنظومات.',
        },
        {
          title: 'استكمال البحور والزحافات والعلل',
          desc: 'التعرف على بقية البحور الستة عشر، وضبط الزحافات والعلل، واكتشاف الكسر العروضي.',
        },
        {
          title: 'علم القافية وورش التطبيق العملي',
          desc: 'دراسة مكونات القافية وعيوبها، وتدريبات تفاعلية على تقطيع الأبيات ومراجعة الوزن.',
        },
      ],
    },
    'creative-writing': {
      title: 'الإنشاء والخطابة والكتابة الأدبية',
      tagline: 'تدريبات عملية على الكتابة النثرية الأدبية البليغة، صياغة المقالات العلمية، والخطابة وإلقاء الحجج العقلية والخطب البليغة بالفصحى.',
      path: 'مسار اللغة العربية',
      image: '/images/course_arabic.png',
      duration: '32 ساعة',
      level: 'متوسط / متقدم',
      syllabus: 'نماذج النثر البليغ وتطبيقات الإنشاء',
      importance:
        'القدرة على الكتابة البليغة والتعبير المبين بالفصحى هي ثمرة دراسة العربية. ينقل هذا المقرر الطالب من مرحلة القراءة والفهم إلى إنتاج مقالات علمية وأدبية ورسائل وخطب متماسكة بأسلوب عربي أصيل خالٍ من الركاكة والأخطاء التركيبية.',
      whatYouLearn: [
        'بناء الفقرة المتماسكة والربط المنطقي بين الأفكار وصياغة المقالات المنهجية.',
        'انتقاء المفردات الدقيقة والتراكيب العربية الأصيلة بعيدًا عن الترجمة الحرفية والركاكة.',
        'الكتابة التطبيقية في فنون متعددة: المقال العلمي والأدبي، التلخيص، الرسائل، والخطب.',
        'مهارات المراجعة والتحرير اللغوي، علامات الترقيم، وفنون الإلقاء والخطابة المؤثرة.',
      ],
      outcomes: [
        {
          title: 'تعبير فصيح وأصيل',
          desc: 'كتابة نصوص عربية سلسة وسليمة نحويًا وأسلوبيًا دون تعثر أو تكلف.',
        },
        {
          title: 'صياغة المقالات والملخصات',
          desc: 'تخطيط وكتابة مقالات منظمة بمقدمات واضحة وحجج مترابطة وخواتيم محكمة.',
        },
        {
          title: 'مهارة الخطابة والإلقاء',
          desc: 'إعداد وإلقاء كلمات وخطب موجزة بلغة واضحة وثقة عالية أمام المستمعين.',
        },
      ],
      relatedSlugs: ['arabic-literature', 'modern-standard-arabic', 'arabic-grammar'],
      studyPlan: [
        {
          title: 'جماليات الجملة وسلامة الأسلوب',
          desc: 'بناء الجمل الفصيحة، دقة اختيار الأفعال وحروف الربط، وتفادي الأخطاء الأسلوبية الشائعة.',
        },
        {
          title: 'تماسك الفقرة ونماذج النثر البليغ',
          desc: 'قراءة نماذج مختارة من روائع النثر العربي والتدرب على بناء فقرات متماسكة المعنى.',
        },
        {
          title: 'كتابة المقالات العلمية والأدبية والتلخيص',
          desc: 'تطبيقات كتابية أسبوعية في المقال التحليلي والتلخيص والرسائل الرسمية مع تصحيح فردي.',
        },
        {
          title: 'فن الخطابة والتحرير اللغوي والتقييم المباشر',
          desc: 'إعداد خطب وكلمات قصيرة والتدرب على الإلقاء ومراجعة النصوص مباشرة مع المعلم.',
        },
      ],
    },
    'qaida-nuraniyyah': {
      title: 'القاعدة النورانية وتأسيس اللسان',
      tagline: 'تعليم مخارج الحروف والتهجي الصحيح وتأسيس القراءة والكتابة العربية للأطفال والناشئين باستخدام منهج القاعدة النورانية والتلقي التفاعلي.',
      path: 'مسار النشء والشباب',
      image: '/images/article_kids.png',
      duration: '24 ساعة',
      level: 'تمهيدي / للأطفال والناشئين',
      syllabus: 'القاعدة النورانية الميسّرة',
      importance:
        'التأسيس الصحيح لمخارج الحروف والتهجي منذ الصغر يبني لدى الطفل قراءة قرآنية واثقة وخالية من التعثر. وبأسلوب تفاعلي محبّب عبر دروس فردية على Zoom، ينتقل الطالب بتدرّج منهجي من الحرف المفرد حتى قراءة الآيات من المصحف.',
      whatYouLearn: [
        'التعرّف على الحروف الهجائية مفردة ومركبة في أول الكلمة ووسطها وآخرها بوضوح.',
        'نطق كل حرف من مخرجه الصحيح مع التمييز الصوتي بين الحروف المتقاربة.',
        'قراءة الحركات القصيرة (الفتحة والكسرة والضمة) والتنوين وحروف المد بإيقاع سليم.',
        'إتقان السكون والشدة ووصل الكلمات للانتقال السلس إلى قراءة قصار السور من المصحف.',
      ],
      outcomes: [
        {
          title: 'نطق سليم للحروف',
          desc: 'إخراج الحروف العربية بوضوح ودقة دون خلط بين الأصوات المتشابهة.',
        },
        {
          title: 'تهجٍّ وقراءة مستقلة',
          desc: 'قراءة الكلمات المشكولة وربط مقاطعها بثقة دون اعتماد على التلقين الكامل.',
        },
        {
          title: 'الاستعداد للقراءة من المصحف',
          desc: 'الانتقال الطبيعي من دروس القاعدة النورانية إلى تلاوة الفاتحة وقصار السور.',
        },
      ],
      relatedSlugs: ['juz-amma', 'quran-reading', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'الحروف المفردة وضبط الأصوات',
          desc: 'إتقان أسماء الحروف وأشكالها ومخارجها عبر تكرار صوتي ومرئي محبب للطفل.',
        },
        {
          title: 'الحروف المركبة والحركات القصيرة والتنوين',
          desc: 'ربط الحروف داخل الكلمة وقراءة الفتحة والكسرة والضمة والتنوين بدقة.',
        },
        {
          title: 'حروف المد والسكون والشدة',
          desc: 'التدرّب على المدود الطبيعية، والوقوف الصحيح على الساكن، ونطق الحرف المشدد.',
        },
        {
          title: 'تطبيقات قرآنية والانتقال للمصحف',
          desc: 'قراءة كلمات وآيات قرآنية مختارة وتهيئة الطفل لبدء تلاوة وحفظ جزء عم.',
        },
      ],
    },
    'juz-amma': {
      title: 'مأموريات التجويد وحفظ القرآن للنشء',
      tagline: 'مراجعة وتثبيت المحفوظ من القرآن الكريم لقصار السور (جزء عم) وتلقين التجويد العملي للأطفال بطرق تفاعلية مبسطة ومحببة لنفوسهم.',
      path: 'مسار النشء والشباب',
      image: '/images/course_quran.png',
      duration: '32 ساعة',
      level: 'تأسيسي / للناشئين',
      syllabus: 'جزء عم والتجويد العملي للطفل',
      importance:
        'حفظ جزء عم وتثبيته يربط الطفل بكتاب الله في صلاته اليومية وحياته منذ الصغر. يجمع المعلم الأزهري في هذا المسار بين التلقين الصوتي الصحيح، وتبسيط أحكام التجويد العملية، ونظام مراجعة مستمر يضمن رسوخ السور المحفوظة.',
      whatYouLearn: [
        'الاستماع للنموذج الصحيح وترديد الآيات بضبط الحركات والمخارج قبل الشروع في الحفظ.',
        'حفظ سور جزء عم بتدرّج يناسب عمر الطفل وقدرته من سورة الناس حتى سورة النبأ.',
        'تطبيق أحكام التجويد العملية الميسرة: الغنة، القلقلة، أزمنة المدود، والوقف الحسن.',
        'دورات مراجعة منتظمة تربط الحفظ الجديد بالسور السابقة لضمان ثبات المحفوظ.',
      ],
      outcomes: [
        {
          title: 'حفظ متقن لجزء عم',
          desc: 'تسميع قصار السور بثبات وطلاقة وتلاوتها بجمال في الصلوات اليومية.',
        },
        {
          title: 'تجويد عملي تلقائي',
          desc: 'تطبيق أسس النطق والغنة والمدود بسلاسة دون تعقيد نظري زائد.',
        },
        {
          title: 'عادة يومية محببة مع القرآن',
          desc: 'بناء علاقة إيجابية وورد مراجعة ثابت بالتشجيع المستمر والمتابعة الفردية.',
        },
      ],
      relatedSlugs: ['qaida-nuraniyyah', 'kids-salah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'سورة الفاتحة وقصار السور الأولى',
          desc: 'ضبط سورة الفاتحة وحفظ وتثبيت السور من الناس إلى القارعة مع تصحيح التلاوة.',
        },
        {
          title: 'السور الوسطى وتطبيقات التجويد العملي',
          desc: 'حفظ السور من العاديات إلى البلد مع التدرب العملي على الغنة والقلقلة والمدود.',
        },
        {
          title: 'السور الأطول في جزء عم ومهارة الربط',
          desc: 'التدرج في حفظ السور من الفجر إلى النبأ مع تقسيم الآيات وربط المقاطع.',
        },
        {
          title: 'ختم جزء عم والمراجعة التراكمية',
          desc: 'مراجعة شاملة وتسميع متدرج لتثبيت الجزء كاملاً والانتقال للجزء التالي بثقة.',
        },
      ],
    },
    'kids-salah': {
      title: 'ميكانيكا العبادات والآداب الإسلامية',
      tagline: 'تدريب عملي للطفل على كيفية الوضوء والصلاة الصحيحة وحفظ الأذكار الأساسية والآداب الإسلامية العامة في البيت والمدرسة والمعاملات.',
      path: 'مسار النشء والشباب',
      image: '/images/course_fiqh.png',
      duration: '28 ساعة',
      level: 'تأسيسي / للأطفال والناشئين',
      syllabus: 'دليل العبادات والآداب العملي للطفل',
      importance:
        'تعليم الطفل الطهارة والوضوء والصلاة بصورة عملية محبّبة يغرس في قلبه حب العبادة ويمنحه الثقة في أدائها بشكل صحيح. ويجمع هذا المقرر بين التطبيق الخطوة بخطوة للعبادات اليومية وبين الآداب الإسلامية في البيت والمدرسة والمسجد.',
      whatYouLearn: [
        'آداب الطهارة والنظافة وخطوات الوضوء الصحيح بالترتيب، وسنن الوضوء ونواقضه الميسرة.',
        'صفة الصلاة العملية: استقبال القبلة، تكبيرة الإحرام، القيام، الركوع، السجود، والتشهد.',
        'حفظ وضبط أذكار الصلاة ومعانيها المبسطة، ومعرفة أوقات الصلوات الخمس وعدد ركعاتها.',
        'آداب المسجد وصلاة الجماعة والجمعة والآداب العملية اليومية في البيت ومع الآخرين.',
      ],
      outcomes: [
        {
          title: 'إتقان الوضوء والصلاة باستقلال',
          desc: 'أداء الوضوء والصلوات الخمس بالترتيب الصحيح وبهدوء وخشوع يناسب عمر الطفل.',
        },
        {
          title: 'نطق سليم لأذكار الصلاة',
          desc: 'حفظ أذكار الركوع والسجود والتشهد والصلاة الإبراهيمية وفهم معانيها البسيطة.',
        },
        {
          title: 'تطبيق الآداب في الحياة اليومية',
          desc: 'الالتزام بآداب المسجد والنظافة والاحترام في البيت والمدرسة بشكل عملي.',
        },
      ],
      relatedSlugs: ['juz-amma', 'kids-adhkar', 'kids-ethics'],
      studyPlan: [
        {
          title: 'الطهارة وخطوات الوضوء العملي',
          desc: 'التدريب التفاعلي على خطوات الوضوء بالترتيب، ودعاء بعد الوضوء، وآداب النظافة.',
        },
        {
          title: 'حركات الصلاة وأركانها خطوة بخطوة',
          desc: 'تطبيق عملي للقيام والركوع والاعتدال والسجود والجلوس بين السجدتين والتسليم.',
        },
        {
          title: 'أذكار الصلاة والصلوات الخمس',
          desc: 'مراجعة دعاء الاستفتاح والتشهد والصلاة على النبي ﷺ ومعرفة أوقات وركعات كل صلاة.',
        },
        {
          title: 'آداب المسجد وبناء روتين الصلاة اليومي',
          desc: 'آداب صلاة الجماعة والجمعة وتحفيز الطفل على المحافظة على الصلاة بحب وانتظام.',
        },
      ],
    },
    'prophet-stories': {
      title: 'قصص الأنبياء والتاريخ الإسلامي المبسط',
      tagline: 'تدريس سير الأنبياء من آدم عليه السلام إلى خاتم النبيين ﷺ بأسلوب شيق ومبسط يناسب مدارك الأطفال والناشئين لبناء القدوات والأبطال.',
      path: 'مسار النشء والشباب',
      image: '/images/article_kids.png',
      duration: '30 ساعة',
      level: 'للأطفال والناشئين',
      syllabus: 'قصص الأنبياء الموثّقة للناشئة',
      importance:
        'القصص القرآني والنبوي هو أعظم وسيلة لبناء خيال الطفل الإيماني وتشكيل قدواته الصالحة. يقدم هذا المقرر قصص الأنبياء الكرام بسرد شيّق وموثّق يربط الطفل بالقرآن ويغرس فيه معاني التوكل والشجاعة والصبر والشكر.',
      whatYouLearn: [
        'قصص أوائل الأنبياء: آدم ونوح وهود وصالح وإبراهيم عليهم السلام وما فيها من دروس الإيمان.',
        'قصص الصبر والتوكل وحسن الظن بالله: يوسف وأيوب ويونس وموسى عليهم السلام بأسلوب مبسط.',
        'قصص داود وسليمان وعيسى عليهم السلام، ولمحات مضيئة من سيرة خاتم النبيين محمد ﷺ.',
        'مناقشات تفاعلية تربط عبر كل قصة بمواقف الطفل اليومية في الصدق والصبر وبر الوالدين.',
      ],
      outcomes: [
        {
          title: 'بناء قدوات إيمانية راسخة',
          desc: 'التعرف على الأنبياء والرسل والاقتداء بشجاعتهم وصدقهم وصبرهم في الحياة اليومية.',
        },
        {
          title: 'الارتباط بالقصص القرآني',
          desc: 'فهم أسماء الأنبياء ومواقفهم عند سماعها أو قراءتها في سور القرآن الكريم.',
        },
        {
          title: 'استخلاص الدروس العملية',
          desc: 'القدرة على استخراج العبرة التربوية والأخلاقية من كل قصة وتطبيقها في السلوك.',
        },
      ],
      relatedSlugs: ['kids-ethics', 'prophetic-seerah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'بداية الخلق والأنبياء الأوائل (آدم ونوح وإبراهيم)',
          desc: 'دروس الطاعة والتوبة والصبر في الدعوة ومحبة الله والانقياد لأمره.',
        },
        {
          title: 'قصص الصبر والعفو والرجاء (يوسف وأيوب ويونس)',
          desc: 'العفو عند المقدرة، والثبات عند الشدائد، واللجوء إلى الله بالدعاء في كل حال.',
        },
        {
          title: 'الشجاعة والشكر والرحمة (موسى وداود وسليمان وعيسى)',
          desc: 'الثقة بنصر الله، وشكر النعم، والتواضع والرحمة بالخلق.',
        },
        {
          title: 'خاتم النبيين ﷺ وروائع القصص القرآني',
          desc: 'محطات مضيئة من السيرة النبوية مع قصص أصحاب الكهف ووصايا لقمان الحكيم.',
        },
      ],
    },
    'kids-adhkar': {
      title: 'حفظ الأذكار النبوية والأدعية اليومية للطفل',
      tagline: 'مراجعة وحفظ الأذكار اليومية (أذكار الصباح والمساء، الطعام، النوم، السفر، الاستيقاظ) وتطبيقها في سلوك الطفل اليومي لربطه بالسنة الشريفة.',
      path: 'مسار النشء والشباب',
      image: '/images/course_quran.png',
      duration: '20 ساعة',
      level: 'تأسيسي / للأطفال والناشئين',
      syllabus: 'مختارات حصن المسلم للطفل',
      importance:
        'تعويد الطفل على ذكر الله في تفاصيل يومه يحوّل اللحظات العادية—كالاستيقاظ والطعام والخروج والنوم—إلى طمأنينة وشكر وارتباط عملي بسنة النبي ﷺ. يجمع المقرر بين الحفظ الصحيح للألفاظ وفهم معانيها بأسلوب محبّب.',
      whatYouLearn: [
        'أذكار اليوم والليلة: الاستيقاظ، اللبس، الطعام والشراب، دخول المنزل والخروج منه، والنوم.',
        'مختارات ميسرة من أذكار الصباح والمساء والمعوذات لتعويد الطفل على التحصين اليومي.',
        'أدعية المواقف المختلفة: السفر، المطر، دخول المسجد، زيارة المريض، وشكر من أحسن إليه.',
        'تصحيح النطق العربي للأدعية، وفهم معانيها البسيطة، ومتابعة تطبيقها اليومي بالتشجيع.',
      ],
      outcomes: [
        {
          title: 'تطبيق عملي للسنة اليومية',
          desc: 'ترديد الأدعية النبوية تلقائيًا في مواقفها اليومية داخل البيت وخارجه.',
        },
        {
          title: 'نطق عربي صحيح للأذكار',
          desc: 'حفظ صيغ الأذكار بلفظها الثابت وضبط حركاتها دون تحريف.',
        },
        {
          title: 'ارتباط قلبي واعي بالله',
          desc: 'فهم معنى الدعاء والذكر ليشعر الطفل بالأمان والشكر والمحبة لله تعالى.',
        },
      ],
      relatedSlugs: ['kids-salah', 'juz-amma', 'kids-ethics'],
      studyPlan: [
        {
          title: 'أذكار الاستيقاظ والصباح والطعام',
          desc: 'حفظ وفهم أذكار الاستيقاظ واللبس وبدء الطعام والانتهاء منه وشكر النعمة.',
        },
        {
          title: 'أذكار البيت والمسجد والسفر',
          desc: 'أدعية دخول المنزل والخروج منه، ودخول المسجد، وركوب الدابة والسيارة، وإفشاء السلام.',
        },
        {
          title: 'أذكار المساء والنوم والتحصين',
          desc: 'الأذكار الثابتة قبل النوم، والمعوذات، ومختارات يسيرة من أذكار الصباح والمساء.',
        },
        {
          title: 'أدعية المواقف اليومية والمراجعة التثبيتية',
          desc: 'أدعية المطر والوالدين وتفريج الكرب مع مراجعة تفاعلية شاملة لجميع الأذكار.',
        },
      ],
    },
    'kids-ethics': {
      title: 'التربية الأخلاقية والآداب الإسلامية العامة',
      tagline: 'غرس القيم الأخلاقية الأساسية (الصدق، الأمانة، بر الوالدين، احترام الكبير، الرحمة بالصغير) وتدريب الطفل على الآداب العامة والمعاملة الحسنة.',
      path: 'مسار النشء والشباب',
      image: '/images/course_fiqh.png',
      duration: '24 ساعة',
      level: 'للأطفال والناشئين',
      syllabus: 'مكارم الأخلاق والآداب النبوية للطفل',
      importance:
        'مكارم الأخلاق هي ثمرة الإيمان وأبرز ما يميّز شخصية الطفل المسلم في بيته ومدرسته ومجتمعه. عبر قصص تربوية وأحاديث نبوية قصيرة ومواقف عملية، يتدرب الطالب على الصدق والأمانة وبر الوالدين وضبط الغضب والرحمة بالآخرين.',
      whatYouLearn: [
        'الصدق والأمانة والوفاء بالوعد وانتقاء الكلمة الطيبة في الحديث مع الجميع.',
        'بر الوالدين، وتوقير الكبار، والرحمة بالإخوة الصغار، وآداب الاستئذان والتعاون في البيت.',
        'آداب الصداقة واللعب: المشاركة، الإنصاف، الاعتذار عند الخطأ، وضبط الغضب وتجنب السخرية.',
        'الشكر، والرفق بالحيوان والبيئة، وآداب استخدام الأجهزة، وحفظ أحاديث قصيرة في الأخلاق.',
      ],
      outcomes: [
        {
          title: 'سلوك أخلاقي عملي',
          desc: 'تحويل قيم الصدق والأمانة واللطف من كلمات نظرية إلى تصرفات يومية ملموسة.',
        },
        {
          title: 'آداب راقية مع الأسرة والأقران',
          desc: 'تحسين أسلوب الحوار والاحترام مع الوالدين والمعلمين والإخوة والزملاء.',
        },
        {
          title: 'وعي أخلاقي متوازن',
          desc: 'القدرة على اختيار التصرف الصحيح في مواقف المدرسة والبيت بثقة ومسؤولية.',
        },
      ],
      relatedSlugs: ['prophet-stories', 'kids-salah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'الصدق والأمانة والكلمة الطيبة',
          desc: 'قصص وأحاديث قصيرة ترسّخ الصدق، وحفظ الأمانة، واجتناب الكذب والأذى اللفظي.',
        },
        {
          title: 'بر الوالدين وآداب الأسرة والبيت',
          desc: 'تطبيقات يومية لإظهار المحبة والاحترام والامتنان للوالدين والرحمة بالإخوة.',
        },
        {
          title: 'آداب الصداقة والإنصاف وضبط الغضب',
          desc: 'التعاون، والمشاركة، والتسامح، وكظم الغيظ، واختيار الصحبة الطيبة.',
        },
        {
          title: 'المسؤولية والشكر والرحمة بالخلق',
          desc: 'المحافظة على الممتلكات والنظافة، والرفق بالحيوان، ومراجعة السلوكيات المكتسبة.',
        },
      ],
    },
  },
  fr: {
    'hadith-sciences': {
      title: 'Sciences & Terminologie du Hadith',
      tagline: 'Étude des critères de classification des hadiths, de la fiabilité des rapporteurs et de l’histoire de la codification de la Sunnah.',
      path: 'Sciences Islamiques',
      image: '/images/course_hadith.png',
      duration: '40 h',
      level: 'Fondateur / Académique',
      syllabus: 'Al-Bayquniyyah & Nukhbat al-Fikar',
      importance:
        'La science de la terminologie du Hadith (Mustalah al-Hadith) constitue la méthodologie rigoureuse élaborée par les savants pour authentifier les chaînes de transmission (Isnad) et préserver la Sunnah prophétique. Elle permet de lire les grands recueils avec discernement.',
      whatYouLearn: [
        'Définitions fondamentales (Sanad, Matn, Hadith, Athar) et histoire de la préservation de la Sunnah.',
        'Classification selon les voies de transmission : Mutawatir et Ahad (Mashhur, Aziz, Gharib).',
        'Critères d’authentification et de rejet : Sahih, Hasan, Daif, Mursal, Munqati et Mawdu.',
        'Critique des rapporteurs (Al-Jarh wa al-Ta’dil), défauts cachés (Ilal) et grandes sources du Hadith.',
      ],
      outcomes: [
        {
          title: 'Maîtrise des degrés du Hadith',
          desc: 'Distinguer avec précision les récits authentiques, bons, faibles et forgés selon les règles savantes.',
        },
        {
          title: 'Lecture critique de l’Isnad',
          desc: 'Comprendre les critères de continuité de la chaîne, d’intégrité et de précision des rapporteurs.',
        },
        {
          title: 'Étude des traités classiques',
          desc: 'Parcourir Al-Bayquniyyah et Nukhbat al-Fikar d’Ibn Hajar avec explication guidée.',
        },
      ],
      relatedSlugs: ['prophetic-seerah', 'principles-of-fiqh', 'islamic-fiqh'],
      studyPlan: [
        {
          title: 'Histoire de la Sunnah & notions clés',
          desc: 'Codification des hadiths, vocabulaire technique et introduction à Al-Bayquniyyah.',
        },
        {
          title: 'Hadiths acceptés (Mutawatir, Sahih, Hasan)',
          desc: 'Conditions d’authenticité, degrés du Sahih et du Hasan et présentation des recueils majeurs.',
        },
        {
          title: 'Hadiths faibles et causes de rejet',
          desc: 'Ruptures dans l’Isnad (Mursal, Mu’allaq, Munqati), défauts de rapporteurs et récits forgés.',
        },
        {
          title: 'Al-Jarh wa al-Ta’dil & mise en pratique',
          desc: 'Évaluation des rapporteurs, Six Recueils (Kutub al-Sittah) et exercices d’analyse appliquée.',
        },
      ],
    },
    'arabic-philology': {
      title: 'Philologie Arabe & Sémantique',
      tagline: 'Étude des caractéristiques uniques de la langue arabe, de la formation des mots, des synonymes et de l’histoire des grands dictionnaires.',
      path: 'Langue Arabe',
      image: '/images/course_arabic.png',
      duration: '36 h',
      level: 'Fondateur / Avancé',
      syllabus: 'Fiqh al-Lughah (Al-Tha’alibi)',
      importance:
        'La philologie arabe (Fiqh al-Lughah) éclaire la richesse sémantique des racines arabes et la précision des nuances de sens dans le Coran, la Sunnah et la littérature classique.',
      whatYouLearn: [
        'Spécificités de la langue arabe classique, dialectes anciens et harmonie phonétique des racines.',
        'Nuances sémantiques : différences subtiles entre quasi-synonymes (Al-Furuq) et polysémie.',
        'Dérivation lexicale (Ishtiqaq), formation des mots, arabisation et évolution du sens.',
        'Utilisation méthodique des grands dictionnaires classiques (Lisan al-Arab, Maqayis al-Lughah).',
      ],
      outcomes: [
        {
          title: 'Précision sémantique',
          desc: 'Saisir les nuances fines entre des termes proches dans les textes coraniques et littéraires.',
        },
        {
          title: 'Autonomie lexicographique',
          desc: 'Consulter directement les grands dictionnaires arabes classiques avec méthode.',
        },
        {
          title: 'Compréhension par les racines',
          desc: 'Relier les mots dérivés à l’idée centrale de leur racine pour approfondir la lecture.',
        },
      ],
      relatedSlugs: ['arabic-grammar', 'arabic-literature', 'quranic-arabic'],
      studyPlan: [
        {
          title: 'Fondements du Fiqh al-Lughah',
          desc: 'Objet de la philologie arabe, ouvrages de référence et caractéristiques structurelles de la langue.',
        },
        {
          title: 'Systèmes de dérivation (Ishtiqaq)',
          desc: 'Types de dérivation, champ sémantique des racines selon Ibn Faris et enrichissement lexical.',
        },
        {
          title: 'Nuances, synonymie & polysémie',
          desc: 'Étude des différences lexicales (Al-Furuq), des antonymes et de la polysémie sur exemples coraniques.',
        },
        {
          title: 'Écoles lexicographiques & pratique',
          desc: 'Exploration guidée des dictionnaires classiques et analyse sémantique de passages choisis.',
        },
      ],
    },
    'arabic-metrics': {
      title: 'Métrique (Arud) & Poésie Classique',
      tagline: 'Étude des 16 mètres poétiques arabes établis par Al-Khalil ibn Ahmad, et pratique de la scansion et des règles de rimes.',
      path: 'Langue Arabe',
      image: '/images/course_literature.png',
      duration: '30 h',
      level: 'Intermédiaire / Avancé',
      syllabus: 'Al-Kafi fi al-Arud wa al-Qawafi',
      importance:
        'La métrique arabe (Ilm al-Arud), codifiée par Al-Khalil ibn Ahmad, révèle la musicalité de la poésie classique et facilite la lecture rythmée des grands poèmes didactiques (Mutun).',
      whatYouLearn: [
        'Écriture prosodique (Kitabah Arudiyyah), unités syllabiques (Asbab, Awtad) et pieds rythmiques.',
        'Scansion pratique (Taqti’) des vers classiques à travers les 16 mètres poétiques (Buhur).',
        'Variations rythmiques admises (Zihafat et Ilal) et repérage des ruptures métriques.',
        'Science de la rime (Qafiyah) : structure, types de rimes et défauts à éviter.',
      ],
      outcomes: [
        {
          title: 'Scansion précise des vers',
          desc: 'Transcrire et scander un vers arabe classique pour identifier son mètre exact.',
        },
        {
          title: 'Aisance avec les poèmes didactiques',
          desc: 'Lire et mémoriser des textes versifiés comme l’Alfiya ou la Shatibiyyah avec rythme.',
        },
        {
          title: 'Sensibilité poétique',
          desc: 'Apprécier l’équilibre musical et les règles de rime de la poésie arabe traditionnelle.',
        },
      ],
      relatedSlugs: ['arabic-literature', 'creative-writing', 'alfiya-ibn-malik'],
      studyPlan: [
        {
          title: 'Écriture prosodique & unités métriques',
          desc: 'Règles de transcription prosodique, syllabes longues/brèves et pieds rythmiques fondamentaux.',
        },
        {
          title: 'Grands mètres classiques (Tawil, Kamil, Basit, Wafir)',
          desc: 'Scansion guidée des mètres les plus fréquents dans la poésie et les traités versifiés.',
        },
        {
          title: 'Autres mètres, Zihafat & Ilal',
          desc: 'Tour complet des 16 Buhur, variations permises et détection des anomalies métriques.',
        },
        {
          title: 'Science de la rime (Qafiyah) & ateliers',
          desc: 'Composantes de la rime, défauts classiques et exercices pratiques de scansion.',
        },
      ],
    },
    'creative-writing': {
      title: 'Rédaction Littéraire & Art Oratoire',
      tagline: 'Exercices pratiques d’écriture littéraire en prose, de rédaction d’essais académiques et d’art oratoire en arabe littéraire.',
      path: 'Langue Arabe',
      image: '/images/course_arabic.png',
      duration: '32 h',
      level: 'Intermédiaire / Avancé',
      syllabus: 'Modèles de prose classique & Insha’',
      importance:
        'Maîtriser l’expression écrite et orale en arabe littéraire (Fusha) transforme votre connaissance passive en éloquence active pour rédiger essais, synthèses et discours structurés.',
      whatYouLearn: [
        'Construction de paragraphes cohérents, connecteurs logiques et architecture claire d’un essai.',
        'Choix d’un vocabulaire juste et de tournures arabes authentiques loin des calques littéraux.',
        'Rédaction variée : essais académiques, résumés analytiques, lettres formelles et discours.',
        'Révision stylistique, ponctuation rigoureuse et techniques d’expression orale (Khatabah).',
      ],
      outcomes: [
        {
          title: 'Prose arabe fluide',
          desc: 'Rédiger en Fusha avec naturel, justesse grammaticale et élégance stylistique.',
        },
        {
          title: 'Essais structurés',
          desc: 'Organiser une introduction, une argumentation claire et une conclusion solide en arabe.',
        },
        {
          title: 'Aisance oratoire',
          desc: 'Préparer et présenter un court discours clair et convaincant en arabe littéraire.',
        },
      ],
      relatedSlugs: ['arabic-literature', 'modern-standard-arabic', 'arabic-grammar'],
      studyPlan: [
        {
          title: 'Justesse de la phrase & clarté du style',
          desc: 'Construire des phrases équilibrées, choisir les bons verbes et corriger les lourdeurs.',
        },
        {
          title: 'Cohésion du paragraphe & modèles classiques',
          desc: 'Étude de brefs textes de grands prosateurs et exercices de rédaction structurée.',
        },
        {
          title: 'Essais académiques, résumés & correspondance',
          desc: 'Productions écrites hebdomadaires corrigées en direct avec votre professeur.',
        },
        {
          title: 'Art oratoire (Khatabah) & révision critique',
          desc: 'Rédaction et prise de parole sur de courts discours avec retour personnalisé.',
        },
      ],
    },
    'qaida-nuraniyyah': {
      title: 'Qaida Nuraniyyah & Éveil à la Lecture',
      tagline: 'Apprentissage des points d’articulation des lettres, de l’écriture et de la lecture fluide du Coran grâce à la méthode Qaida Nuraniyyah.',
      path: 'Parcours Jeunesse',
      image: '/images/article_kids.png',
      duration: '24 h',
      level: 'Débutant / Enfants & Jeunes',
      syllabus: 'Al-Qaida al-Nuraniyyah',
      importance:
        'Un bon départ sur les lettres et leur prononciation évite les hésitations durables lors de la lecture du Coran. En séances individuelles bienveillantes sur Zoom, l’enfant avance pas à pas jusqu’à lire des versets de manière autonome.',
      whatYouLearn: [
        'Reconnaissance des 28 lettres arabes isolées et attachées en début, milieu et fin de mot.',
        'Prononciation nette de chaque lettre selon son point d’articulation grâce à la répétition guidée.',
        'Lecture fluide des voyelles courtes (Harakat), du Tanwin et des voyelles longues (Madd).',
        'Maîtrise du Sukun, de la Shaddah et assemblage des mots pour aborder le Mushaf sereinement.',
      ],
      outcomes: [
        {
          title: 'Prononciation claire des lettres',
          desc: 'Articuler distinctement les sons arabes sans confondre les lettres proches.',
        },
        {
          title: 'Lecture autonome des mots',
          desc: 'Déchiffrer et relier des mots vocalisés avec assurance et régularité.',
        },
        {
          title: 'Passage naturel au Coran',
          desc: 'Lire les premières sourates courtes directement dans le Mushaf.',
        },
      ],
      relatedSlugs: ['juz-amma', 'quran-reading', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'Lettres isolées & prononciation',
          desc: 'Découverte ludique des formes et des sons de chaque lettre arabe.',
        },
        {
          title: 'Lettres attachées, voyelles courtes & Tanwin',
          desc: 'Assemblage progressif des lettres avec Fathah, Kasrah, Dammah et Tanwin.',
        },
        {
          title: 'Prolongations (Madd), Sukun & Shaddah',
          desc: 'Lecture rythmée des voyelles longues, consonnes arrêtées et lettres doublées.',
        },
        {
          title: 'Mots coraniques & premiers versets',
          desc: 'Application sur des mots du Coran et transition vers Al-Fatihah et Juz Amma.',
        },
      ],
    },
    'juz-amma': {
      title: 'Mémorisation du Juz Amma pour Jeunes',
      tagline: 'Mémorisation des sourates courtes du Coran avec correction directe de la prononciation et respect du Tajwid de manière interactive.',
      path: 'Parcours Jeunesse',
      image: '/images/course_quran.png',
      duration: '32 h',
      level: 'Débutant / Jeunesse',
      syllabus: 'Juz Amma & Tajwid pratique',
      importance:
        'Le Juz Amma rassemble les sourates récitées chaque jour dans la prière. Nos professeurs diplômés d’Al-Azhar associent écoute attentive, habitudes simples de Tajwid et révisions régulières pour ancrer durablement chaque sourate.',
      whatYouLearn: [
        'Écoute du modèle et répétition verset par verset avec correction immédiate avant mémorisation.',
        'Mémorisation progressive du Juz Amma, d’An-Nas jusqu’à An-Naba, au rythme de l’enfant.',
        'Habitudes essentielles de Tajwid pratique : Ghunnah, Qalqalah, allongements (Madd) et arrêts.',
        'Boucles de révision régulières reliant les nouveaux versets aux sourates déjà apprises.',
      ],
      outcomes: [
        {
          title: 'Mémorisation solide du Juz Amma',
          desc: 'Réciter les sourates apprises avec aisance et constance dans la prière quotidienne.',
        },
        {
          title: 'Tajwid pratique naturel',
          desc: 'Appliquer les règles de base de prononciation et d’allongement sans surcharge théorique.',
        },
        {
          title: 'Routine coranique joyeuse',
          desc: 'Entretenir un lien affectueux et régulier avec le Coran grâce à un suivi bienveillant.',
        },
      ],
      relatedSlugs: ['qaida-nuraniyyah', 'kids-salah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'Al-Fatihah & premières sourates courtes',
          desc: 'Perfectionnement d’Al-Fatihah et mémorisation d’An-Nas jusqu’à Al-Qari’ah.',
        },
        {
          title: 'Sourates intermédiaires & Tajwid appliqué',
          desc: 'Mémorisation d’Al-Adiyat à Al-Balad avec mise en pratique de la Ghunnah et de la Qalqalah.',
        },
        {
          title: 'Sourates plus longues & enchaînement',
          desc: 'Progression d’Al-Fajr jusqu’à An-Naba par découpage adapté et liaisons entre versets.',
        },
        {
          title: 'Consolidation complète du Juz Amma',
          desc: 'Révisions cumulatives pour assurer la fluidité et préparer le Juz suivant.',
        },
      ],
    },
    'kids-salah': {
      title: 'Ablutions, Prière & Adab Pratique',
      tagline: 'Apprentissage pratique de la purification, de la prière, des invocations indispensables et des règles de comportement avec l’entourage.',
      path: 'Parcours Jeunesse',
      image: '/images/course_fiqh.png',
      duration: '28 h',
      level: 'Débutant / Enfants & Jeunes',
      syllabus: 'Guide pratique du culte et de l’Adab',
      importance:
        'Apprendre les ablutions et la prière avec clarté et douceur aide l’enfant à aimer ses actes d’adoration et à les accomplir correctement chaque jour, tout en cultivant le bon comportement à la maison et à la mosquée.',
      whatYouLearn: [
        'Propreté (Taharah) et étapes du Wudu dans l’ordre, avec les actes recommandés et ce qui l’annule.',
        'Déroulement complet de la prière : Qiblah, Takbir, station debout, Ruku, Sujud et Tashahhud.',
        'Prononciation juste et sens simple de chaque formule récitée pendant la Salah.',
        'Adab pratique au quotidien : comportement à la mosquée, prière du vendredi et respect des parents.',
      ],
      outcomes: [
        {
          title: 'Wudu et Salah en autonomie',
          desc: 'Effectuer les ablutions et les cinq prières quotidiennes dans le bon ordre et avec calme.',
        },
        {
          title: 'Formules de prière maîtrisées',
          desc: 'Réciter correctement les invocations de la prière tout en comprenant leur sens.',
        },
        {
          title: 'Bon comportement au quotidien',
          desc: 'Mettre en pratique l’Adab islamique à la maison, à l’école et à la mosquée.',
        },
      ],
      relatedSlugs: ['juz-amma', 'kids-adhkar', 'kids-ethics'],
      studyPlan: [
        {
          title: 'Purification (Taharah) & étapes du Wudu',
          desc: 'Apprentissage guidé du Wudu étape par étape et de l’invocation qui le suit.',
        },
        {
          title: 'Postures & enchaînement de la Salah',
          desc: 'Pratique claire de chaque posture : station debout, inclinaison, prosternation et salut final.',
        },
        {
          title: 'Paroles de la prière & cinq horaires',
          desc: 'Mémorisation des invocations de la prière et repérage des horaires et unités (rak’ahs).',
        },
        {
          title: 'Adab de la mosquée & habitudes quotidiennes',
          desc: 'Règles de la prière en groupe et mise en place d’une routine régulière et sereine.',
        },
      ],
    },
    'prophet-stories': {
      title: 'Histoires des Prophètes & Histoires du Coran',
      tagline: 'Découverte de la vie des messagers d’Allah, d’Adam à Muhammad ﷺ, racontée de manière captivante pour former des modèles de vertu.',
      path: 'Parcours Jeunesse',
      image: '/images/article_kids.png',
      duration: '30 h',
      level: 'Enfants & Jeunes',
      syllabus: 'Récits authentiques des Prophètes',
      importance:
        'Les récits coraniques nourrissent la foi et offrent aux jeunes des modèles vivants de confiance en Allah, de patience, de courage et de véracité, racontés avec fidélité aux sources et adaptés à leur âge.',
      whatYouLearn: [
        'Récits des premiers Prophètes : Adam, Nuh, Hud, Salih et Ibrahim (paix sur eux) et leurs leçons de foi.',
        'Récits de patience et de confiance : Yusuf, Ayyub, Yunus et Musa (paix sur eux) racontés clairement.',
        'Récits de Dawud, Sulayman, Isa (paix sur eux) et temps forts de la vie du Prophète Muhammad ﷺ.',
        'Échanges interactifs reliant chaque histoire coranique aux choix quotidiens de l’enfant.',
      ],
      outcomes: [
        {
          title: 'Modèles islamiques inspirants',
          desc: 'Connaître les Prophètes et s’inspirer de leur sincérité, de leur courage et de leur patience.',
        },
        {
          title: 'Lien vivant avec le Coran',
          desc: 'Reconnaître les figures et récits prophétiques lors de l’écoute ou de la lecture du Coran.',
        },
        {
          title: 'Leçons concrètes de foi',
          desc: 'Tirer des enseignements simples de gratitude, de pardon et de confiance en Allah.',
        },
      ],
      relatedSlugs: ['kids-ethics', 'prophetic-seerah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'Création & premiers Prophètes (Adam, Nuh, Ibrahim)',
          desc: 'Obéissance, repentir, persévérance dans le bien et attachement à Allah.',
        },
        {
          title: 'Épreuves, pardon & confiance (Yusuf, Ayyub, Yunus)',
          desc: 'Pardonner avec noblesse, rester patient dans l’épreuve et invoquer Allah.',
        },
        {
          title: 'Courage & gratitude (Musa, Dawud, Sulayman, Isa)',
          desc: 'Défendre la vérité, remercier Allah pour Ses bienfaits et faire preuve d’humilité.',
        },
        {
          title: 'Sceau des Prophètes ﷺ & récits du Coran',
          desc: 'Moments clés de la Sira accompagnés des récits des Gens de la Caverne et de Luqman.',
        },
      ],
    },
    'kids-adhkar': {
      title: 'Invocations & Adhkar pour le Quotidien',
      tagline: 'Mémorisation et pratique des invocations journalières (matin, soir, sommeil, repas, voyages) pour intégrer la présence divine au quotidien.',
      path: 'Parcours Jeunesse',
      image: '/images/course_quran.png',
      duration: '20 h',
      level: 'Débutant / Enfants & Jeunes',
      syllabus: 'Sélection jeunesse de Hisn al-Muslim',
      importance:
        'Se souvenir d’Allah dans les gestes simples du quotidien—se réveiller, manger, sortir, dormir—apporte sérénité et gratitude à l’enfant tout en lui faisant vivre la Sunnah naturellement.',
      whatYouLearn: [
        'Invocations de la journée : réveil, repas, entrée et sortie de la maison et coucher.',
        'Sélection accessible d’Adhkar du matin et du soir ainsi que les sourates protectrices.',
        'Invocations de circonstance : voyage, pluie, entrée à la mosquée et gratitude.',
        'Prononciation arabe soignée, explication simple du sens et suivi ludique des habitudes.',
      ],
      outcomes: [
        {
          title: 'Vivre la Sunnah chaque jour',
          desc: 'Réciter spontanément les invocations authentiques aux moments clés de la journée.',
        },
        {
          title: 'Prononciation fidèle',
          desc: 'Mémoriser chaque formule arabe clairement et sans déformation.',
        },
        {
          title: 'Lien apaisant avec Allah',
          desc: 'Comprendre les mots prononcés pour que le rappel soit sincère et rassurant.',
        },
      ],
      relatedSlugs: ['kids-salah', 'juz-amma', 'kids-ethics'],
      studyPlan: [
        {
          title: 'Réveil, matinée & repas',
          desc: 'Invocations du réveil, de l’habillement et du début et de la fin des repas.',
        },
        {
          title: 'Maison, mosquée & déplacements',
          desc: 'Entrer et sortir de la maison ou de la mosquée, voyager et saluer par le Salam.',
        },
        {
          title: 'Soir, sommeil & protection',
          desc: 'Invocations avant de dormir, sourates protectrices et essentiels du matin et du soir.',
        },
        {
          title: 'Moments particuliers & révision globale',
          desc: 'Invocations pour la pluie, les parents et les difficultés, suivies d’une révision ludique.',
        },
      ],
    },
    'kids-ethics': {
      title: 'Éducation Morale & Nobles Vertus',
      tagline: 'Génération de comportements moraux (honnêteté, générosité, respect des parents, entraide) à travers des ateliers interactifs basés sur les textes.',
      path: 'Parcours Jeunesse',
      image: '/images/course_fiqh.png',
      duration: '24 h',
      level: 'Enfants & Jeunes',
      syllabus: 'Vertus prophétiques & Adab jeunesse',
      importance:
        'Le noble caractère (Akhlaq) est au cœur du message prophétique. À travers des récits adaptés, de courts hadiths et des mises en situation concrètes, l’enfant cultive l’honnêteté, le respect des parents, la bienveillance et la maîtrise de soi.',
      whatYouLearn: [
        'Honnêteté, loyauté (Amanah), respect de la parole donnée et paroles bienveillantes.',
        'Respect et bonté envers les parents (Birr al-Walidayn), les aînés et les plus jeunes.',
        'Amitié saine, partage, excuses sincères, gestion de la colère et refus de la moquerie.',
        'Gratitude, soin envers la nature et les animaux, et mémorisation de courts hadiths sur le caractère.',
      ],
      outcomes: [
        {
          title: 'Vertus mises en pratique',
          desc: 'Traduire l’honnêteté, la douceur et la générosité dans les gestes de tous les jours.',
        },
        {
          title: 'Relations familiales harmonieuses',
          desc: 'S’adresser avec respect et écoute aux parents, enseignants, frères, sœurs et amis.',
        },
        {
          title: 'Sens des responsabilités',
          desc: 'Faire des choix réfléchis et respectueux à la maison comme à l’école.',
        },
      ],
      relatedSlugs: ['prophet-stories', 'kids-salah', 'kids-adhkar'],
      studyPlan: [
        {
          title: 'Véracité, loyauté & bonne parole',
          desc: 'Histoires et courts hadiths sur l’honnêteté, la confiance et la douceur du langage.',
        },
        {
          title: 'Respect des parents & harmonie familiale',
          desc: 'Gestes concrets d’attention, d’entraide et de gratitude au sein du foyer.',
        },
        {
          title: 'Amitié, partage & maîtrise de la colère',
          desc: 'Équité, pardon, gestion des émotions et respect de ses camarades.',
        },
        {
          title: 'Responsabilité, gratitude & bienveillance',
          desc: 'Soin des affaires, bonté envers les créatures et bilan personnel des progrès.',
        },
      ],
    },
  },
};
