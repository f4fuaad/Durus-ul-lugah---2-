import React, { useState } from 'react';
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
} from 'lucide-react';
import { QuizQuestion } from '../types';
import { speakArabic } from '../utils/speech';

interface QuizEngineProps {
  questions: QuizQuestion[];
  topicTitle: string;
  onQuizFinished: (score: number, total: number) => void;
}

export default function QuizEngine({
  questions,
  topicTitle,
  onQuizFinished,
}: QuizEngineProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = questions[currentIdx];

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const correct = option === currentQuestion.correctAnswer;
    if (correct) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestion.questionArabic) {
      speakArabic(currentQuestion.questionArabic);
    } else if (option.match(/[\u0600-\u06FF]/)) {
      // If the option has Arabic letters, vocalize it
      speakArabic(option);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      onQuizFinished(score, questions.length);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  const getPerformanceBadge = (percentage: number) => {
    if (percentage === 100) return { title: "Madinah Scholar (عَالِم)", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" };
    if (percentage >= 80) return { title: "Dahab Al-Arabic (ذَهَب)", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
    if (percentage >= 50) return { title: "Diligent Student (مُجْتَهِد)", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" };
    return { title: "Beginner Reader (مُبْتَدِئ)", color: "text-slate-400 bg-slate-500/10 border-slate-500/20" };
  };

  const percentage = Math.round((score / questions.length) * 100);
  const badge = getPerformanceBadge(percentage);

  if (questions.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-4">
        <HelpCircle className="w-12 h-12 text-slate-600" />
        <h3 className="text-lg font-bold text-white">No Quiz Questions Prepared</h3>
        <p className="text-sm max-w-md">
          There are no quiz questions currently prepared for this lesson block. Please choose another lesson to practice.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key="quiz-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden"
          >
            {/* Quiz Header Progress Bar */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800/80 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                  Active Lesson Quiz
                </p>
                <h3 className="font-bold text-white text-sm truncate max-w-[250px] sm:max-w-sm">
                  {topicTitle}
                </h3>
              </div>
              <span className="text-xs bg-slate-800 text-slate-300 font-mono px-2.5 py-1 rounded-lg border border-slate-700/50">
                Question {currentIdx + 1} / {questions.length}
              </span>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full bg-slate-800 h-1">
              <div
                className="bg-emerald-500 h-full transition-all duration-300"
                style={{ width: `${((currentIdx) / questions.length) * 100}%` }}
              />
            </div>

            {/* Quiz Body */}
            <div className="p-6 space-y-6">
              {/* Question Text */}
              <div className="space-y-3">
                <span className="bg-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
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
                    className="bg-slate-950/80 rounded-xl border border-slate-800/80 p-5 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                          Grammatical Explanation
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {currentQuestion.explanation}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={handleNext}
                        id="next-quiz-question"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow"
                      >
                        {currentIdx + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="score-summary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6 relative overflow-hidden"
          >
            {/* Confetti decoration particles using vector absolute shapes */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-full border border-emerald-500/20 flex items-center justify-center">
              <Award className="w-8 h-8 text-emerald-400" />
            </div>

            <div className="space-y-1">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Quiz Completed</p>
              <h3 className="text-2xl font-bold text-white">Excellent Work!</h3>
            </div>

            {/* Score Ring / Percentage */}
            <div className="bg-slate-950 rounded-2xl p-6 border border-slate-850 inline-block px-12">
              <p className="text-4xl font-black text-emerald-400 font-mono">
                {score} / {questions.length}
              </p>
              <p className="text-xs text-slate-400 font-semibold mt-1">
                Correct Answers ({percentage}%)
              </p>
            </div>

            {/* Scholarly Rank Title */}
            <div className={`p-4 rounded-xl border inline-flex items-center gap-2 px-6 ${badge.color}`}>
              <Award className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Rank: {badge.title}
              </span>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-850">
              <button
                onClick={handleReset}
                id="retry-quiz"
                className="w-full bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-750 text-slate-200 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition shadow"
              >
                <RotateCw className="w-4 h-4" /> Try Quiz Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
