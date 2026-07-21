import { QuizQuestion } from '../types';

export interface ExamLevelQuestions {
  easy: QuizQuestion[];
  moderate: QuizQuestion[];
  hard: QuizQuestion[];
}

export const EXAM_LEVELS: ExamLevelQuestions = {
  easy: [
    {
      id: "exam_e1",
      type: "multiple-choice",
      questionText: "What is the primary grammatical effect of introducing 'Inna' (إنّ) into a nominal sentence?",
      options: [
        "It changes the subject (Mubtada) into the accusative state (mansoob with fatha) while the predicate (Khabar) remains nominative.",
        "It changes the predicate (Khabar) into the accusative state (mansoob) while the subject remains nominative.",
        "It changes both the subject and the predicate into the genitive state (majroor with kasra).",
        "It has no grammatical effect other than changing the meaning."
      ],
      correctAnswer: "It changes the subject (Mubtada) into the accusative state (mansoob with fatha) while the predicate (Khabar) remains nominative.",
      explanation: "Inna (إنّ) is an accusative particle (حرف مشبه بالفعل). It enters a nominal sentence, transforming the subject into its accusative noun (اسم إنّ) and leaving the predicate in its nominative state (خبر إنّ)."
    },
    {
      id: "exam_e2",
      type: "multiple-choice",
      questionText: "Choose the correct conjugation of 'Inna' combined with the first-person singular pronoun 'أنا' (I):",
      options: [
        "إنَّكَ",
        "إنَّهُ",
        "إنَّني / إنِّي",
        "إنَّنا"
      ],
      correctAnswer: "إنَّني / إنِّي",
      explanation: "When combined with 'أنا' (I), 'Inna' can be conjugated as either 'إنَّني' (with a protective nun) or 'إنِّي'. Both forms are highly correct and used in classical Arabic."
    },
    {
      id: "exam_e3",
      type: "fill-in-the-blank",
      questionText: "Complete the sentence with the correct conjugation of Laysa for 'هي' (she): 'آمنةُ ... بطبيبةٍ.'",
      options: [
        "ليسَ",
        "ليستْ",
        "لستِ",
        "لسنَ"
      ],
      correctAnswer: "ليستْ",
      explanation: "For the third-person singular feminine pronoun 'هي' (Aminah), the negation verb 'ليسَ' conjugates to 'ليستْ' by appending the silent 'ta' of femininity (تاء التأنيث الساكنة)."
    },
    {
      id: "exam_e4",
      type: "translation",
      questionText: "Identify the correct translation for 'I am not a doctor' using the preferred prepositional predicate structure:",
      options: [
        "لستُ بطبيبٍ",
        "لستَ بطبيبٍ",
        "ليسَ بطبيبٍ",
        "لسنا بطبيبٍ"
      ],
      correctAnswer: "لستُ بطبيبٍ",
      explanation: "The first-person singular conjugation of Laysa is 'لستُ'. In classical Arabic, it is highly preferred to prefix the predicate of Laysa with the extra preposition 'بِـ' (bi), making the predicate majroor in vocalization but accusative in position."
    },
    {
      id: "exam_e5",
      type: "multiple-choice",
      questionText: "What grammatical pattern do comparative and superlative adjectives (like 'أطولُ' - taller, 'أحسنُ' - better) follow?",
      options: [
        "فَعِيلٌ",
        "أَفْعَلُ",
        "فَاعِلٌ",
        "مَفْعُولٌ"
      ],
      correctAnswer: "أَفْعَلُ",
      explanation: "Comparative and superlative adjectives (Ism Al-Tafdeel) follow the pattern 'أَفْعَلُ' (Af'alu). This pattern is a diptote (ممنوع من الصرف), meaning it does not accept tanween."
    },
    {
      id: "exam_e6",
      type: "multiple-choice",
      questionText: "Which of the following particles does NOT belong to the 'Sisters of Inna' (إنّ وأخواتها)?",
      options: [
        "لعلَّ (Perhaps / Hopefully)",
        "لكنَّ (But / However)",
        "ليسَ (Is/Are Not)",
        "إنَّ (Indeed)"
      ],
      correctAnswer: "ليسَ (Is/Are Not)",
      explanation: "Laysa (ليسَ) is a deficient verb of negation (sister of Kana) rather than a nominal particle (sister of Inna). It has a different grammatical mechanism, keeping the subject marfoo and making the predicate mansoob."
    },
    {
      id: "exam_e7",
      type: "case-ending",
      questionText: "Choose the correct spelling of the number eleven followed by the masculine noun 'كوكب' (star) as mentioned in Surah Yusuf:",
      questionArabic: "إِنِّي رَأَيْتُ ... كَوْكَبًا",
      options: [
        "أحدَ عشرَ",
        "أحدُ عشرُ",
        "إحدى عشرةَ",
        "اثنا عشرَ"
      ],
      correctAnswer: "أحدَ عشرَ",
      explanation: "For masculine counted nouns (مذكر), the number eleven is 'أحدَ عشرَ'. Both parts are compound numbers that are indeclinable on fatha (مبني على فتح الجزأين)."
    },
    {
      id: "exam_e8",
      type: "multiple-choice",
      questionText: "Negate the sentence 'البيتُ كبيرٌ' (The house is big) using 'ليسَ' with a direct accusative predicate (no preposition):",
      options: [
        "ليسَ البيتُ كبيراً",
        "ليسَ البيتَ كبيرٌ",
        "ليسَ البيتِ كبيرٍ",
        "ليسَ البيتُ كبيرٌ"
      ],
      correctAnswer: "ليسَ البيتُ كبيراً",
      explanation: "Laysa (ليسَ) operates on a nominal sentence. It keeps the subject nominative (البيتُ remains marfoo with damma) and makes the predicate accusative (كبيرٌ becomes كبيراً in the accusative state)."
    },
    {
      id: "exam_e9",
      type: "translation",
      questionText: "Translate into Arabic: 'This book is better than that one.'",
      options: [
        "هذا الكتابُ أحسنُ مِنْ ذلِكَ.",
        "هذا الكتابُ أحسنَ مِنْ ذلِكَ.",
        "هذا الكتابُ حسنٌ مِنْ ذلِكَ.",
        "هذا الكتابُ أحسنُ في ذلِكَ."
      ],
      correctAnswer: "هذا الكتابُ أحسنُ مِنْ ذلِكَ.",
      explanation: "Comparative sentences are formed by putting the adjective on the pattern 'أفعلُ' (أحسنُ - better) followed by the preposition 'مِنْ' (than) and the object of comparison in the genitive."
    },
    {
      id: "exam_e10",
      type: "multiple-choice",
      questionText: "Translate the conjugated particle 'إنَّهُمْ':",
      options: [
        "Indeed you all (masculine)",
        "Indeed they (masculine plural)",
        "Indeed they (feminine plural)",
        "Indeed we"
      ],
      correctAnswer: "Indeed they (masculine plural)",
      explanation: "'إنَّهُمْ' is 'إنّ' (indeed) combined with 'هُمْ' (they, masculine plural)."
    }
  ],
  moderate: [
    {
      id: "exam_m1",
      type: "case-ending",
      questionText: "Select the correct sentence where 'Inna' acts upon the sound masculine plural subject 'المعلمون' (the teachers):",
      options: [
        "إنَّ المعلمينَ في الفصلِ.",
        "إنَّ المعلمونَ في الفصلِ.",
        "إنَّ المعلمِينَ في الفصلَ.",
        "إنَّ المعلمونِ في الفصلِ."
      ],
      correctAnswer: "إنَّ المعلمينَ في الفصلِ.",
      explanation: "The subject of Inna (اسم إنّ) must be in the accusative (mansoob) state. For sound masculine plural nouns (جمع المذكر السالم), the accusative marker is the letters 'ya' and 'nun' (ـينَ), resulting in 'المعلمينَ'."
    },
    {
      id: "exam_m2",
      type: "fill-in-the-blank",
      questionText: "Negate this statement for the plural female subject: 'الطالباتُ ... في المكتبةِ.' (The female students are not in the library.)",
      options: [
        "لسنَ",
        "ليسوا",
        "ليستْ",
        "لستُنَّ"
      ],
      correctAnswer: "لسنَ",
      explanation: "For third-person feminine plural 'هنَّ' (referring to the female students 'الطالباتُ'), Laysa conjugates to 'لسنَ'. The weak letter 'ya' (ي) is dropped because of the meeting of two silent letters."
    },
    {
      id: "exam_m3",
      type: "multiple-choice",
      questionText: "Which is the correct grammatical form to express '15 books' in Arabic? (Note: 'كتاب' is masculine)",
      options: [
        "خمسةَ عشرَ كتاباً",
        "خمسَ عشرةَ كتاباً",
        "خمسةَ عشرَ كتابٌ",
        "خمسةُ عشرُ كتاباً"
      ],
      correctAnswer: "خمسةَ عشرَ كتاباً",
      explanation: "For numbers 13-19 with masculine nouns, the unit part (3-9) must be feminine (ends with 'ـة') and the tens part 'عشر' must be masculine (matches noun). The entire compound is indeclinable on double fatha. The counted noun must be singular accusative ('كتاباً')."
    },
    {
      id: "exam_m4",
      type: "multiple-choice",
      questionText: "Conjugate Laysa for the pronoun 'أنتُم' (you all, masculine plural):",
      options: [
        "لستُمْ",
        "ليسوا",
        "لستُنَّ",
        "لسنا"
      ],
      correctAnswer: "لستُمْ",
      explanation: "The second-person masculine plural conjugation of Laysa is 'لستُمْ' ('you all are not')."
    },
    {
      id: "exam_m5",
      type: "translation",
      questionText: "How do you translate: 'Hamid is the tallest student in the class'?",
      options: [
        "حامدٌ أطولُ طالبٍ في الفصلِ.",
        "حامدٌ أطولَ طالبٍ في الفصلِ.",
        "حامدٌ أطولُ طالباً في الفصلِ.",
        "حامدٌ أطولُ طالبٌ في الفصلِ."
      ],
      correctAnswer: "حامدٌ أطولُ طالبٍ في الفصلِ.",
      explanation: "The superlative is structured as an Idafah (Mudaf and Mudaf Ilayh). The superlative adjective 'أطولُ' (Af'alu, diptote) acts as the Mudaf, and the following noun 'طالبٍ' (student) acts as Mudaf Ilayh, taking the genitive case (kasra)."
    },
    {
      id: "exam_m6",
      type: "fill-in-the-blank",
      questionText: "Fill in the correct sister of Inna to mean 'but': 'الامتحانُ صعبٌ ... حامداً نجحَ.' (The exam is difficult but Hamid succeeded.)",
      options: [
        "ولكنَّ",
        "لعلَّ",
        "لستَ",
        "إنَّ"
      ],
      correctAnswer: "ولكنَّ",
      explanation: "Lakinna (لكنّ - but/however) is a sister of Inna. It is used to correct or contrast a statement (Istidrak), and it makes its subject 'حامداً' accusative."
    },
    {
      id: "exam_m7",
      type: "multiple-choice",
      questionText: "Select the grammatically correct written phrase for '20 students':",
      options: [
        "عشرونَ طالباً",
        "عشرونَ طلابٍ",
        "عشرونَ طالباًٌ",
        "عشرةَ طالباً"
      ],
      correctAnswer: "عشرونَ طالباً",
      explanation: "Decade numbers like 'عشرونَ' (twenty) take a counted noun (Tamyeez) that is singular, accusative, and has tanween fatha ('طالباً')."
    },
    {
      id: "exam_m8",
      type: "translation",
      questionText: "Translate the sentence 'I am not lazy' using direct accusative negation (note: lazy is 'كسلانُ'):",
      options: [
        "لستُ كسلاناً",
        "لستُ كسلانَ",
        "لستَ كسلاناً",
        "لستُ كسلانٌ"
      ],
      correctAnswer: "لستُ كسلاناً",
      explanation: "Although 'كسلانُ' is a diptote, when it is placed in the direct accusative case (mansoob) without a preposition, it takes fatha with an alif if declinable or if singular adjective. In Book 2 context, 'كسلاناً' is the direct accusative. (Note: using 'لستُ بكسلانَ' is the prepositional genitive form)."
    },
    {
      id: "exam_m9",
      type: "multiple-choice",
      questionText: "Which is the correct representation of Inna combined with the first-person plural pronoun 'نحنُ' (We)?",
      options: [
        "Both إنَّنا and إنَّا are grammatically correct",
        "Only إنَّنا is correct",
        "Only إنَّا is correct",
        "إنَّتُمْ"
      ],
      correctAnswer: "Both إنَّنا and إنَّا are grammatically correct",
      explanation: "When combined with 'نحنُ', both the uncontracted 'إنَّنا' and the contracted 'إنَّا' are valid and common in classical Arabic."
    },
    {
      id: "exam_m10",
      type: "multiple-choice",
      questionText: "In the sentence 'لستُ بكسلانَ' (I am not lazy), why does the word 'كسلانَ' end with a fatha even though the preposition 'بِـ' precedes it?",
      options: [
        "Because 'كسلانُ' is a diptote (ممنوع من الصرف) on the pattern 'فَعْلَانُ', which takes a fatha instead of a kasra in the genitive state.",
        "Because Laysa always forces its predicate to have a fatha.",
        "It is a typo; it should end with a kasra 'بكسلانِ'.",
        "Because it represents the subject of the sentence."
      ],
      correctAnswer: "Because 'كسلانُ' is a diptote (ممنوع من الصرف) on the pattern 'فَعْلَانُ', which takes a fatha instead of a kasra in the genitive state.",
      explanation: "Diptotes (الممنوع من الصرف) do not take tanween, and when they are in the genitive case (majroor) due to a preposition (like 'بِـ'), they take a single fatha instead of a kasra."
    }
  ],
  hard: [
    {
      id: "exam_h1",
      type: "multiple-choice",
      questionText: "Explain the phonetic reason why the weak letter 'ya' is dropped in the conjugation 'لَسْنَ' (they women are not) but kept in 'لَيْسَتْ' (she is not):",
      options: [
        "In 'لَسْنَ', the root consonant 'س' takes a sukoon before the plural nun agent suffix, causing a meeting of two silent letters (ya and seen), which results in dropping the weak letter 'ya'.",
        "In 'لَيْسَتْ', the silent 'ta' is a pronoun, while in 'لَسْنَ', the 'nun' is not a pronoun.",
        "It is an arbitrary spelling convention that has no phonetic reasoning.",
        "Because 'لسْنَ' is in the subjunctive mood."
      ],
      correctAnswer: "In 'لَسْنَ', the root consonant 'س' takes a sukoon before the plural nun agent suffix, causing a meeting of two silent letters (ya and seen), which results in dropping the weak letter 'ya'.",
      explanation: "When Laysa is conjugated for feminine plural 'هنَّ', the suffix is 'ـنَ', which requires placing a sukoon on the third root letter 'seen' (لَيْسْنَ). Since the weak letter 'ya' (ي) naturally has a sukoon, we get the meeting of two unvoweled consonants (إلتقاء الساكنين). To resolve this, the weak letter is dropped, resulting in 'لَسْنَ'. In 'ليستْ', the 'seen' has a fatha (لَيْسَتْ), so no two sukoons meet."
    },
    {
      id: "exam_h2",
      type: "translation",
      questionText: "Identify the correct Arabic translation for 'Indeed, this watch is expensive'. (Note: watch 'ساعة' is feminine, and 'expensive' is 'غالٍ'):",
      options: [
        "إنَّ هذهِ الساعةَ غاليةٌ.",
        "إنَّ هذهِ الساعةُ غالٍ.",
        "إنَّ هذهِ الساعةَ غالٍ.",
        "إنَّ هذهِ الساعةِ غاليةٍ."
      ],
      correctAnswer: "إنَّ هذهِ الساعةَ غاليةٌ.",
      explanation: "'الساعة' is feminine, so its predicate must be feminine 'غاليةٌ' (not 'غالٍ' which is masculine). 'هذهِ الساعةَ' is the noun of Inna (mansoob, so the badal 'الساعةَ' takes fatha). 'غاليةٌ' is the predicate of Inna (marfoo with damma)."
    },
    {
      id: "exam_h3",
      type: "case-ending",
      questionText: "Negate the sentence 'المهندسونَ مجتهدونَ' (The engineers are hardworking) using Laysa with the preposition 'بِـ' attached to the predicate:",
      options: [
        "ليسَ المهندسونَ بمجتهدينَ.",
        "ليسوا المهندسونَ بمجتهدونَ.",
        "ليسَ المهندسينَ بمجتهدونَ.",
        "لسنَ المهندسونَ بمجتهدينَ."
      ],
      correctAnswer: "ليسَ المهندسونَ بمجتهدينَ.",
      explanation: "In a verbal sentence structure, if the verb Laysa precedes a named plural subject, it remains in the singular masculine form ('ليسَ'). 'المهندسونَ' is the subject of Laysa (marfoo with 'waw'). The predicate takes 'بِـ' making it genitive, and since it is a sound masculine plural, its genitive ending is 'ـينَ' ('بمجتهدينَ')."
    },
    {
      id: "exam_h4",
      type: "multiple-choice",
      questionText: "Which is the correct written number and counted noun form for '12 books' (as a nominative subject)?",
      options: [
        "اثنا عشرَ كتاباً",
        "اثني عشرَ كتاباً",
        "اثنتا عشرةَ كتاباً",
        "اثنتي عشرةَ كتاباً"
      ],
      correctAnswer: "اثنا عشرَ كتاباً",
      explanation: "'كتاب' is masculine, so both parts of 12 must be masculine ('اثنا عشرَ'). Since it is a nominative subject, 'اثنا' (which is declinable like a dual noun) takes the 'alif' of the nominative case. 'كتاباً' is singular accusative (Tamyeez)."
    },
    {
      id: "exam_h5",
      type: "translation",
      questionText: "Negate the sentence 'عندي سيارةٌ' (I have a car) using 'ليسَ'. (Note: 'سيارةٌ' is feminine and 'عندي' is a fronted prepositional adverb):",
      options: [
        "ليستْ عندي سيارةٌ.",
        "ليسَ عندي سيارةٌ.",
        "لستُ عندي سيارةً.",
        "ليسَ عندي سيارةً."
      ],
      correctAnswer: "ليستْ عندي سيارةٌ.",
      explanation: "In the sentence 'عندي سيارةٌ', 'سيارةٌ' is the delayed subject (Mubtada Mu'akhkhar). When Laysa enters, 'سيارةٌ' becomes its delayed subject (اسم ليسَ المؤخر). Since 'سيارة' is feminine, Laysa must take the feminine suffix, resulting in 'ليستْ عندي سيارةٌ'. The subject remains nominative."
    },
    {
      id: "exam_h6",
      type: "case-ending",
      questionText: "Choose the correct vocalized form of 'أحسن' in this sentence: 'ذهبتُ إلى مدرسةٍ ... مِنْ هذهِ.' (I went to a school better than this one.)",
      options: [
        "أحسنَ",
        "أحسنِ",
        "أحسنٍ",
        "أحسنُ"
      ],
      correctAnswer: "أحسنَ",
      explanation: "The word 'أحسن' is an adjective (na't) describing the genitive noun 'مدرسةٍ' (majroor because of 'إلى'). Normally, adjectives match their noun's case. However, 'أحسن' is on the diptote pattern 'أفعل', which cannot take a kasra or tanween; instead, it takes a fatha in the genitive state. Thus: 'أحسنَ'."
    },
    {
      id: "exam_h7",
      type: "case-ending",
      questionText: "Choose the correct grammatical representation of the nominative/accusative state of 'الفتى' (the young man) when preceded by Inna: 'إنَّ الفتى ...'",
      options: [
        "إنَّ الفتى (with an estimated/hidden fatha on the final alif-maksurah)",
        "إنَّ الفتَىَ (with a visible voweled fatha)",
        "إنَّ الفتيَ (changing the alif to a voweled ya)",
        "إنَّ الفتَىُ (with a hidden damma)"
      ],
      correctAnswer: "إنَّ الفتى (with an estimated/hidden fatha on the final alif-maksurah)",
      explanation: "Nouns ending in Alif Maksurah (مقصورة) are indeclinable in terms of vocalization; their grammatical case endings (damma, fatha, kasra) are estimated (مقدرة) on the final letter due to the impossibility of vocalization (تعذر)."
    },
    {
      id: "exam_h8",
      type: "multiple-choice",
      questionText: "In the sentence 'قرأتُ في ثلاثةَ عشرَ كتاباً' (I read in 13 books), why does the number 'ثلاثةَ عشرَ' remain ending with fatha on both parts despite following the preposition 'في'?",
      options: [
        "Because compound numbers 11-19 (except 12) are permanently indeclinable on fatha for both parts (مبني على فتح الجزأين) in all grammatical states.",
        "Because the preposition 'في' does not affect numbers.",
        "Because 'ثلاثة' is feminine and 'عشر' is masculine.",
        "Because 'كتاباً' is accusative."
      ],
      correctAnswer: "Because compound numbers 11-19 (except 12) are permanently indeclinable on fatha for both parts (مبني على فتح الجزأين) in all grammatical states.",
      explanation: "In Arabic grammar, compound numbers from 11 to 19 (excluding 12) are 'مبني على فتح الجزأين' (built on the fatha of both segments). They never change their endings to kasra or damma, regardless of being preceded by a preposition or acting as a subject."
    },
    {
      id: "exam_h9",
      type: "translation",
      questionText: "Identify the correct Arabic translation for 'Indeed, the teacher is not in his office':",
      options: [
        "إنَّ المدرسَ ليسَ في مكتبهِ.",
        "إنَّ المدرسُ ليسَ في مكتبهِ.",
        "إنَّ المدرسَ لستَ في مكتبهِ.",
        "إنَّ المدرسِ ليسَ في مكتبهِ."
      ],
      correctAnswer: "إنَّ المدرسَ ليسَ في مكتبهِ.",
      explanation: "'المدرسَ' is the noun of Inna, so it must be accusative with a fatha. The predicate is the clause 'ليسَ في مكتبهِ'. In this clause, Laysa is conjugated as third-person singular masculine 'ليسَ' because it refers back to the singular male teacher."
    },
    {
      id: "exam_h10",
      type: "case-ending",
      questionText: "Choose the correct case endings for 'أبو' (father) and 'ذو' (possessor of) in the sentence: 'Indeed, your father is a possessor of knowledge.'",
      options: [
        "إنَّ أباكَ ذو علمٍ.",
        "إنَّ أبوكَ ذو علمٍ.",
        "إنَّ أباكَ ذا علمٍ.",
        "إنَّ أبيكَ ذي علمٍ."
      ],
      correctAnswer: "إنَّ أباكَ ذو علمٍ.",
      explanation: "Both 'أبو' and 'ذو' are from the Five Nouns (الأسماء الخمسة). The subject of Inna must be accusative, and the Five Nouns take an alif in the accusative state ('أباكَ'). The predicate of Inna must be nominative, and the Five Nouns take a waw in the nominative state ('ذو'). Hence, 'إنَّ أباكَ ذو علمٍ' is the only correct sentence."
    }
  ]
};
