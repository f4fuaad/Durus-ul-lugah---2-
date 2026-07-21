import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Award,
  Zap,
  BookmarkCheck,
  TrendingUp,
  ChevronRight,
  Layers,
  Sparkles,
  Info,
  CheckCircle,
} from 'lucide-react';
import { LESSONS } from './data/lessons';
import { AppTab, VocabularyWord, ConjugationSubject } from './types';

// Import custom interactive sub-components
import LessonNavigator from './components/LessonNavigator';
import FlashcardDeck from './components/FlashcardDeck';
import ConjugationWorkshop from './components/ConjugationWorkshop';
import QuizEngine from './components/QuizEngine';
import DashboardProgress from './components/DashboardProgress';
import LevelExamEngine from './components/LevelExamEngine';

export default function App() {
  // Application tabs
  const [activeTab, setActiveTab] = useState<AppTab>('lessons');
  const [selectedLessonId, setSelectedLessonId] = useState<number>(1);

  // Persistent student progress
  const [masteredWordIds, setMasteredWordIds] = useState<string[]>([]);
  const [quizScores, setQuizScores] = useState<Record<number, number>>({});
  const [quizMode, setQuizMode] = useState<'lesson' | 'exam'>('lesson');
  const [examHighScores, setExamHighScores] = useState<Record<string, number>>({});

  // Loading state for progress restoration
  useEffect(() => {
    try {
      const savedVocab = localStorage.getItem('madinah_vocab_mastered_ids');
      if (savedVocab) {
        setMasteredWordIds(JSON.parse(savedVocab));
      }

      const savedScores = localStorage.getItem('madinah_quiz_scores');
      if (savedScores) {
        setQuizScores(JSON.parse(savedScores));
      }

      const savedExamScores = localStorage.getItem('madinah_exam_scores');
      if (savedExamScores) {
        setExamHighScores(JSON.parse(savedExamScores));
      }
    } catch (e) {
      console.error('Failed to load study progress:', e);
    }
  }, []);

  // Update mastered words in localStorage
  const handleToggleMastered = (id: string) => {
    setMasteredWordIds((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem('madinah_vocab_mastered_ids', JSON.stringify(updated));
      return updated;
    });
  };

  // Update high scores
  const handleQuizFinished = (score: number, total: number) => {
    setQuizScores((prev) => {
      const bestScore = prev[selectedLessonId] || 0;
      if (score > bestScore) {
        const updated = { ...prev, [selectedLessonId]: score };
        localStorage.setItem('madinah_quiz_scores', JSON.stringify(updated));
        return updated;
      }
      return prev;
    });
  };

  // Update exam scores
  const handleExamFinished = (level: 'easy' | 'moderate' | 'hard', score: number, total: number) => {
    setExamHighScores((prev) => {
      const bestScore = prev[level] || 0;
      if (score > bestScore) {
        const updated = { ...prev, [level]: score };
        localStorage.setItem('madinah_exam_scores', JSON.stringify(updated));
        return updated;
      }
      return prev;
    });
  };

  // Extract currently selected lesson details
  const activeLesson = LESSONS.find((l) => l.id === selectedLessonId) || LESSONS[0];

  // Helper values for progress reporting
  const allVocabCount = LESSONS.reduce((acc, curr) => acc + curr.vocabulary.length, 0);
  const allVocabulary: VocabularyWord[] = LESSONS.flatMap((l) => l.vocabulary);
  const allConjugations: ConjugationSubject[] = LESSONS.flatMap((l) => l.conjugations);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased">
      {/* Arabic Calligraphy Header banner */}
      <div className="bg-gradient-to-r from-emerald-950/20 via-slate-900/60 to-emerald-950/20 border-b border-slate-900 py-3 text-center px-4">
        <p className="text-xs sm:text-sm font-serif text-emerald-400 tracking-wide font-bold">
          دُرُوسُ اللُّغَةِ العَرَبِيَّةِ لِغَيْرِ النَّاطِقِينَ بِهَا — الكِتَابُ الثاني
        </p>
      </div>

      {/* Main Brand Navbar */}
      <header className="bg-slate-900 border-b border-slate-800/80 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600/10 border border-emerald-500/20 rounded-xl flex items-center justify-center shadow shadow-emerald-950/50">
              <BookOpen className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black text-white tracking-tight flex items-center gap-1.5 leading-none">
                Madinah Arabic <span className="text-xs text-emerald-400 font-bold font-mono">Book 2</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                Interactive Grammatical Study Companion
              </p>
            </div>
          </div>

          {/* Quick Stats overview */}
          <div className="hidden md:flex items-center gap-6">
            <div className="text-right">
              <p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Vocab progress</p>
              <p className="text-xs font-bold text-emerald-400">
                {masteredWordIds.length} / {allVocabCount} Mastered
              </p>
            </div>
            <div className="h-6 w-[1px] bg-slate-800" />
            <div className="text-right">
              <p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Quizzes Passed</p>
              <p className="text-xs font-bold text-amber-400">
                {Object.keys(quizScores).length} Passed
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Primary Dashboard layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Core Tab Navigation */}
        <div className="flex overflow-x-auto gap-2 bg-slate-900/50 border border-slate-900 p-1.5 rounded-2xl shadow-inner scrollbar-hide">
          <button
            onClick={() => setActiveTab('lessons')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 ${
              activeTab === 'lessons'
                ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Lessons Navigator
          </button>
          
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 ${
              activeTab === 'flashcards'
                ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookmarkCheck className="w-4 h-4" />
            Vocabulary Flashcards
          </button>

          <button
            onClick={() => setActiveTab('conjugation')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 ${
              activeTab === 'conjugation'
                ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-4 h-4" />
            Conjugation Trainer
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 ${
              activeTab === 'quiz'
                ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Award className="w-4 h-4" />
            Grammar Quizzes
          </button>

          <button
            onClick={() => setActiveTab('progress')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 ${
              activeTab === 'progress'
                ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            Dashboard Progress
          </button>
        </div>

        {/* Global Lesson Selector bar (Only visible for learning tabs, not for global progress or active exam) */}
        {activeTab !== 'progress' && !(activeTab === 'quiz' && quizMode === 'exam') && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-emerald-400" /> Active Course Lesson
              </h3>
              <p className="text-xs text-slate-400">
                Select from the original Madinah University Book 2 study chapters below
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {LESSONS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setSelectedLessonId(l.id)}
                  id={`lesson-tab-${l.id}`}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-semibold tracking-wide transition flex items-center gap-2 ${
                    selectedLessonId === l.id
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-sm'
                      : 'bg-slate-950 border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="font-mono text-[10px] bg-slate-800/80 px-1.5 py-0.5 rounded text-slate-400">
                    Ch {l.id}
                  </span>
                  {l.titleEnglish.split(' ')[0]}
                </button>
              ))}
              {/* Optional All filter for flashcards/conjugations */}
              {(activeTab === 'flashcards' || activeTab === 'conjugation') && (
                <button
                  onClick={() => setSelectedLessonId(999)} // Use 999 as placeholder for All
                  className={`px-4 py-2.5 rounded-xl border text-xs font-semibold tracking-wide transition flex items-center gap-2 ${
                    selectedLessonId === 999
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-sm'
                      : 'bg-slate-950 border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All Chapters
                </button>
              )}
            </div>
          </div>
        )}

        {/* Tab view routing */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'lessons' && (
              <motion.div
                key="lessons"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.15 }}
              >
                <LessonNavigator
                  lesson={activeLesson}
                  onStartQuiz={() => setActiveTab('quiz')}
                  onGoToFlashcards={() => setActiveTab('flashcards')}
                  onGoToConjugations={() => setActiveTab('conjugation')}
                />
              </motion.div>
            )}

            {activeTab === 'flashcards' && (
              <motion.div
                key="flashcards"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.15 }}
              >
                <FlashcardDeck
                  vocabulary={allVocabulary}
                  masteredWordIds={masteredWordIds}
                  onToggleMastered={handleToggleMastered}
                  selectedLessonId={selectedLessonId === 999 ? 'all' : selectedLessonId}
                />
              </motion.div>
            )}

            {activeTab === 'conjugation' && (
              <motion.div
                key="conjugation"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.15 }}
              >
                <ConjugationWorkshop
                  subjects={allConjugations}
                  selectedLessonId={selectedLessonId === 999 ? 'all' : selectedLessonId}
                />
              </motion.div>
            )}

            {activeTab === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                {/* Quiz/Exam Mode Selector */}
                <div className="flex justify-center">
                  <div className="bg-slate-900 border border-slate-800 p-1 rounded-2xl inline-flex shadow-inner">
                    <button
                      onClick={() => setQuizMode('lesson')}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                        quizMode === 'lesson'
                          ? 'bg-emerald-600 text-white shadow shadow-emerald-950/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" />
                      Lesson Practice Quizzes
                    </button>
                    <button
                      onClick={() => setQuizMode('exam')}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                        quizMode === 'exam'
                          ? 'bg-emerald-600 text-white shadow shadow-emerald-950/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Award className="w-4 h-4" />
                      Exam - Level 1-3
                    </button>
                  </div>
                </div>

                {quizMode === 'lesson' ? (
                  <QuizEngine
                    questions={activeLesson.quiz}
                    topicTitle={activeLesson.titleEnglish}
                    onQuizFinished={handleQuizFinished}
                  />
                ) : (
                  <LevelExamEngine
                    onExamFinished={handleExamFinished}
                    savedHighScores={examHighScores}
                  />
                )}
              </motion.div>
            )}

            {activeTab === 'progress' && (
              <motion.div
                key="progress"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.15 }}
              >
                <DashboardProgress
                  lessons={LESSONS}
                  masteredWordIds={masteredWordIds}
                  quizScores={quizScores}
                  vocabCount={allVocabCount}
                  examHighScores={examHighScores}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Styled Scholarly Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-10 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <p className="font-serif italic leading-relaxed text-slate-400">
            "Verily, We have sent it down as an Arabic Quran so that you may understand." (Surah Yusuf: 2)
          </p>
          <div className="h-[1px] w-24 bg-slate-800 mx-auto" />
          <p className="font-sans">
            Madinah Book 2 Companion • Designed with academic rigor for English-speaking students.
          </p>
        </div>
      </footer>
    </div>
  );
}
