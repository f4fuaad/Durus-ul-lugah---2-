export interface VocabularyWord {
  id: string;
  arabic: string;
  transliteration: string;
  english: string;
  partOfSpeech: 'noun' | 'verb' | 'particle' | 'phrase' | 'adjective' | 'number';
  plural?: string;
  exampleSentence?: string;
  exampleEnglish?: string;
  lessonId: number;
}

export interface DialogueLine {
  speaker: string;
  arabic: string;
  english: string;
  explanation?: string; // Grammar note for this line
}

export interface GrammarRule {
  title: string;
  explanation: string;
  examples: {
    arabic: string;
    english: string;
    analysis?: string;
  }[];
  tableData?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ConjugationForm {
  pronoun: string;
  pronounEn: string;
  arabic: string;
  english: string;
  explanation?: string;
}

export interface ConjugationSubject {
  id: string;
  name: string; // e.g. "ليس (Negation Verb)"
  type: 'verb' | 'particle';
  baseForm: string;
  lessons: number[];
  conjugations: ConjugationForm[];
}

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'fill-in-the-blank' | 'translation' | 'case-ending';
  questionText: string;
  questionArabic?: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Lesson {
  id: number;
  titleArabic: string;
  titleEnglish: string;
  summary: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  dialogue: DialogueLine[];
  grammarRules: GrammarRule[];
  vocabulary: VocabularyWord[];
  conjugations: ConjugationSubject[];
  quiz: QuizQuestion[];
}

export type AppTab = 'lessons' | 'flashcards' | 'conjugation' | 'quiz' | 'progress';
