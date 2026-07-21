import { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: 1,
    titleArabic: "إنّ وأخواتها",
    titleEnglish: "Inna & Its Sisters",
    summary: "Learn how the particle 'إنّ' (indeed/verily) enters a nominal sentence, converting the subject into accusative (mansoob) case, and explore its attached pronoun conjugations.",
    difficulty: "Beginner",
    dialogue: [
      { speaker: "هاشم", arabic: "السلامُ عليكمْ ورحمةُ اللهِ وبركاتهُ.", english: "Peace be upon you, and the mercy of Allah and His blessings.", explanation: "Standard greeting in the nominative case (marfoo) with damma." },
      { speaker: "المدرس", arabic: "وعليكمُ السلامُ ورحمةُ اللهِ وبركاتهُ. كيفَ حالُكَ يا هاشمُ؟ لعلَّكَ بخيرٍ؟", english: "And upon you be peace, and the mercy of Allah and His blessings. How are you, O Hashim? Perhaps you are well?", explanation: "'لعلّ' (perhaps) is a sister of Inna. It takes 'كَ' (attached pronoun) as its اسم (Subject)." },
      { speaker: "هاشم", arabic: "الحمدُ للهِ. وكيفَ حالُكَ أنتَ يا أستاذُ؟ أنا أُحبُّكَ كثيراً يا أستاذُ. إنَّكَ طالبٌ ذكيٌّ ومجتهدٌ وذو خُلقٍ.", english: "Praise be to Allah. And how are you yourself, O teacher? I love you very much, O teacher. Indeed, you are an intelligent, hardworking student of good character.", explanation: "'إنّكَ' = 'إنّ' + 'كَ' (Subject is accusative pronoun). 'طالبٌ' is the خبر إنّ (Predicate) in nominative (marfoo)." },
      { speaker: "المدرس", arabic: "أمنْ باكستانَ أنتَ أمْ مِنَ الهندِ يا هاشمُ؟", english: "Are you from Pakistan or from India, O Hashim?", explanation: "Using 'أمْ' (or) in a double-interrogative question with 'أ' (is/are)." },
      { speaker: "هاشم", arabic: "إنَّني مِنَ الهندِ.", english: "Verily, I am from India.", explanation: "'إنَّني' and 'إنَّي' are both grammatically correct conjugations of 'إنّ' + 'أنا' (I)." },
      { speaker: "المدرس", arabic: "إنَّ ساعتَكَ جميلةٌ يا هاشمُ. أغاليةٌ هيَ أمْ رخيصةٌ؟", english: "Verily, your watch is beautiful, O Hashim. Is it expensive or cheap?", explanation: "'إنَّ ساعتَكَ' - 'ساعةَ' is the اسم إنّ (mansoob with fatha). 'جميلةٌ' is the خبر إنّ (marfoo with damma)." },
      { speaker: "هاشم", arabic: "إنَّها رخيصةٌ جداً. إنَّها بمائةِ روبيةٍ فقطْ.", english: "Verily, it is very cheap. Indeed, it is for only a hundred Rupees.", explanation: "'إنَّها' refers to the feminine watch (ساعة). 'بمائةِ' = preposition 'بِ' + 'مائةِ' (majroor, kasra). 'روبيةٍ' is mudaf ilayh." }
    ],
    grammarRules: [
      {
        title: "The Function of Inna (إنّ)",
        explanation: "Inna (meaning 'indeed', 'verily', or 'surely') enters a nominal sentence (Mubtada and Khabar). It changes the subject (Mubtada) from nominative (marfoo with damma) to accusative (mansoob with fatha). The subject is then called the 'Noun of Inna' (اسم إنّ). The predicate (Khabar) remains nominative and is called the 'Predicate of Inna' (خبر إنّ).",
        examples: [
          { arabic: "الكتابُ جديدٌ.", english: "The book is new. (Normal nominal sentence)", analysis: "'الكتابُ' is Mubtada (marfoo), 'جديدٌ' is Khabar (marfoo)." },
          { arabic: "إنَّ الكتابَ جديدٌ.", english: "Verily, the book is new.", analysis: "'الكتابَ' is now اسم إنّ (mansoob with fatha). 'جديدٌ' remains خبر إنّ (marfoo with damma)." }
        ]
      },
      {
        title: "Pronoun Conjugations with Inna",
        explanation: "When attached pronouns are suffixed to 'إنّ', they act as its accusative subject (اسم إنّ). The pronoun takes its attached form (e.g., 'هو' becomes 'ـهُ').",
        examples: [
          { arabic: "هو ذكيٌّ. -> إنَّهُ ذكيٌّ.", english: "He is intelligent. -> Indeed, he is intelligent." },
          { arabic: "أنا طالبٌ. -> إنَّني طالبٌ / إنَّي طالبٌ.", english: "I am a student. -> Indeed, I am a student." }
        ],
        tableData: {
          headers: ["Pronoun", "Normal", "With Inna", "Meaning"],
          rows: [
            ["هو (He)", "هو بخيرٍ", "إنَّهُ بخيرٍ", "Indeed, he is well"],
            ["هي (She)", "هي بخيرٍ", "إنَّها بخيرٍ", "Indeed, she is well"],
            ["أنتَ (You, m)", "أنتَ مجتهدٌ", "إنَّكَ مجتهدٌ", "Indeed, you are hardworking"],
            ["أنتِ (You, f)", "أنتِ مجتهدةٌ", "إنَّكِ مجتهدةٌ", "Indeed, you are hardworking (f)"],
            ["أنا (I)", "أنا طبيبٌ", "إنَّني / إنَّي طبيبٌ", "Indeed, I am a doctor"],
            ["هم (They, m)", "هم طلابٌ", "إنَّهُمْ طلابٌ", "Indeed, they are students"],
            ["نحنُ (We)", "نحنُ مسلمونَ", "إنَّنا / إنَّنا مسلمونَ", "Indeed, we are Muslims"]
          ]
        }
      },
      {
        title: "The Vocables: Ghālin (expensive) & Rakhīs (cheap)",
        explanation: "The word 'غالٍ' (expensive) has a unique declension. It ends with double kasra (غالٍ) in its nominative state instead of damma, because its original form was 'غاليٌ' (which is difficult to pronounce). In its feminine form, it behaves normally: 'غاليةٌ'. 'رخيصٌ' is normal and means cheap, feminine 'رخيصةٌ'.",
        examples: [
          { arabic: "هذا القلمُ غالٍ.", english: "This pen is expensive." },
          { arabic: "هذهِ الساعةُ غاليةٌ.", english: "This watch is expensive." },
          { arabic: "تلكَ الحقيبةُ رخيصةٌ.", english: "That bag is cheap." }
        ]
      }
    ],
    vocabulary: [
      { id: "1_1", lessonId: 1, arabic: "ذكيٌّ", transliteration: "dhakiyyun", english: "intelligent / smart", partOfSpeech: "adjective", plural: "أذكياءُ", exampleSentence: "إنَّكَ طالبٌ ذكيٌّ.", exampleEnglish: "Verily, you are an intelligent student." },
      { id: "1_2", lessonId: 1, arabic: "غبيٌّ", transliteration: "ghabiyyun", english: "stupid / unintelligent", partOfSpeech: "adjective", plural: "أغبياءُ", exampleSentence: "هو ليسَ بغبيٍّ.", exampleEnglish: "He is not stupid." },
      { id: "1_3", lessonId: 1, arabic: "مجتهدٌ", transliteration: "mujtahidun", english: "hardworking / diligent", partOfSpeech: "adjective", plural: "مجتهدونَ", exampleSentence: "حامدٌ طالبٌ مجتهدٌ.", exampleEnglish: "Hamid is a hardworking student." },
      { id: "1_4", lessonId: 1, arabic: "خُلقٌ", transliteration: "khuluqun", english: "character / manners / morals", partOfSpeech: "noun", plural: "أخلاقٌ", exampleSentence: "هاشمٌ ذو خُلقٍ.", exampleEnglish: "Hashim is a possessor of good character." },
      { id: "1_5", lessonId: 1, arabic: "غالٍ", transliteration: "ghālin", english: "expensive", partOfSpeech: "adjective", plural: "غاليةٌ (f)", exampleSentence: "هذا الكتابُ غالٍ.", exampleEnglish: "This book is expensive." },
      { id: "1_6", lessonId: 1, arabic: "رخيصٌ", transliteration: "rakhīsun", english: "cheap", partOfSpeech: "adjective", plural: "رخيصةٌ (f)", exampleSentence: "الساعةُ رخيصةٌ.", exampleEnglish: "The watch is cheap." },
      { id: "1_7", lessonId: 1, arabic: "روبيةٌ", transliteration: "rūbiyyatun", english: "Rupee (currency)", partOfSpeech: "noun", plural: "روبياتٌ", exampleSentence: "هذهِ بمائةِ روبيةٍ.", exampleEnglish: "This is for a hundred Rupees." },
      { id: "1_8", lessonId: 1, arabic: "مائةٌ", transliteration: "mi'atun", english: "one hundred", partOfSpeech: "number", exampleSentence: "عندي مائةُ كتابٍ.", exampleEnglish: "I have a hundred books." },
      { id: "1_9", lessonId: 1, arabic: "ألفٌ", transliteration: "alfun", english: "one thousand", partOfSpeech: "number", exampleSentence: "ألفُ رجلٍ في المسجدِ.", exampleEnglish: "A thousand men are in the mosque." }
    ],
    conjugations: [
      {
        id: "inna",
        name: "إنّ (Indeed / Verily)",
        type: "particle",
        baseForm: "إنّ",
        lessons: [1],
        conjugations: [
          { pronoun: "هو (He)", pronounEn: "He", arabic: "إنَّهُ", english: "Indeed, he", explanation: "إنّ + هو. Subject is 3rd-person sing. masc." },
          { pronoun: "هي (She)", pronounEn: "She", arabic: "إنَّها", english: "Indeed, she", explanation: "إنّ + هي. Subject is 3rd-person sing. fem." },
          { pronoun: "أنتَ (You, m)", pronounEn: "You (m)", arabic: "إنَّكَ", english: "Indeed, you (m)", explanation: "إنّ + أنتَ. Subject is 2nd-person sing. masc." },
          { pronoun: "أنتِ (You, f)", pronounEn: "You (f)", arabic: "إنَّكِ", english: "Indeed, you (f)", explanation: "إنّ + أنتِ. Subject is 2nd-person sing. fem." },
          { pronoun: "أنا (I)", pronounEn: "I", arabic: "إنَّني / إنَّي", english: "Indeed, I", explanation: "إنّ + أنا. Both forms are common and correct." },
          { pronoun: "هم (They, m)", pronounEn: "They (m)", arabic: "إنَّهُمْ", english: "Indeed, they (m)", explanation: "إنّ + هم. Subject is 3rd-person plur. masc." },
          { pronoun: "هنَّ (They, f)", pronounEn: "They (f)", arabic: "إنَّهُنَّ", english: "Indeed, they (f)", explanation: "إنّ + هنَّ. Subject is 3rd-person plur. fem." },
          { pronoun: "أنتم (You all, m)", pronounEn: "You all (m)", arabic: "إنَّكُمْ", english: "Indeed, you all (m)", explanation: "إنّ + أنتم. Subject is 2nd-person plur. masc." },
          { pronoun: "أنتنَّ (You all, f)", pronounEn: "You all (f)", arabic: "إنَّكُنَّ", english: "Indeed, you all (f)", explanation: "إنّ + أنتنَّ. Subject is 2nd-person plur. fem." },
          { pronoun: "نحنُ (We)", pronounEn: "We", arabic: "إنَّنا / إنَّا", english: "Indeed, we", explanation: "إنّ + نحنُ. Suffix can contract to إنّا." }
        ]
      }
    ],
    quiz: [
      {
        id: "1_q1",
        type: "multiple-choice",
        questionText: "Choose the correct form of the predicate (Khabar) of Inna: 'إنَّ حامداً ...'",
        options: ["طبيبٌ", "طبيباً", "طبيبٍ", "طبيبةٌ"],
        correctAnswer: "طبيبٌ",
        explanation: "The predicate (Khabar) of Inna remains nominative (marfoo with damma). Therefore, 'طبيبٌ' is correct."
      },
      {
        id: "1_q2",
        type: "fill-in-the-blank",
        questionText: "Fill in the blank with the correct form of the subject (Noun of Inna): 'إنَّ ... مجتهدٌ.'",
        options: ["الطالبُ", "الطالبَ", "الطالبِ", "طالبٌ"],
        correctAnswer: "الطالبَ",
        explanation: "The subject of Inna (اسم إنّ) becomes accusative (mansoob with fatha). 'الطالبَ' is the accusative singular form."
      },
      {
        id: "1_q3",
        type: "case-ending",
        questionText: "Which of the following sentences represents the correct case endings for 'السيارة جديدة' (The car is new) when 'إنّ' is introduced?",
        options: [
          "إنَّ... السيارةُ جديدةٌ.",
          "إنَّ... السيارةَ جديدةً.",
          "إنَّ... السيارةَ جديدةٌ.",
          "إنَّ... السيارةِ جديدةٌ."
        ],
        correctAnswer: "إنَّ... السيارةَ جديدةٌ.",
        explanation: "'إنّ' makes the noun 'السيارة' accusative with a fatha (السيارةَ) and leaves 'جديدة' nominative with a damma (جديدةٌ)."
      },
      {
        id: "1_q4",
        type: "translation",
        questionText: "Translate the following sentence into Arabic: 'Verily, I am a hardworking student.'",
        options: [
          "إنّكَ طالبٌ مجتهدٌ.",
          "إنَّني طالبٌ مجتهدٌ.",
          "إنَّني طالباً مجتهداً.",
          "أنا طالبٌ مجتهدٌ."
        ],
        correctAnswer: "إنَّني طالبٌ مجتهدٌ.",
        explanation: "'إنَّني' means 'Indeed, I'. 'طالبٌ' is the predicate (marfoo), and 'مجتهدٌ' is its adjective (na't) following the same nominative case."
      }
    ]
  },
  {
    id: 2,
    titleArabic: "نفي الجملة بـِ (ليسَ)",
    titleEnglish: "Negation with Laysa",
    summary: "Understand how 'ليسَ' (is not) operates on nominal sentences, negating them while keeping the subject marfoo and turning the predicate mansoob (often using the preposition 'بـِ').",
    difficulty: "Beginner",
    dialogue: [
      { speaker: "بلال", arabic: "السلامُ عليكمْ ورحمةُ اللهِ وبركاتهُ. أأنتَ مهندسٌ جديدٌ يا أخي؟", english: "Peace be upon you, and the mercy of Allah and His blessings. Are you a new engineer, my brother?", explanation: "Interrogative 'أأنتَ' = Hamza of asking 'أ' + pronoun 'أنتَ'." },
      { speaker: "هشام", arabic: "وعليكمُ السلامُ ورحمةُ اللهِ وبركاتهُ. نعمْ، أنا مهندسٌ جديدٌ. اسمي هشامٌ. أنا مِنَ الولاياتِ المتَّحدةِ.", english: "And upon you be peace, and the mercy of Allah and His blessings. Yes, I am a new engineer. My name is Hisham. I am from the United States.", explanation: "'أنا من الولاياتِ' - 'من' is a preposition, making 'الولاياتِ' majroor with kasra." },
      { speaker: "بلال", arabic: "أمسلمٌ أبوكَ يا هشامُ؟", english: "Is your father a Muslim, O Hisham?", explanation: "'أبوكَ' consists of 'أبو' (nominative Five Nouns form ending in waw) + attached pronoun 'كَ'." },
      { speaker: "هشام", arabic: "لا، هوَ ليسَ بمسلمٍ.", english: "No, he is not a Muslim.", explanation: "'ليسَ بمسلمٍ' = 'ليسَ' + preposition 'بِـ' + 'مسلمٍ' (majroor in form, but grammatically in place of the accusative predicate of Laysa)." },
      { speaker: "بلال", arabic: "وأمُّكَ؟ أهممسلمةٌ هيَ؟", english: "And your mother? Is she a Muslim?", explanation: "Feminine structure using 'مسلمةٌ' and 'هيَ'." },
      { speaker: "هشام", arabic: "لا، هيَ ليستْ بمسلمةٍ.", english: "No, she is not a Muslim.", explanation: "'ليستْ' is the feminine singular conjugation of Laysa. 'بمسلمةٍ' has fatha-like kasra because of feminine gender rules, but majroor." },
      { speaker: "بلال", arabic: "ألكَ أبناءٌ يا هشامُ؟", english: "Do you have sons, O Hisham?", explanation: "'أبناءٌ' is the plural of 'ابن' (son)." },
      { speaker: "هشام", arabic: "نعمْ, لي ستَّةُ أبناءٍ. همْ ليسوا بطلابٍ، إنَّ بعضَهمْ تجارٌ وبعضَهمْ مهندسونَ.", english: "Yes, I have six sons. They are not students; indeed, some of them are merchants and some are engineers.", explanation: "'هم ليسوا بطلابٍ' conjugates Laysa to the masculine plural 'ليسوا'. 'إنَّ بعضَهمْ' has 'بعضَ' as اسم إنّ (mansoob)." }
    ],
    grammarRules: [
      {
        title: "The Function of Laysa (ليسَ)",
        explanation: "Laysa is a verb of negation ('is not', 'are not'). It behaves like a past-tense verb in terms of conjugation, but represents present-time negation. When it enters a nominal sentence, the subject (Mubtada) becomes its اسم (Noun of Laysa, remaining marfoo) and the predicate (Khabar) becomes its خبر (Predicate of Laysa, which is mansoob).",
        examples: [
          { arabic: "حامدٌ طالبٌ.", english: "Hamid is a student." },
          { arabic: "ليسَ حامدٌ طالباً.", english: "Hamid is not a student. (Direct accusative Khabar)" },
          { arabic: "ليسَ حامدٌ بطالبٍ.", english: "Hamid is not a student. (Prepositioned Khabar with 'بِـ' - highly preferred and extremely common in classical Arabic)", analysis: "The 'بِـ' is a non-functional emphasis preposition. The noun 'طالبٍ' is majroor verbally, but occupies the place of the accusative predicate." }
        ]
      },
      {
        title: "Conjugations of Laysa",
        explanation: "Since Laysa is grammatically a past tense verb, its endings must change to match the pronoun subject.",
        examples: [
          { arabic: "أنا طبيبٌ. -> لستُ بطبيبٍ.", english: "I am a doctor. -> I am not a doctor." },
          { arabic: "الفتياتُ متزوجاتٌ. -> الفتياتُ لسنَ بمتزوجاتٍ.", english: "The young women are married. -> The young women are not married." }
        ],
        tableData: {
          headers: ["Pronoun", "Affirmative", "Negative (with Laysa)", "Meaning"],
          rows: [
            ["هو (He)", "هو طبيبٌ", "ليسَ بطبيبٍ", "He is not a doctor"],
            ["هي (She)", "هي طبيبةٌ", "ليستْ بطبيبةٍ", "She is not a doctor"],
            ["أنتَ (You, m)", "أنتَ كسلانُ", "لستَ بكسلانَ", "You (m) are not lazy (Diptote fatha ending)"],
            ["أنتِ (You, f)", "أنتِ صغيرةٌ", "لستِ بصغيرةٍ", "You (f) are not small"],
            ["أنا (I)", "أنا مهندسٌ", "لستُ بمهندسٍ", "I am not an engineer"],
            ["هم (They, m)", "هم تجارٌ", "ليسوا بتجارٍ", "They (m) are not merchants"],
            ["هنَّ (They, f)", "هنَّ مدرساتٌ", "لسنَ بمدرساتٍ", "They (f) are not teachers"],
            ["نحنُ (We)", "نحنُ طلابٌ", "لسنا بطلابٍ", "We are not students"]
          ]
        }
      }
    ],
    vocabulary: [
      { id: "2_1", lessonId: 2, arabic: "مهندسٌ", transliteration: "muhandisun", english: "engineer", partOfSpeech: "noun", plural: "مهندسونَ", exampleSentence: "أنا مهندسٌ جديدٌ.", exampleEnglish: "I am a new engineer." },
      { id: "2_2", lessonId: 2, arabic: "مسلمٌ", transliteration: "muslimun", english: "Muslim", partOfSpeech: "noun", plural: "مسلمونَ", exampleSentence: "أبو هشامٍ ليسَ بمسلمٍ.", exampleEnglish: "Hisham's father is not a Muslim." },
      { id: "2_3", lessonId: 2, arabic: "متزوجٌ", transliteration: "mutazawwijun", english: "married", partOfSpeech: "adjective", plural: "متزوجونَ", exampleSentence: "أأنتَ متزوجٌ؟", exampleEnglish: "Are you married?" },
      { id: "2_4", lessonId: 2, arabic: "عَزَبٌ", transliteration: "'azabun", english: "bachelor / single", partOfSpeech: "noun", plural: "أعزابٌ", exampleSentence: "بلالٌ رجلٌ عَزَبٌ.", exampleEnglish: "Bilal is a single man." },
      { id: "2_5", lessonId: 2, arabic: "صغيرٌ", transliteration: "saghirun", english: "small / young", partOfSpeech: "adjective", plural: "صغارٌ", exampleSentence: "أولادي صغارٌ.", exampleEnglish: "My children are young." },
      { id: "2_6", lessonId: 2, arabic: "كبيرٌ", transliteration: "kabirun", english: "large / old / adult", partOfSpeech: "adjective", plural: "كبارٌ", exampleSentence: "أخواتي كبارٌ.", exampleEnglish: "My sisters are adults." },
      { id: "2_7", lessonId: 2, arabic: "تاجرٌ", transliteration: "tājirun", english: "merchant / trader", partOfSpeech: "noun", plural: "تجارٌ", exampleSentence: "إنَّهمْ تجارٌ كبارٌ.", exampleEnglish: "Verily, they are big merchants." },
      { id: "2_8", lessonId: 2, arabic: "الولاياتُ المتحدةُ", transliteration: "al-wilāyāt al-muttahidah", english: "The United States", partOfSpeech: "phrase", exampleSentence: "أنا مِنَ الولاياتِ المتَّحدةِ.", exampleEnglish: "I am from the United States." }
    ],
    conjugations: [
      {
        id: "laysa",
        name: "ليسَ (Is/Are Not)",
        type: "verb",
        baseForm: "ليسَ",
        lessons: [2],
        conjugations: [
          { pronoun: "هو (He)", pronounEn: "He", arabic: "ليسَ", english: "is not (m)", explanation: "3rd-person singular masculine." },
          { pronoun: "هي (She)", pronounEn: "She", arabic: "ليستْ", english: "is not (f)", explanation: "3rd-person singular feminine (takes silent ta)." },
          { pronoun: "أنتَ (You, m)", pronounEn: "You (m)", arabic: "لستَ", english: "are not (m)", explanation: "2nd-person singular masculine (ya of root is dropped)." },
          { pronoun: "أنتِ (You, f)", pronounEn: "You (f)", arabic: "لستِ", english: "are not (f)", explanation: "2nd-person singular feminine." },
          { pronoun: "أنا (I)", pronounEn: "I", arabic: "لستُ", english: "am not", explanation: "1st-person singular." },
          { pronoun: "هم (They, m)", pronounEn: "They (m)", arabic: "ليسوا", english: "are not (pl/m)", explanation: "3rd-person plural masculine (takes alif of protection)." },
          { pronoun: "هنَّ (They, f)", pronounEn: "They (f)", arabic: "لسنَ", english: "are not (pl/f)", explanation: "3rd-person plural feminine (ya of root is dropped)." },
          { pronoun: "أنتم (You all, m)", pronounEn: "You all (m)", arabic: "لستُمْ", english: "are not (pl/m)", explanation: "2nd-person plural masculine." },
          { pronoun: "أنتنَّ (You all, f)", pronounEn: "You all (f)", arabic: "لستُنَّ", english: "are not (pl/f)", explanation: "2nd-person plural feminine." },
          { pronoun: "نحنُ (We)", pronounEn: "We", arabic: "لسنا", english: "are not (we)", explanation: "1st-person plural." }
        ]
      }
    ],
    quiz: [
      {
        id: "2_q1",
        type: "multiple-choice",
        questionText: "Choose the standard negative form for 'الماءُ باردٌ' (The water is cold):",
        options: ["ليسَ الماءُ باردٌ.", "ليسَ ... الماءُ بباردٍ.", "ليسَ الماءُ ببارداً.", "ليسَ الماءُ بارداًٌ."],
        correctAnswer: "ليسَ ... الماءُ بباردٍ.",
        explanation: "'ليسَ' negates the sentence, keeping the subject nominative ('الماءُ') and turning the predicate majroor via preposition 'بِـ' ('بباردٍ')."
      },
      {
        id: "2_q2",
        type: "fill-in-the-blank",
        questionText: "Fill in the correct singular feminine conjugation of Laysa: 'آمنةُ ... بطبيبةٍ.'",
        options: ["ليسَ", "لستِ", "ليستْ", "لسنَ"],
        correctAnswer: "ليستْ",
        explanation: "Aminah is feminine singular, so the verb 'ليسَ' conjugates to 'ليستْ' (she is not)."
      },
      {
        id: "2_q3",
        type: "translation",
        questionText: "Translate into Arabic: 'We are not lazy (students).'",
        options: ["لسنا بكسالى.", "ليسوا بكسالى.", "لستُمْ بكسالى.", "نحنُ ليسَ بكسالى."],
        correctAnswer: "لسنا بكسالى.",
        explanation: "'لسنا' is the 1st-person plural conjugation ('we are not') of Laysa."
      },
      {
        id: "2_q4",
        type: "multiple-choice",
        questionText: "Which is the correct conjugation of Laysa for 'هنَّ' (They, feminine plural)?",
        options: ["ليسوا", "لسنَ", "ليستْ", "لستُنَّ"],
        correctAnswer: "لسنَ",
        explanation: "The feminine plural pronoun 'هنَّ' takes 'لسنَ' (They female are not), dropping the weak letter 'ya' from the root verb 'ليس'."
      }
    ]
  },
  {
    id: 3,
    titleArabic: "أفعلُ التفضيلِ والأعداد 11-20",
    titleEnglish: "Superlatives & Numbers 11-20",
    summary: "Master the pattern of superlatives 'أفعلُ' (e.g., taller, better), the sister of Inna 'لكنّ' (but), and the rules of counted masculine nouns for numbers 11 to 20.",
    difficulty: "Intermediate",
    dialogue: [
      { speaker: "أحمد", arabic: "كمْ طالباً في فصلِكُمْ يا عليُّ؟", english: "How many students are in your classroom, O Ali?", explanation: "'كمْ' (how many) is followed by a singular accusative noun 'طالباً' (Tamyeez)." },
      { speaker: "علي", arabic: "في فصلِنا أربعةَ عشرَ طالباً.", english: "In our classroom are fourteen students.", explanation: "'أربعةَ عشرَ' (fourteen) - both parts of the compound number take fatha. 'طالباً' is singular accusative." },
      { speaker: "أحمد", arabic: "الطلابُ في فصلِنا أكثرُ. فيهِ تسعةَ عشرَ طالباً.", english: "The students in our classroom are more (in number). In it are nineteen students.", explanation: "'أكثرُ' (more) is an اسم تفضيل on the pattern of 'أفعلُ'. 'تسعةَ عشرَ' is nineteen." },
      { speaker: "علي", arabic: "مَنْ أطولُ طالبٍ في فصلِكُمْ؟", english: "Who is the tallest student in your classroom?", explanation: "'أطولُ' (tallest) here acts as a superlative because it is a mudaf followed by mudaf ilayh 'طالبٍ'." },
      { speaker: "أحمد", arabic: "أطولُ طالبٍ في فصلِنا إبراهيمُ.", english: "The tallest student in our classroom is Ibrahim.", explanation: "Superlative construction 'أطولُ طالبٍ' followed by the name 'إبراهيمُ'." },
      { speaker: "علي", arabic: "أإبراهيمُ أطولُ مِنْ هاشمٍ؟", english: "Is Ibrahim taller than Hashim?", explanation: "Comparative usage: 'أطولُ' + 'مِنْ' (taller than)." },
      { speaker: "أحمد", arabic: "نعمْ، هوَ أطولُ منهُ. ولكنَّ حامداً أطولُ طالباً في مدرستِنا.", english: "Yes, he is taller than him. But Hamid is the tallest student in our school.", explanation: "'لكنَّ' (but) is a sister of Inna. It makes 'حامداً' accusative (اسم لكنّ). 'أطولُ طالباً' uses accusative specification." }
    ],
    grammarRules: [
      {
        title: "Comparative & Superlative: Ism Al-Tafdeel (اسم التفضيل)",
        explanation: "Ism Al-Tafdeel is a noun on the pattern of 'أفعلُ' (such as أطول, أحسن, أصغر). It does not take tanween and cannot end in kasra (diptote). It can express either comparative ('taller than') or superlative ('the tallest').",
        examples: [
          { arabic: "حامدٌ أطولُ مِنْ بلالٍ.", english: "Hamid is taller than Bilal. (Comparative)", analysis: "Comparative is built with: Pattern 'أفعلُ' + 'مِنْ' (than) + target noun in genitive case (majroor)." },
          { arabic: "إبراهيمُ أطولُ طالبٍ في الفصلِ.", english: "Ibrahim is the tallest student in the class. (Superlative)", analysis: "Superlative is built with: Pattern 'أفعلُ' as mudaf + singular noun as mudaf ilayh (majroor)." }
        ]
      },
      {
        title: "Numbers 11 to 20 with Masculine Nouns",
        explanation: "Numbers 11-20 are compound numbers. For masculine counted nouns (المعدود), both parts of numbers 11-19 are indeclinable in the accusative (fatha) state (مبني على فتح الجزأين). Number 20 is 'عشرونَ' (nominative) or 'عشرينَ' (accusative/genitive). The counted noun must be singular, accusative, and have a tanween fatha (مفرد منصوب بالفتحة).",
        examples: [
          { arabic: "أحدَ عشرَ كوكباً.", english: "Eleven planets. (Quranic example: 'إني رأيت أحد عشر كوكباً')" },
          { arabic: "خمسةَ عشرَ طالباً.", english: "Fifteen students.", analysis: "Note that for 13-19, the first part is feminine (ends in ta-marbuta 'ـة') and the second part matches the masculine gender of the counted noun ('عشرَ')." }
        ],
        tableData: {
          headers: ["Value", "Arabic Numeral", "Spelled Arabic Number", "Counted Noun (Masculine)"],
          rows: [
            ["11", "١١", "أحدَ عشرَ", "طالباً (student)"],
            ["12", "١٢", "اثنا عشرَ", "طالباً"],
            ["13", "١٣", "ثلاثةَ عشرَ", "طالباً (Feminine prefix, Masculine suffix)"],
            ["15", "١٥", "خمسةَ عشرَ", "طالباً"],
            ["19", "١٩", "تسعةَ عشرَ", "طالباً"],
            ["20", "٢٠", "عشرونَ", "طالباً (Takes plural suffix)"]
          ]
        }
      },
      {
        title: "The Particle Lakinna (لكنَّ)",
        explanation: "Lakinna (meaning 'but') is a sister of Inna. It behaves exactly like Inna, making the subject that follows it accusative (mansoob with fatha) and its predicate nominative (marfoo with damma).",
        examples: [
          { arabic: "حمزةُ ذكيٌّ ولكنَّ حامداً كسلانُ.", english: "Hamza is intelligent, but Hamid is lazy." },
          { arabic: "سيارتي قديمةٌ ولكنَّها قويةٌ.", english: "My car is old, but it is strong. (لكنَّ + ها = لكنَّها)" }
        ]
      }
    ],
    vocabulary: [
      { id: "3_1", lessonId: 3, arabic: "أطولُ", transliteration: "atwalu", english: "taller / tallest", partOfSpeech: "adjective", exampleSentence: "إبراهيمُ أطولُ طالبٍ.", exampleEnglish: "Ibrahim is the tallest student." },
      { id: "3_2", lessonId: 3, arabic: "أصغرُ", transliteration: "asgharu", english: "smaller / smallest / younger", partOfSpeech: "adjective", exampleSentence: "هذا ولدٌ أصغرُ مِنْ أخيهِ.", exampleEnglish: "This boy is younger than his brother." },
      { id: "3_3", lessonId: 3, arabic: "أحسنُ", transliteration: "ahsanu", english: "better / best", partOfSpeech: "adjective", exampleSentence: "خطُّكَ أحسنُ مِنْ خطّي.", exampleEnglish: "Your handwriting is better than my handwriting." },
      { id: "3_4", lessonId: 3, arabic: "أكثرُ", transliteration: "aktharu", english: "more / most", partOfSpeech: "adjective", exampleSentence: "الطلابُ في فصلِنا أكثرُ.", exampleEnglish: "The students in our classroom are more." },
      { id: "3_5", lessonId: 3, arabic: "كوكبٌ", transliteration: "kawkabun", english: "planet", partOfSpeech: "noun", plural: "كواكبُ", exampleSentence: "رأيتُ أحدَ عشرَ كوكباً.", exampleEnglish: "I saw eleven planets." },
      { id: "3_6", lessonId: 3, arabic: "الشقيقُ", transliteration: "al-shaqīqu", english: "full brother (same father and mother)", partOfSpeech: "noun", plural: "الأشقاءُ", exampleSentence: "هذا أخي الشقيقُ.", exampleEnglish: "This is my full brother." },
      { id: "3_7", lessonId: 3, arabic: "خطٌّ", transliteration: "khattun", english: "handwriting / line", partOfSpeech: "noun", plural: "خطوطٌ", exampleSentence: "خطُّكَ جميلٌ جداً.", exampleEnglish: "Your handwriting is very beautiful." },
      { id: "3_8", lessonId: 3, arabic: "مدرسةٌ", transliteration: "madrasatun", english: "school", partOfSpeech: "noun", plural: "مدارسُ", exampleSentence: "عليٌّ أطولُ طالبٍ في مدرستِنا.", exampleEnglish: "Ali is the tallest student in our school." }
    ],
    conjugations: [
      {
        id: "lakinna",
        name: "لكنّ (But / However)",
        type: "particle",
        baseForm: "لكنّ",
        lessons: [3],
        conjugations: [
          { pronoun: "هو (He)", pronounEn: "He", arabic: "لكنَّهُ", english: "but he", explanation: "لكنّ + هو" },
          { pronoun: "هي (She)", pronounEn: "She", arabic: "لكنَّها", english: "but she", explanation: "لكنّ + هي" },
          { pronoun: "أنتَ (You, m)", pronounEn: "You (m)", arabic: "لكنَّكَ", english: "but you (m)", explanation: "لكنّ + أنتَ" },
          { pronoun: "أنتِ (You, f)", pronounEn: "You (f)", arabic: "لكنَّكِ", english: "but you (f)", explanation: "لكنّ + أنتِ" },
          { pronoun: "أنا (I)", pronounEn: "I", arabic: "لكنَّني / لكنَّني", english: "but I", explanation: "لكنّ + أنا" },
          { pronoun: "هم (They, m)", pronounEn: "They (m)", arabic: "لكنَّهُمْ", english: "but they (m)", explanation: "لكنّ + هم" },
          { pronoun: "هنَّ (They, f)", pronounEn: "They (f)", arabic: "لكنَّهُنَّ", english: "but they (f)", explanation: "لكنّ + هنَّ" },
          { pronoun: "أنتم (You all, m)", pronounEn: "You all (m)", arabic: "لكنَّكُمْ", english: "but you all (m)", explanation: "لكنّ + أنتم" },
          { pronoun: "أنتنَّ (You all, f)", pronounEn: "You all (f)", arabic: "لكنَّكُنَّ", english: "but you all (f)", explanation: "لكنّ + أنتنَّ" },
          { pronoun: "نحنُ (We)", pronounEn: "We", arabic: "لكنَّنا", english: "but we", explanation: "لكنّ + نحنُ" }
        ]
      }
    ],
    quiz: [
      {
        id: "3_q1",
        type: "multiple-choice",
        questionText: "Choose the correct comparative sentence for 'Zayd is taller than Hamid':",
        options: ["زيدٌ أطولُ في حامدٍ.", "زيدٌ أطولُ مِنْ حامدٍ.", "زيدٌ أطولُ مِنْ حامداً.", "زيدٌ أطولَ مِنْ حامدٍ."],
        correctAnswer: "زيدٌ أطولُ مِنْ حامدٍ.",
        explanation: "Comparative is structured with the comparative noun (أطولُ) followed by 'مِنْ' and the target noun in the genitive case (حامدٍ)."
      },
      {
        id: "3_q2",
        type: "fill-in-the-blank",
        questionText: "Select the grammatically correct written number for 15 books: 'عندي ... كتاباً.'",
        options: ["خمسةَ عشرَ", "خمسةُ عشرُ", "خمسةِ عشرِ", "خمسَ عشرةَ"],
        correctAnswer: "خمسةَ عشرَ",
        explanation: "Numbers 11-19 are indeclinable with fatha (fatha-fatha). Since 'كتاباً' is masculine, the unit part 'خمسة' must be feminine (opposite), and the tens part 'عشر' must be masculine (matching). Thus: 'خمسةَ عشرَ'."
      },
      {
        id: "3_q3",
        type: "case-ending",
        questionText: "Which is the correct case ending for 'حامداً' in 'لكنَّ حامداً غائبٌ'?",
        options: ["حامدٌ (nominative)", "حامداً (accusative)", "حامدٍ (genitive)", "حامدَ (accusative no tanween)"],
        correctAnswer: "حامداً (accusative)",
        explanation: "'لكنّ' is a sister of Inna. It changes the noun following it to the accusative (mansoob with double fatha tanween, 'حامداً')."
      },
      {
        id: "3_q4",
        type: "translation",
        questionText: "Translate into Arabic: 'In our classroom are 19 students.'",
        options: [
          "في فصلِنا تسعةَ عشرَ طالباً.",
          "في فصلِنا تسعةُ عشرُ طالباً.",
          "في فصلِنا تسعةَ عشرَ طلابٌ.",
          "في فصلِنا تسعةَ عشرةَ طالباً."
        ],
        correctAnswer: "في فصلِنا تسعةَ عشرَ طالباً.",
        explanation: "19 is 'تسعةَ عشرَ' (compound accusative). 'طالباً' is the counted noun in singular accusative (Tamyeez)."
      }
    ]
  },
  {
    id: 4,
    titleArabic: "الفعلُ الماضي وتصريفاتهُ",
    titleEnglish: "Past Tense Verbs & Conjugations",
    summary: "Learn how to conjugate active trilateral verbs in the past tense (الماضي) across masculine, feminine, singular, and plural pronouns.",
    difficulty: "Intermediate",
    dialogue: [
      { speaker: "يوسف", arabic: "أينَ ذهبَ أبوكَ يا إبراهيمُ؟", english: "Where did your father go, O Ibrahim?", explanation: "'ذهبَ' is the default third-person singular masculine past-tense verb." },
      { speaker: "إبراهيم", arabic: "ذهبَ إلى السوقِ.", english: "He went to the market.", explanation: "'إلى السوقِ' - preposition + noun majroor with kasra." },
      { speaker: "يوسف", arabic: "وأينَ ذهبتْ أمُّكَ؟", english: "And where did your mother go?", explanation: "'ذهبتْ' = verb 'ذهب' + feminine marker 'تْ' (sukoon), which is a sign, not a pronoun." },
      { speaker: "إبراهيم", arabic: "ذهبتْ إلى الصيدليةِ لِتشتريَ الدواءَ.", english: "She went to the pharmacy to buy the medicine.", explanation: "'لِتشتريَ' = 'لِـ' (lam of purpose) + subjunctive verb 'تشتريَ' (ending with fatha)." },
      { speaker: "يوسف", arabic: "ومتى رجعتُمْ مِنَ المدرسةِ يا إبراهيمُ؟", english: "And when did you all return from school, O Ibrahim?", explanation: "'رجعتُمْ' = verb 'رجع' + subject suffix 'تُمْ' (you all, masculine plural)." },
      { speaker: "إبراهيم", arabic: "رجعْنا قبلَ نصفِ ساعةٍ.", english: "We returned half an hour ago.", explanation: "'رجعْنا' = verb 'رجع' (sukoon on final root letter) + subject suffix 'نا' (we)." },
      { speaker: "يوسف", arabic: "أما فهمتُمُ الدرسَ الجديدَ اليومَ؟", english: "Did you all not understand the new lesson today?", explanation: "Negative interrogative question: 'أما' = 'أ' + negative particle 'ما'. 'فهمتُمُ' ends with damma helper vowel before 'الدرسَ'." },
      { speaker: "إبراهيم", arabic: "بلى، فهمْناهُ جيداً والحمدُ للهِ.", english: "Yes indeed, we understood it well, and praise be to Allah.", explanation: "'بلى' (Yes indeed!) is the mandatory affirmative response to a negative question. 'فهمْناهُ' = 'فهمْ' + 'نا' (we) + 'هُ' (it)." }
    ],
    grammarRules: [
      {
        title: "Introduction to Past Tense Verb (الفعل الماضي)",
        explanation: "The Arabic verb in its root form represents the 3rd-person singular masculine past tense ('he did', such as ذَهَبَ 'he went'). Subject pronouns (الفاعل) are attached directly to the end of the past tense verb as suffixes. When these suffixes are attached, the last radical letter of the verb root may take a sukoon or fatha.",
        examples: [
          { arabic: "ذَهَبَ حامدٌ.", english: "Hamid went.", analysis: "3rd-person sing. masc. contains hidden pronoun 'هو'." },
          { arabic: "ذَهَبْتُ إلى المسجدِ.", english: "I went to the mosque.", analysis: "Suffix 'ـتُ' is the subject pronoun (الفاعل) for 'أنا' (I)." }
        ]
      },
      {
        title: "The Silent Ta (تاء التأنيث الساكنة)",
        explanation: "When the subject of a past-tense verb is feminine singular (she / هي), a silent 'ta' with sukoon (ـتْ) is suffixed to the verb root. This 'ta' is NOT a pronoun; it is merely a marker of femininity. The actual subject (الفاعل) is a hidden pronoun 'هي' or a named female noun.",
        examples: [
          { arabic: "ذَهَبَتْ آمنةُ.", english: "Aminah went." },
          { arabic: "ذَهَبَتِ البنتُ.", english: "The girl went.", analysis: "Note that if the silent 'ta' is followed by a word starting with sukoon (like 'الـ'), the sukoon changes to kasra (ـتِ) to prevent two unvoweled consonants from meeting in speech (إلتقاء الساكنين)." }
        ]
      },
      {
        title: "Affirmative Answer to Negative Question: Balā (بلى)",
        explanation: "When asked a negative question (e.g., 'Did you not do this?'), answering with 'نَعَمْ' (yes) means you agree with the negation (i.e., 'Yes, I did not do it'). To negate the negative and say 'Yes indeed, I DID do it', you must use the special particle 'بَلَى'.",
        examples: [
          { arabic: "أما ذَهَبْتَ؟ -> بلى، ذَهَبْتُ.", english: "Did you not go? -> Yes indeed, I went." },
          { arabic: "أما فَهِمْتَ الدرسَ؟ -> نعم، ما فَهِمْتُهُ.", english: "Did you not understand the lesson? -> Yes, I did not understand it." }
        ]
      }
    ],
    vocabulary: [
      { id: "4_1", lessonId: 4, arabic: "ذَهَبَ", transliteration: "dhahaba", english: "to go / he went", partOfSpeech: "verb", exampleSentence: "ذهبَ أبي إلى السوقِ.", exampleEnglish: "My father went to the market." },
      { id: "4_2", lessonId: 4, arabic: "رَجَعَ", transliteration: "raja'a", english: "to return / he returned", partOfSpeech: "verb", exampleSentence: "رجعْنا قبلَ قليلٍ.", exampleEnglish: "We returned a short while ago." },
      { id: "4_3", lessonId: 4, arabic: "شَرِبَ", transliteration: "shariba", english: "to drink / he drank", partOfSpeech: "verb", exampleSentence: "شربتُ ماءً بارداً.", exampleEnglish: "I drank cold water." },
      { id: "4_4", lessonId: 4, arabic: "سَمِعَ", transliteration: "sami'a", english: "to hear / he heard", partOfSpeech: "verb", exampleSentence: "سمعْتُ الأذانَ.", exampleEnglish: "I heard the call to prayer." },
      { id: "4_5", lessonId: 4, arabic: "بَلَى", transliteration: "balā", english: "yes indeed / on the contrary", partOfSpeech: "particle", exampleSentence: "أما فهمتَ؟ بلى.", exampleEnglish: "Did you not understand? Yes indeed." },
      { id: "4_6", lessonId: 4, arabic: "الصيدليةُ", transliteration: "al-saydaliyyatu", english: "pharmacy / drugstore", partOfSpeech: "noun", plural: "صيدلياتٌ", exampleSentence: "ذهبتُ إلى الصيدليةِ.", exampleEnglish: "I went to the pharmacy." },
      { id: "4_7", lessonId: 4, arabic: "نِصفٌ", transliteration: "nisfun", english: "half", partOfSpeech: "noun", exampleSentence: "نصفُ ساعةٍ.", exampleEnglish: "Half an hour." },
      { id: "4_8", lessonId: 4, arabic: "الدواءُ", transliteration: "al-dawā'u", english: "medicine / medication", partOfSpeech: "noun", plural: "أدويةٌ", exampleSentence: "اشترى الدواءَ مِنَ الصيدليةِ.", exampleEnglish: "He bought the medicine from the pharmacy." }
    ],
    conjugations: [
      {
        id: "dhahaba_past",
        name: "ذَهَبَ (To Go - Past Tense)",
        type: "verb",
        baseForm: "ذَهَبَ",
        lessons: [4],
        conjugations: [
          { pronoun: "هو (He)", pronounEn: "He", arabic: "ذَهَبَ", english: "He went", explanation: "Default third-person singular masculine form." },
          { pronoun: "هي (She)", pronounEn: "She", arabic: "ذَهَبَتْ", english: "She went", explanation: "Takes silent feminine suffix (ـتْ)." },
          { pronoun: "أنتَ (You, m)", pronounEn: "You (m)", arabic: "ذَهَبْتَ", english: "You (m) went", explanation: "Takes voweled suffix (ـتَ)." },
          { pronoun: "أنتِ (You, f)", pronounEn: "You (f)", arabic: "ذَهَبْتِ", english: "You (f) went", explanation: "Takes voweled suffix (ـتِ)." },
          { pronoun: "أنا (I)", pronounEn: "I", arabic: "ذَهَبْتُ", english: "I went", explanation: "Takes voweled suffix (ـتُ)." },
          { pronoun: "هم (They, m)", pronounEn: "They (m)", arabic: "ذَهَبُوا", english: "They (m) went", explanation: "Takes plural waw + silent protective alif." },
          { pronoun: "هنَّ (They, f)", pronounEn: "They (f)", arabic: "ذَهَبْنَ", english: "They (f) went", explanation: "Takes plural nun suffix (ـنَ) with sukoon on root." },
          { pronoun: "أنتم (You all, m)", pronounEn: "You all (m)", arabic: "ذَهَبْتُمْ", english: "You all (m) went", explanation: "Takes plural masculine suffix (ـتُمْ)." },
          { pronoun: "أنتنَّ (You all, f)", pronounEn: "You all (f)", arabic: "ذَهَبْتُنَّ", english: "You all (f) went", explanation: "Takes plural feminine suffix (ـتُنَّ)." },
          { pronoun: "نحنُ (We)", pronounEn: "We", arabic: "ذَهَبْنَا", english: "We went", explanation: "Takes plural suffix (ـنَا)." }
        ]
      }
    ],
    quiz: [
      {
        id: "4_q1",
        type: "multiple-choice",
        questionText: "Identify the correct verb conjugation for 'They (women) went to the library':",
        options: ["ذهبوا إلى المكتبةِ.", "ذهبتْ إلى المكتبةِ.", "ذهَبْنَ إلى المكتبةِ.", "ذهبْنا إلى المكتبةِ."],
        correctAnswer: "ذهَبْنَ إلى المكتبةِ.",
        explanation: "The suffix for 'They (feminine plural)' is 'ـنَ', making the verb 'ذهَبْنَ'."
      },
      {
        id: "4_q2",
        type: "fill-in-the-blank",
        questionText: "Fill in the blank with the correct suffix: 'يا فاطمةُ، أأنتِ ... العصيرَ اليومَ؟' (did you drink?)",
        options: ["شربتَ", "شربتِ", "شربتُ", "شربْتُنَّ"],
        correctAnswer: "شربتِ",
        explanation: "Fatima is a single female (2nd-person sing. fem.), so the correct verb conjugation suffix is 'ـتِ' ('شربتِ')."
      },
      {
        id: "4_q3",
        type: "translation",
        questionText: "Answer this question affirmatively: 'أما فهمتَ الدرسَ؟' (Did you not understand the lesson?)",
        options: [
          "نعمْ، فهمتُ الدرسَ.",
          "بلى، فهمتُ الدرسَ.",
          "لا، ما فهمتُ الدرسَ.",
          "بلى، ما فهمتُ الدرسَ."
        ],
        correctAnswer: "بلى، فهمتُ الدرسَ.",
        explanation: "To answer a negative past tense question affirmatively, 'بلى' (Yes indeed!) must be used, followed by the positive verb statement."
      },
      {
        id: "4_q4",
        type: "multiple-choice",
        questionText: "What represents the correct helper vowel transformation for 'ذهبتْ' + 'البنتُ' when read together?",
        options: ["ذهبتُ البنتُ", "ذهبتَ البنتُ", "ذهبتِ البنتُ", "ذهبتْ البنتُ"],
        correctAnswer: "ذهبتِ البنتُ",
        explanation: "To avoid two consecutive sukoons (elision of helper vowel), the silent 'ta' of 'ذهبتْ' takes a temporary kasra helper vowel: 'ذهبتِ البنتُ'."
      }
    ]
  },
  {
    id: 5,
    titleArabic: "المفعولُ بهِ وعلاماتهُ",
    titleEnglish: "The Direct Object & Accusative Case",
    summary: "Explore the structure of the verbal sentence, identifying the direct object (المفعول به) as the receiver of the action in the accusative (mansoob) state.",
    difficulty: "Advanced",
    dialogue: [
      { speaker: "المدرس", arabic: "مَنْ فتحَ بابَ الفصلِ؟", english: "Who opened the classroom door?", explanation: "'بابَ' is the direct object (mabool bihi) of 'فتحَ', thus it is accusative (mansoob with fatha)." },
      { speaker: "حامد", arabic: "أنا فتحتُهُ.", english: "I opened it.", explanation: "'فتحتُهُ' = verb 'فتح' + subject pronoun 'تُ' (I) + direct object pronoun 'هُ' (it, referring to masculine door)." },
      { speaker: "المدرس", arabic: "ومَنْ فتحَ النوافذَ يا عليُّ؟", english: "And who opened the windows, O Ali?", explanation: "'النوافذَ' is the plural of 'النافذة' (the window), acting as direct object with fatha." },
      { speaker: "علي", arabic: "أنا فتحتُها.", english: "I opened them.", explanation: "'فتحتُها' uses 'ها' (feminine singular pronoun) to represent the plural windows (broken plural of non-human noun is treated as feminine singular)." },
      { speaker: "المدرس", arabic: "أكتبتُمُ الأجوبةَ يا أولادُ؟", english: "Did you all write the answers, O boys?", explanation: "'الأجوبةَ' (the answers, broken plural) is the direct object of 'كتبتُمُ' (nominative subject verb)." },
      { speaker: "فيصل", arabic: "لا، ما كتبْناها.", english: "No, we did not write them.", explanation: "'ما' is a past tense negation particle. 'كتبْناها' = 'كتب' + 'نا' (We, subject) + 'ها' (them, object)." },
      { speaker: "المدرس", arabic: "لماذا لمْ تكتبُوها؟", english: "Why did you all not write them?", explanation: "'لمْ' (did not) triggers present tense jussive verb 'تكتبوا', dropping the nun." },
      { speaker: "فيصل", arabic: "لأنَّنا لمْ نفهمِ الأسئلةَ.", english: "Because we did not understand the questions.", explanation: "'الأسئلةَ' (the questions) is the direct object (mansoob with fatha)." }
    ],
    grammarRules: [
      {
        title: "The Verbal Sentence Structure (الجملة الفعلية)",
        explanation: "A verbal sentence begins with a verb (فعل). The structure is: Verb + Subject (فاعل) + Direct Object (مفعول به). The subject is always nominative (marfoo, usually with damma). The direct object is always accusative (mansoob, usually with fatha).",
        examples: [
          { arabic: "قَرَأَ الطالبُ الدرسَ.", english: "The student read the lesson.", analysis: "'قَرَأَ' is past-tense verb. 'الطالبُ' is the subject (فاعل) which is marfoo with damma. 'الدرسَ' is the direct object (مفعول به) which is mansoob with fatha." },
          { arabic: "غَسَلَتْ أُمي القُمصانَ.", english: "My mother washed the shirts.", analysis: "'القمصانَ' (shirts, broken plural) is the direct object (mansoob with fatha)." }
        ]
      },
      {
        title: "Accusative Pronoun Suffixes as Direct Objects",
        explanation: "When a pronoun is the receiver of the action ('it', 'them', 'him', 'me'), it is attached directly to the verb following the subject suffix. These attached pronouns are called 'pronouns in place of accusative' (ضمير متصل في محل نصب مفعول به).",
        examples: [
          { arabic: "سَمِعْتُهُ.", english: "I heard him/it.", analysis: "سَمِعَ (verb) + ـتُ (I, subject) + ـهُ (him, object)." },
          { arabic: "فَهِمْنَاهَا.", english: "We understood them (f / non-human plural).", analysis: "فَهِمَ (verb) + ـنَا (we, subject) + ـهَا (them, object)." },
          { arabic: "سَأَلَني المدرسُ.", english: "The teacher asked me.", analysis: "When 'أنا' (me) is the object, a protective nun 'نـ' (called نون الوقاية) must be inserted between the verb and the first-person singular pronoun 'ي', resulting in 'ـني'." }
        ]
      },
      {
        title: "Plural Rules: Broken Plural as Feminine Singular",
        explanation: "In Arabic, non-human plural nouns (e.g., books, doors, windows) are grammatically treated as feminine singular. Therefore, when pointing to them or replacing them with a pronoun, you must use feminine singular forms.",
        examples: [
          { arabic: "الأبوابُ مفتوحةٌ.", english: "The doors are open. (Feminine singular predicate 'مفتوحةٌ')" },
          { arabic: "رأيتُ الكواكبَ وفهمتُها.", english: "I saw the planets and understood them. (Pronoun 'ها' represents masculine plural 'الكواكبَ')" }
        ]
      }
    ],
    vocabulary: [
      { id: "5_1", lessonId: 5, arabic: "فَتَحَ", transliteration: "fataha", english: "to open / he opened", partOfSpeech: "verb", exampleSentence: "فتحَ حامدٌ البابَ.", exampleEnglish: "Hamid opened the door." },
      { id: "5_2", lessonId: 5, arabic: "كَتَبَ", transliteration: "kataba", english: "to write / he wrote", partOfSpeech: "verb", exampleSentence: "كتبْتُ الرسالةَ.", exampleEnglish: "I wrote the letter." },
      { id: "5_3", lessonId: 5, arabic: "فَهِمَ", transliteration: "fahima", english: "to understand / he understood", partOfSpeech: "verb", exampleSentence: "هلْ فهمتَ الدرسَ؟", exampleEnglish: "Did you understand the lesson?" },
      { id: "5_4", lessonId: 5, arabic: "مَفْعولٌ بهِ", transliteration: "maf'ūlun bihi", english: "direct object", partOfSpeech: "noun", exampleSentence: "المفعولُ بهِ يكونُ منصوباً.", exampleEnglish: "The direct object is in the accusative state." },
      { id: "5_5", lessonId: 5, arabic: "بَابٌ", transliteration: "bābun", english: "door / gate", partOfSpeech: "noun", plural: "أبوابٌ", exampleSentence: "بابُ الفصلِ مفتوحٌ.", exampleEnglish: "The classroom door is open." },
      { id: "5_6", lessonId: 5, arabic: "نَافِذَةٌ", transliteration: "nāfidhatun", english: "window", partOfSpeech: "noun", plural: "نَوَافِذُ", exampleSentence: "أغلقتُ النافذةَ.", exampleEnglish: "I closed the window." },
      { id: "5_7", lessonId: 5, arabic: "جَوَابٌ", transliteration: "jawābun", english: "answer / response", partOfSpeech: "noun", plural: "أَجْوِبَةٌ", exampleSentence: "كتبتُ الأجوبةَ.", exampleEnglish: "I wrote the answers." },
      { id: "5_8", lessonId: 5, arabic: "سُؤَالٌ", transliteration: "su'ālun", english: "question", partOfSpeech: "noun", plural: "أَسْئِلَةٌ", exampleSentence: "فهمتُ الأسئلةَ.", exampleEnglish: "I understood the questions." }
    ],
    conjugations: [
      {
        id: "fahima_past",
        name: "فَهِمَ (To Understand - Past Tense)",
        type: "verb",
        baseForm: "فَهِمَ",
        lessons: [5],
        conjugations: [
          { pronoun: "هو (He)", pronounEn: "He", arabic: "فَهِمَ", english: "He understood", explanation: "Root verb with fatha on middle radical in past tense." },
          { pronoun: "هي (She)", pronounEn: "She", arabic: "فَهِمَتْ", english: "She understood", explanation: "Feminine marker suffix." },
          { pronoun: "أنتَ (You, m)", pronounEn: "You (m)", arabic: "فَهِمْتَ", english: "You (m) understood", explanation: "Sukoon on third radical 'ميم'." },
          { pronoun: "أنتِ (You, f)", pronounEn: "You (f)", arabic: "فَهِمْتِ", english: "You (f) understood", explanation: "Feminine voweled suffix." },
          { pronoun: "أنا (I)", pronounEn: "I", arabic: "فَهِمْتُ", english: "I understood", explanation: "First-person singular suffix." },
          { pronoun: "هم (They, m)", pronounEn: "They (m)", arabic: "فَهِمُوا", english: "They (m) understood", explanation: "Takes plural waw." },
          { pronoun: "هنَّ (They, f)", pronounEn: "They (f)", arabic: "فَهِمْنَ", english: "They (f) understood", explanation: "Feminine plural third-person suffix." },
          { pronoun: "أنتم (You all, m)", pronounEn: "You all (m)", arabic: "فَهِمْتُمْ", english: "You all (m) understood", explanation: "Plural masculine second-person suffix." },
          { pronoun: "أنتنَّ (You all, f)", pronounEn: "You all (f)", arabic: "فَهِمْتُنَّ", english: "You all (f) understood", explanation: "Plural feminine second-person suffix." },
          { pronoun: "نحنُ (We)", pronounEn: "We", arabic: "فَهِمْنَا", english: "We understood", explanation: "First-person plural suffix." }
        ]
      }
    ],
    quiz: [
      {
        id: "5_q1",
        type: "multiple-choice",
        questionText: "Identify the Direct Object (Maf'ool Bihi) in this sentence: 'قَتَلَ الرَّجُلُ الحَيَّةَ بِالحَجَرِ' (The man killed the snake with a stone):",
        options: ["الرَّجُلُ", "الحَيَّةَ", "الحَجَرِ", "قَتَلَ"],
        correctAnswer: "الحَيَّةَ",
        explanation: "'الحيّةَ' (the snake) is the receiver of the action of killing. It is marked with fatha (accusative/mansoob)."
      },
      {
        id: "5_q2",
        type: "fill-in-the-blank",
        questionText: "Fill in the blank with the correct direct object vowel: 'غَسَلَتِ البنتُ ...'",
        options: ["القميصُ", "القميصَ", "القميصِ", "قميصٍ"],
        correctAnswer: "القميصَ",
        explanation: "The shirt is the direct object, so it must be accusative (mansoob with fatha) -> 'القميصَ'."
      },
      {
        id: "5_q3",
        type: "case-ending",
        questionText: "Which represents the correct attached pronoun translation for 'We understood them (the non-human lessons)':",
        options: ["فهمناهُمْ", "فهمناها", "فهمناهُ", "فهمناكُمْ"],
        correctAnswer: "فهمناها",
        explanation: "Because 'Lessons' are non-human plural, they are grammatically feminine singular, replaced by pronoun 'ها'."
      },
      {
        id: "5_q4",
        type: "translation",
        questionText: "Translate: 'The teacher asked me a question.'",
        options: [
          "سَأَلَني المدرسُ سُؤَالاً.",
          "سَأَلَ المدرسُ إيَّايَ سُؤَالٌ.",
          "سَأَلَتْني المدرسُ سُؤَالاً.",
          "سَأَلَ المدرسِ سُؤَالاً."
        ],
        correctAnswer: "سَأَلَني المدرسُ سُؤَالاً.",
        explanation: "'سَأَلَ' (asked) + 'ني' (me with protective nun) + 'المدرسُ' (subject, marfoo) + 'سُؤَالاً' (direct object, mansoob)."
      }
    ]
  }
];
