import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  BookOpen,
  RotateCw,
  CheckCircle,
  XCircle,
  ChevronRight,
  HelpCircle,
  TrendingUp,
  Sparkles,
  Brain,
  Trophy,
  Shield,
  Layers,
  Timer
} from 'lucide-react';
import { QuizQuestion } from '../types';
import { EXAM_LEVELS } from '../data/examQuestions';
import { speakArabic } from '../utils/speech';

interface LevelExamEngineProps {
  onExamFinished: (level: 'easy' | 'moderate' | 'hard', score: number, total: number) => void;
  savedHighScores?: Record<string, number>;
}

type Difficulty = 'easy' | 'moderate' | 'hard';

// Configurable time limits (in seconds) based on difficulty levels
const TIME_LIMITS: Record<Difficulty, number> = {
  easy: 45,
  moderate: 30,
  hard: 15,
};

export default function LevelExamEngine({
  onExamFinished,
  savedHighScores = {}
}: LevelExamEngineProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [examFinished, setExamFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  // Active question set based on selected difficulty
  const questions = selectedDifficulty ? EXAM_LEVELS[selectedDifficulty] : [];
  const currentQuestion = questions[currentIdx];

  // Handle ticking timer
  useEffect(() => {
    if (!selectedDifficulty || examFinished || isAnswered) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Mark as answered and set selectedAnswer to empty string to indicate a timeout
          setIsAnswered(true);
          setSelectedAnswer('');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedDifficulty, examFinished, isAnswered, currentIdx]);

  const handleStartExam = (diff: Difficulty) => {
    setSelectedDifficulty(diff);
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setExamFinished(false);
    setTimeLeft(TIME_LIMITS[diff]);
  };

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    const correct = option === currentQuestion.correctAnswer;
    if (correct) {
      setScore((prev) => prev + 1);
    }

    // Speech vocalization
    if (currentQuestion.questionArabic) {
      speakArabic(currentQuestion.questionArabic);
    } else if (option.match(/[\u0600-\u06FF]/)) {
      speakArabic(option);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      if (selectedDifficulty) {
        setTimeLeft(TIME_LIMITS[selectedDifficulty]);
      }
    } else {
      setExamFinished(true);
      if (selectedDifficulty) {
        onExamFinished(selectedDifficulty, score, questions.length);
      }
    }
  };

  const handleReset = () => {
    setSelectedDifficulty(null);
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setExamFinished(false);
    setTimeLeft(0);
  };

  const getDifficultyBadge = (diff: Difficulty) => {
    switch (diff) {
      case 'easy':
        return { label: 'Easy (مُبْتَدِئ)', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' };
      case 'moderate':
        return { label: 'Moderate (مُتَوَسِّط)', color: 'bg-blue-500/10 text-blue-400 border-blue-500/25' };
      case 'hard':
        return { label: 'Hard (مُتَقَدِّم)', color: 'bg-amber-500/10 text-amber-400 border-amber-500/25' };
    }
  };

  const getRank = (percentage: number) => {
    if (percentage === 100) return { title: 'Scholarly Mufti (مُفْتِي)', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
    if (percentage >= 80) return { title: 'Dahab Scholar (عَالِم)', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
    if (percentage >= 60) return { title: 'Diligent Disciple (مُجْتَهِد)', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' };
    return { title: 'Beginner Seeker (طَالِب)', color: 'text-slate-400 bg-slate-500/10 border-slate-500/20' };
  };

  const percentage = selectedDifficulty ? Math.round((score / questions.length) * 100) : 0;
  const rank = getRank(percentage);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <AnimatePresence mode="wait">
        {/* Difficulty Selection Screen */}
        {!selectedDifficulty ? (
          <motion.div
            key="selection-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Exam Header Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-center shrink-0">
                  <Trophy className="w-7 h-7 text-amber-400" />
                </div>
                <div className="space-y-1">
                  <span className="bg-amber-500/10 text-amber-400 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded border border-amber-500/20">
                    Comprehensive Exam
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                    Exam - Level 1-3
                  </h2>
                  <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
                    Test your understanding of lessons 1, 2, and 3: 
                    <span className="text-emerald-400 font-medium"> Inna & Its Sisters</span>, 
                    <span className="text-blue-400 font-medium"> Negation with Laysa</span>, and 
                    <span className="text-amber-400 font-medium"> Superlatives & Compound Numbers (11-20)</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Difficulty Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {(['easy', 'moderate', 'hard'] as Difficulty[]).map((level) => {
                const badge = getDifficultyBadge(level);
                const highScore = savedHighScores[level] ?? 0;
                
                let details = '';
                let icon = null;

                if (level === 'easy') {
                  details = 'Basic syntax of Inna, straightforward Laysa negations, and simple comparative patterns.';
                  icon = <BookOpen className="w-6 h-6 text-emerald-400" />;
                } else if (level === 'moderate') {
                  details = 'Plural noun structures with Inna, complex Laysa conjugations, and standard numbers 11-20.';
                  icon = <Brain className="w-6 h-6 text-blue-400" />;
                } else {
                  details = 'Advanced phonetic shifts, diptotes in genitive, dual numbers (12) case-endings, and compound sentence logic.';
                  icon = <Shield className="w-6 h-6 text-amber-400" />;
                }

                return (
                  <button
                    key={level}
                    onClick={() => handleStartExam(level)}
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 text-left transition-all duration-200 hover:shadow-lg hover:shadow-slate-950/50 group flex flex-col justify-between min-h-[220px]"
                  >
                    <div className="space-y-4 w-full">
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850">
                          {icon}
                        </div>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${badge.color}`}>
                          {badge.label}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-bold text-white text-base capitalize group-hover:text-emerald-400 transition">
                          {level} Level
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed mb-3">
                          {details}
                        </p>
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold font-mono px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-500">
                          <Timer className="w-3.5 h-3.5 shrink-0 animate-pulse" />
                          <span>{TIME_LIMITS[level]}s Limit</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-850 w-full flex items-center justify-between text-[11px] text-slate-500 font-mono">
                      <span>High Score:</span>
                      <span className="font-bold text-slate-300">
                        {highScore}/10 ({highScore * 10}%)
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : !examFinished ? (
          /* Active Exam Screen */
          <motion.div
            key="active-exam"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden"
          >
            {/* Header with Exit Button */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleReset}
                  className="text-xs text-slate-400 hover:text-slate-200 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-750 transition cursor-pointer"
                >
                  Exit Exam
                </button>
                <div className="h-4 w-[1px] bg-slate-800 hidden sm:block" />
                <div>
                  <h3 className="font-bold text-white text-sm">
                    Exam - Level 1-3
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Layers className="w-3 h-3 text-emerald-400" />
                    {selectedDifficulty.toUpperCase()} LEVEL
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-between sm:justify-end w-full sm:w-auto">
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all duration-300 ${
                  timeLeft <= 5 
                    ? 'bg-rose-500/15 border-rose-500 text-rose-500 animate-pulse' 
                    : 'bg-slate-900 border-slate-800 text-amber-500'
                }`}>
                  <Timer className={`w-4 h-4 shrink-0 ${timeLeft <= 5 ? 'animate-bounce' : ''}`} />
                  <span>{timeLeft}s</span>
                </div>
                <span className="text-xs bg-slate-900 text-slate-300 font-mono px-2.5 py-1.5 rounded-lg border border-slate-800 shrink-0">
                  Question {currentIdx + 1} / {questions.length}
                </span>
              </div>
            </div>

            {/* Exam Progress Bar */}
            <div className="w-full bg-slate-850 h-1">
              <div
                className="bg-amber-500 h-full transition-all duration-300"
                style={{ width: `${(currentIdx / questions.length) * 100}%` }}
              />
            </div>

            {/* Timer Visual Countdown Bar */}
            {selectedDifficulty && (
              <div className="w-full bg-slate-950 h-1 border-t border-slate-850 overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ease-linear ${
                    timeLeft <= 5 ? 'bg-rose-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${(timeLeft / TIME_LIMITS[selectedDifficulty]) * 100}%` }}
                />
              </div>
            )}

            {/* Question Body */}
            <div className="p-6 space-y-6">
              {isAnswered && selectedAnswer === '' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-xs font-semibold flex items-center gap-3"
                >
                  <Timer className="w-5 h-5 text-rose-500 shrink-0 animate-bounce" />
                  <div>
                    <p className="font-bold">Time's Up!</p>
                    <p className="text-slate-400 mt-0.5">You didn't select an answer in time for this question. Review the correct rule explanation below.</p>
                  </div>
                </motion.div>
              )}
              <div className="space-y-3">
                <span className="bg-slate-850 text-slate-400 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                  {currentQuestion.type.replace('-', ' ')}
                </span>
                <p className="text-lg font-bold text-slate-100 leading-relaxed">
                  {currentQuestion.questionText}
                </p>
                {currentQuestion.questionArabic && (
                  <p className="text-3xl font-serif text-right text-emerald-400 font-bold py-2 rtl leading-normal select-all">
                    {currentQuestion.questionArabic}
                  </p>
                )}
              </div>

              {/* Multiple Choice Options */}
              <div className="space-y-3">
                {currentQuestion.options?.map((option, idx) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect = option === currentQuestion.correctAnswer;

                  let style =
                    'bg-slate-950 border-slate-850 hover:bg-slate-850 text-slate-300 hover:border-slate-700';
                  let iconNode = null;

                  if (isAnswered) {
                    if (isCorrect) {
                      style = 'bg-emerald-600/10 border-emerald-500 text-emerald-400';
                      iconNode = <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />;
                    } else if (isSelected) {
                      style = 'bg-rose-600/10 border-rose-500 text-rose-400';
                      iconNode = <XCircle className="w-5 h-5 text-rose-400 shrink-0" />;
                    } else {
                      style = 'bg-slate-950/40 border-slate-900 text-slate-500 pointer-events-none';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(option)}
                      className={`w-full p-4 rounded-xl border font-serif text-lg text-right font-medium transition flex items-center justify-between gap-4 ${style}`}
                    >
                      <div className="flex items-center gap-2">
                        {iconNode}
                        {!isAnswered && (
                          <span className="text-[11px] font-sans font-semibold text-slate-500 border border-slate-800 w-5 h-5 rounded-full flex items-center justify-center">
                            {String.fromCharCode(65 + idx)}
                          </span>
                        )}
                      </div>
                      <span className="rtl leading-normal">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanatory feedback */}
              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-slate-950/85 rounded-xl border border-slate-800/80 p-5 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                          Grammatical Rule Explanation
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {currentQuestion.explanation}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={handleNext}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow"
                      >
                        {currentIdx + 1 === questions.length ? 'Finish Exam' : 'Next Question'}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* Score Summary Screen */
          <motion.div
            key="score-summary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6 relative overflow-hidden"
          >
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="mx-auto w-16 h-16 bg-amber-500/10 rounded-full border border-amber-500/20 flex items-center justify-center">
              <Award className="w-8 h-8 text-amber-400" />
            </div>

            <div className="space-y-1">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">
                Exam Finished - {selectedDifficulty.toUpperCase()} Level
              </p>
              <h3 className="text-2xl font-bold text-white">Academic Performance</h3>
            </div>

            {/* Score circle */}
            <div className="bg-slate-950 rounded-2xl p-6 border border-slate-850 inline-block px-12">
              <p className="text-5xl font-black text-amber-400 font-mono">
                {score} / 10
              </p>
              <p className="text-xs text-slate-400 font-semibold mt-1">
                Correct Answers ({percentage}%)
              </p>
            </div>

            {/* Scholar Rank Title */}
            <div className={`p-4 rounded-xl border inline-flex items-center gap-2 px-6 ${rank.color}`}>
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Rank: {rank.title}
              </span>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-850">
              <button
                onClick={() => handleStartExam(selectedDifficulty)}
                className="bg-slate-850 hover:bg-slate-800 border border-slate-800 text-slate-200 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <RotateCw className="w-4 h-4" /> Retry This Level
              </button>
              <button
                onClick={handleReset}
                className="bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition"
              >
                Change Difficulty Level
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
