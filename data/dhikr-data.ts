import { DhikrTemplate } from '@/lib/types';

export const dhikrTemplates: DhikrTemplate[] = [
  // ===== MORNING =====
  {
    id: 'morning_1',
    title: 'সকালের তাসবিহ',
    category: 'morning',
    arabicText: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Asbahna wa asbahal mulku lillah, walhamdu lillah',
    translation:
      'আমরা সকালে উপনীত হলাম এবং সকল রাজত্ব আল্লাহর জন্য, সকল প্রশংসা আল্লাহর জন্য।',
    benefits: 'সকালে পড়লে দিনটি বরকতময় হয়।',
    targetCount: 1,
  },
  {
    id: 'morning_2',
    title: 'সকালের দুআ - সুরক্ষা',
    category: 'morning',
    arabicText:
      'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
    transliteration:
      'Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu wa ilaykan-nushur',
    translation:
      'হে আল্লাহ! তোমার নামে আমরা সকালে উপনীত হলাম, তোমার নামে সন্ধ্যায় উপনীত হলাম, তোমার নামে বাঁচি, তোমার নামে মরি এবং তোমার কাছেই পুনরুত্থান।',
    targetCount: 1,
  },
  {
    id: 'morning_3',
    title: 'আয়াতুল কুরসি',
    category: 'morning',
    arabicText:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
    transliteration:
      "Allahu la ilaha illa huwal hayyul qayyum, la ta'khudhuhu sinatun wa la nawm",
    translation:
      'আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই। তিনি চিরঞ্জীব, সর্বসত্তার ধারক। তাঁকে তন্দ্রা ও নিদ্রা স্পর্শ করে না।',
    benefits: 'সকাল-সন্ধ্যায় পড়লে জিন-শয়তান থেকে সুরক্ষা পাওয়া যায়।',
    targetCount: 1,
  },
  {
    id: 'morning_4',
    title: 'সকালের তাসবিহ ১০০ বার',
    category: 'morning',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'Subhanallahi wa bihamdih',
    translation: 'আল্লাহ পবিত্র এবং তাঁর প্রশংসা।',
    benefits:
      'যে ব্যক্তি সকালে ও সন্ধ্যায় ১০০ বার পড়বে, কিয়ামতের দিন তার চেয়ে উত্তম কেউ আসবে না।',
    targetCount: 100,
  },
  {
    id: 'morning_5',
    title: 'সাইয়্যিদুল ইস্তিগফার',
    category: 'morning',
    arabicText:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ',
    transliteration:
      'Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana abduk',
    translation:
      'হে আল্লাহ! তুমি আমার রব, তুমি ছাড়া কোনো ইলাহ নেই। তুমি আমাকে সৃষ্টি করেছ এবং আমি তোমার বান্দা।',
    benefits: 'সকালে পড়ে সেদিন মারা গেলে জান্নাতি।',
    targetCount: 1,
  },

  // ===== EVENING =====
  {
    id: 'evening_1',
    title: 'সন্ধ্যার তাসবিহ',
    category: 'evening',
    arabicText: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Amsayna wa amsal mulku lillah, walhamdu lillah',
    translation:
      'আমরা সন্ধ্যায় উপনীত হলাম এবং সকল রাজত্ব আল্লাহর জন্য, সকল প্রশংসা আল্লাহর জন্য।',
    targetCount: 1,
  },
  {
    id: 'evening_2',
    title: 'সন্ধ্যার সুরক্ষার দুআ',
    category: 'evening',
    arabicText:
      'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    translation:
      'আমি আল্লাহর পরিপূর্ণ কালেমাসমূহের মাধ্যমে তাঁর সৃষ্টির অনিষ্ট থেকে আশ্রয় চাই।',
    benefits: 'সন্ধ্যায় ৩ বার পড়লে সেই রাতে কোনো বিষ ক্ষতি করতে পারবে না।',
    targetCount: 3,
  },
  {
    id: 'evening_3',
    title: 'আয়াতুল কুরসি (সন্ধ্যা)',
    category: 'evening',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
    transliteration: 'Allahu la ilaha illa huwal hayyul qayyum',
    translation:
      'আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই। তিনি চিরঞ্জীব, সর্বসত্তার ধারক।',
    benefits: 'সন্ধ্যায় পড়লে সকাল পর্যন্ত সুরক্ষিত থাকবে।',
    targetCount: 1,
  },
  {
    id: 'evening_4',
    title: 'সন্ধ্যার তাসবিহ ১০০ বার',
    category: 'evening',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'Subhanallahi wa bihamdih',
    translation: 'আল্লাহ পবিত্র এবং তাঁর প্রশংসা।',
    targetCount: 100,
  },

  // ===== AFTER FAJR =====
  {
    id: 'fajr_1',
    title: 'ফজরের পর তাসবিহ',
    category: 'after_fajr',
    arabicText: 'سُبْحَانَ اللَّهِ',
    transliteration: 'Subhanallah',
    translation: 'আল্লাহ পবিত্র।',
    targetCount: 33,
  },
  {
    id: 'fajr_2',
    title: 'ফজরের পর তাহমিদ',
    category: 'after_fajr',
    arabicText: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'সকল প্রশংসা আল্লাহর জন্য।',
    targetCount: 33,
  },
  {
    id: 'fajr_3',
    title: 'ফজরের পর তাকবির',
    category: 'after_fajr',
    arabicText: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'আল্লাহ সর্বমহান।',
    targetCount: 34,
  },
  {
    id: 'fajr_4',
    title: 'ফজরের পর কালিমা',
    category: 'after_fajr',
    arabicText:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul mulku wa lahul hamdu wa huwa ala kulli shay'in qadir",
    translation:
      'আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি একক, তাঁর কোনো শরিক নেই। রাজত্ব তাঁর, প্রশংসা তাঁর এবং তিনি সব কিছুর উপর ক্ষমতাবান।',
    targetCount: 10,
  },

  // ===== AFTER DHUHR =====
  {
    id: 'dhuhr_1',
    title: 'যোহরের পর তাসবিহ',
    category: 'after_dhuhr',
    arabicText: 'سُبْحَانَ اللَّهِ',
    transliteration: 'Subhanallah',
    translation: 'আল্লাহ পবিত্র।',
    targetCount: 33,
  },
  {
    id: 'dhuhr_2',
    title: 'যোহরের পর তাহমিদ',
    category: 'after_dhuhr',
    arabicText: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'সকল প্রশংসা আল্লাহর জন্য।',
    targetCount: 33,
  },
  {
    id: 'dhuhr_3',
    title: 'যোহরের পর তাকবির',
    category: 'after_dhuhr',
    arabicText: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'আল্লাহ সর্বমহান।',
    targetCount: 34,
  },

  // ===== AFTER ASR =====
  {
    id: 'asr_1',
    title: 'আসরের পর তাসবিহ',
    category: 'after_asr',
    arabicText: 'سُبْحَانَ اللَّهِ',
    transliteration: 'Subhanallah',
    translation: 'আল্লাহ পবিত্র।',
    targetCount: 33,
  },
  {
    id: 'asr_2',
    title: 'আসরের পর তাহমিদ',
    category: 'after_asr',
    arabicText: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'সকল প্রশংসা আল্লাহর জন্য।',
    targetCount: 33,
  },
  {
    id: 'asr_3',
    title: 'আসরের পর তাকবির',
    category: 'after_asr',
    arabicText: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'আল্লাহ সর্বমহান।',
    targetCount: 34,
  },

  // ===== AFTER MAGHRIB =====
  {
    id: 'maghrib_1',
    title: 'মাগরিবের পর তাসবিহ',
    category: 'after_maghrib',
    arabicText: 'سُبْحَانَ اللَّهِ',
    transliteration: 'Subhanallah',
    translation: 'আল্লাহ পবিত্র।',
    targetCount: 33,
  },
  {
    id: 'maghrib_2',
    title: 'মাগরিবের পর তাহমিদ',
    category: 'after_maghrib',
    arabicText: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'সকল প্রশংসা আল্লাহর জন্য।',
    targetCount: 33,
  },
  {
    id: 'maghrib_3',
    title: 'মাগরিবের পর তাকবির',
    category: 'after_maghrib',
    arabicText: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'আল্লাহ সর্বমহান।',
    targetCount: 34,
  },

  // ===== AFTER ISHA =====
  {
    id: 'isha_1',
    title: 'ইশার পর তাসবিহ',
    category: 'after_isha',
    arabicText: 'سُبْحَانَ اللَّهِ',
    transliteration: 'Subhanallah',
    translation: 'আল্লাহ পবিত্র।',
    targetCount: 33,
  },
  {
    id: 'isha_2',
    title: 'ইশার পর তাহমিদ',
    category: 'after_isha',
    arabicText: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'সকল প্রশংসা আল্লাহর জন্য।',
    targetCount: 33,
  },
  {
    id: 'isha_3',
    title: 'ইশার পর তাকবির',
    category: 'after_isha',
    arabicText: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'আল্লাহ সর্বমহান।',
    targetCount: 34,
  },

  // ===== SPECIAL =====
  {
    id: 'special_1',
    title: 'দরুদ শরিফ',
    category: 'special',
    arabicText: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ',
    transliteration: 'Allahumma salli ala Muhammadin wa ala ali Muhammad',
    translation:
      'হে আল্লাহ! মুহাম্মদ (সা.) এবং তাঁর পরিবারের উপর রহমত বর্ষণ করো।',
    benefits: 'দরুদ পড়লে আল্লাহ ১০টি রহমত নাযিল করেন।',
    targetCount: 100,
  },
  {
    id: 'special_2',
    title: 'ইস্তিগফার',
    category: 'special',
    arabicText: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    translation: 'আমি আল্লাহর কাছে ক্ষমা চাই।',
    benefits: 'ইস্তিগফার পাপ মোচন করে এবং রিযিক বৃদ্ধি করে।',
    targetCount: 100,
  },
  {
    id: 'special_3',
    title: 'লা ইলাহা ইল্লাল্লাহ',
    category: 'special',
    arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ',
    transliteration: 'La ilaha illallah',
    translation: 'আল্লাহ ছাড়া কোনো ইলাহ নেই।',
    benefits: 'সর্বোত্তম যিকর।',
    targetCount: 100,
  },
  {
    id: 'special_4',
    title: 'সুবহানাল্লাহি ওয়া বিহামদিহি',
    category: 'special',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',
    transliteration: 'Subhanallahi wa bihamdih, subhanallahil azim',
    translation: 'আল্লাহ পবিত্র এবং তাঁর প্রশংসা, মহান আল্লাহ পবিত্র।',
    benefits: 'মিযানে অত্যন্ত ভারী দুটি বাক্য।',
    targetCount: 100,
  },
];
