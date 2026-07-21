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
  Sun,
  Moon,
  LogOut,
  User,
  Shield,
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
import LoginScreen from './components/LoginScreen';
import TeacherDashboard from './components/TeacherDashboard';

interface UserSession {
  role: 'student' | 'teacher';
  id: string;
  name: string;
}

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('madinah_theme') as 'dark' | 'light') || 'dark';
  });

  // Authentication session state
  const [session, setSession] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('madinah_user_session');
    return saved ? JSON.parse(saved) : null;
  });

  // Application tabs
  const [activeTab, setActiveTab] = useState<AppTab>('lessons');
  const [selectedLessonId, setSelectedLessonId] = useState<number>(1);

  // Persistent student progress
  const [masteredWordIds, setMasteredWordIds] = useState<string[]>([]);
  const [quizScores, setQuizScores] = useState<Record<number, number>>({});
  const [quizMode, setQuizMode] = useState<'lesson' | 'exam'>('lesson');
  const [examHighScores, setExamHighScores] = useState<Record<string, number>>({});

  // Apply theme to document
  useEffect(() => {
    localStorage.setItem('madinah_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Loading state for progress restoration upon session or load
  useEffect(() => {
    try {
      if (session && session.role === 'student') {
        const registryString = localStorage.getItem('madinah_students_registry');
        if (registryString) {
          const registry = JSON.parse(registryString);
          const profile = registry.find((s: any) => s.id === session.id);
          if (profile) {
            setMasteredWordIds(profile.masteredWordIds || []);
            setQuizScores(profile.quizScores || {});
            setExamHighScores(profile.examHighScores || {});
            return;
          }
        }
      }

      // Fallback/Legacy local loading if no student registry profile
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
  }, [session]);

  const handleLogin = (role: 'student' | 'teacher', id: string, name: string) => {
    const newSession = { role, id, name };
    setSession(newSession);
    localStorage.setItem('madinah_user_session', JSON.stringify(newSession));

    if (role === 'student') {
      const registryString = localStorage.getItem('madinah_students_registry');
      let registry = registryString ? JSON.parse(registryString) : [];
      let profile = registry.find((s: any) => s.id === id);

      if (profile) {
        setMasteredWordIds(profile.masteredWordIds || []);
        setQuizScores(profile.quizScores || {});
        setExamHighScores(profile.examHighScores || {});
      } else {
        const newProfile = {
          id,
          name,
          masteredWordIds: [],
          quizScores: {},
          examHighScores: {},
          lastActive: 'Just active'
        };
        registry.push(newProfile);
        localStorage.setItem('madinah_students_registry', JSON.stringify(registry));
        setMasteredWordIds([]);
        setQuizScores({});
        setExamHighScores({});
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('madinah_user_session');
    setSession(null);
  };

  const updateRegistryForStudent = (
    id: string,
    words: string[],
    quizzes: Record<number, number>,
    exams: Record<string, number>
  ) => {
    const registryString = localStorage.getItem('madinah_students_registry');
    if (!registryString) return;
    try {
      let registry = JSON.parse(registryString);
      const idx = registry.findIndex((s: any) => s.id === id);
      if (idx !== -1) {
        registry[idx] = {
          ...registry[idx],
          masteredWordIds: words,
          quizScores: quizzes,
          examHighScores: exams,
          lastActive: 'Just active'
        };
        localStorage.setItem('madinah_students_registry', JSON.stringify(registry));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Update mastered words in localStorage & Registry
  const handleToggleMastered = (id: string) => {
    setMasteredWordIds((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem('madinah_vocab_mastered_ids', JSON.stringify(updated));
      if (session && session.role === 'student') {
        updateRegistryForStudent(session.id, updated, quizScores, examHighScores);
      }
      return updated;
    });
  };

  // Update high scores & Registry
  const handleQuizFinished = (score: number, total: number) => {
    setQuizScores((prev) => {
      const bestScore = prev[selectedLessonId] || 0;
      if (score > bestScore) {
        const updated = { ...prev, [selectedLessonId]: score };
        localStorage.setItem('madinah_quiz_scores', JSON.stringify(updated));
        if (session && session.role === 'student') {
          updateRegistryForStudent(session.id, masteredWordIds, updated, examHighScores);
        }
        return updated;
      }
      return prev;
    });
  };

  // Update exam scores & Registry
  const handleExamFinished = (level: 'easy' | 'moderate' | 'hard', score: number, total: number) => {
    setExamHighScores((prev) => {
      const bestScore = prev[level] || 0;
      if (score > bestScore) {
        const updated = { ...prev, [level]: score };
        localStorage.setItem('madinah_exam_scores', JSON.stringify(updated));
        if (session && session.role === 'student') {
          updateRegistryForStudent(session.id, masteredWordIds, quizScores, updated);
        }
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

  // If there's no active session, render the Login Screen
  if (!session) {
    return (
      <LoginScreen
        onLogin={handleLogin}
        isDark={theme === 'dark'}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
    );
  }

  // Render main application
  return (
    <div className="min-h-screen bg-theme-bg text-theme-text flex flex-col antialiased transition-colors duration-300">
      {/* Arabic Calligraphy Header banner */}
      <div className="bg-gradient-to-r from-emerald-950/5 via-theme-card to-emerald-950/5 border-b border-theme-border py-3 text-center px-4">
        <p className="text-xs sm:text-sm font-serif text-emerald-600 dark:text-emerald-400 tracking-wide font-bold">
          دُرُوسُ اللُّغَةِ العَرَبِيَّةِ لِغَيْرِ النَّاطِقِينَ بِهَا — الكِتَابُ الثاني
        </p>
      </div>

      {/* Main Brand Navbar */}
      <header className="bg-theme-card border-b border-theme-border sticky top-0 z-50 shadow-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600/10 border border-emerald-500/20 rounded-xl flex items-center justify-center shadow shadow-emerald-950/5">
              <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black text-theme-text tracking-tight flex items-center gap-1.5 leading-none">
                Madinah Arabic <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold font-mono">Book 2</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-theme-text-muted mt-0.5">
                Interactive Study Companion
              </p>
            </div>
          </div>

          {/* Quick Stats overview & User Info */}
          <div className="flex items-center gap-4 sm:gap-6">
            {session.role === 'student' ? (
              <>
                <div className="hidden md:flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[9px] text-theme-text-muted uppercase font-bold tracking-wider">Vocab progress</p>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {masteredWordIds.length} / {allVocabCount} Mastered
                    </p>
                  </div>
                  <div className="h-6 w-[1px] bg-theme-border" />
                  <div className="text-right">
                    <p className="text-[9px] text-theme-text-muted uppercase font-bold tracking-wider">Quizzes Passed</p>
                    <p className="text-xs font-bold text-amber-600 dark:text-amber-500">
                      {Object.keys(quizScores).length} Passed
                    </p>
                  </div>
                </div>

                <div className="h-6 w-[1px] bg-theme-border hidden md:block" />

                {/* Profile Badge */}
                <div className="flex items-center gap-2 bg-theme-deep px-3 py-1.5 rounded-xl border border-theme-border transition-colors duration-300">
                  <div className="w-6 h-6 bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center font-bold text-xs">
                    S
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-theme-text leading-none truncate max-w-[80px] sm:max-w-[120px]">
                      {session.name}
                    </p>
                    <p className="text-[8px] text-theme-text-muted leading-none mt-0.5">{session.id}</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2 bg-theme-deep px-3 py-1.5 rounded-xl border border-theme-border transition-colors duration-300">
                <div className="w-6 h-6 bg-amber-600/20 text-amber-600 dark:text-amber-500 rounded-full flex items-center justify-center font-bold text-xs">
                  T
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-theme-text leading-none truncate max-w-[120px]">
                    {session.name}
                  </p>
                  <p className="text-[8px] text-amber-600 dark:text-amber-500 font-bold leading-none mt-0.5">Teacher</p>
                </div>
              </div>
            )}

            {/* Quick Actions (Theme & Logout) */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
                className="p-2 bg-theme-deep hover:bg-theme-border text-theme-text-muted hover:text-theme-text rounded-xl border border-theme-border transition duration-300 cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
              </button>

              <button
                onClick={handleLogout}
                title="Sign Out"
                className="p-2 bg-theme-deep hover:bg-rose-500/10 text-theme-text-muted hover:text-rose-500 rounded-xl border border-theme-border transition duration-300 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Primary Dashboard layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {session.role === 'teacher' ? (
          <TeacherDashboard
            teacherName={session.name}
            onLogout={handleLogout}
          />
        ) : (
          <>
            {/* Core Tab Navigation */}
            <div className="flex overflow-x-auto gap-2 bg-theme-card/50 border border-theme-border p-1.5 rounded-2xl shadow-inner scrollbar-hide transition-colors duration-300">
              <button
                onClick={() => setActiveTab('lessons')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 cursor-pointer ${
                  activeTab === 'lessons'
                    ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                    : 'text-theme-text-muted hover:text-theme-text'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Lessons Navigator
              </button>
              
              <button
                onClick={() => setActiveTab('flashcards')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 cursor-pointer ${
                  activeTab === 'flashcards'
                    ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                    : 'text-theme-text-muted hover:text-theme-text'
                }`}
              >
                <BookmarkCheck className="w-4 h-4" />
                Vocabulary Flashcards
              </button>

              <button
                onClick={() => setActiveTab('conjugation')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 cursor-pointer ${
                  activeTab === 'conjugation'
                    ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                    : 'text-theme-text-muted hover:text-theme-text'
                }`}
              >
                <Zap className="w-4 h-4" />
                Conjugation Trainer
              </button>

              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 cursor-pointer ${
                  activeTab === 'quiz'
                    ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                    : 'text-theme-text-muted hover:text-theme-text'
                }`}
              >
                <Award className="w-4 h-4" />
                Grammar Quizzes
              </button>

              <button
                onClick={() => setActiveTab('progress')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 cursor-pointer ${
                  activeTab === 'progress'
                    ? 'bg-emerald-600 text-white shadow shadow-emerald-900/20'
                    : 'text-theme-text-muted hover:text-theme-text'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                Dashboard Progress
              </button>
            </div>

            {/* Global Lesson Selector bar (Only visible for learning tabs, not for global progress or active exam) */}
            {activeTab !== 'progress' && !(activeTab === 'quiz' && quizMode === 'exam') && (
              <div className="bg-theme-card border border-theme-border rounded-3xl p-5 shadow flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-300">
                <div className="space-y-1">
                  <h3 className="font-bold text-theme-text text-sm flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-emerald-500" /> Active Course Lesson
                  </h3>
                  <p className="text-xs text-theme-text-muted">
                    Select from the original Madinah University Book 2 study chapters below
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {LESSONS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setSelectedLessonId(l.id)}
                      id={`lesson-tab-${l.id}`}
                      className={`px-4 py-2.5 rounded-xl border text-xs font-semibold tracking-wide transition flex items-center gap-2 cursor-pointer ${
                        selectedLessonId === l.id
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-600 dark:text-emerald-400 shadow-sm'
                          : 'bg-theme-deep border-theme-border hover:bg-theme-card-hover text-theme-text-muted hover:text-theme-text'
                      }`}
                    >
                      <span className="font-mono text-[10px] bg-theme-border px-1.5 py-0.5 rounded text-theme-text-muted">
                        Ch {l.id}
                      </span>
                      {l.titleEnglish.split(' ')[0]}
                    </button>
                  ))}
                  {/* Optional All filter for flashcards/conjugations */}
                  {(activeTab === 'flashcards' || activeTab === 'conjugation') && (
                    <button
                      onClick={() => setSelectedLessonId(999)} // Use 999 as placeholder for All
                      className={`px-4 py-2.5 rounded-xl border text-xs font-semibold tracking-wide transition flex items-center gap-2 cursor-pointer ${
                        selectedLessonId === 999
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-600 dark:text-emerald-400 shadow-sm'
                          : 'bg-theme-deep border-theme-border hover:bg-theme-card-hover text-theme-text-muted hover:text-theme-text'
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
                          Quiz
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
          </>
        )}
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
