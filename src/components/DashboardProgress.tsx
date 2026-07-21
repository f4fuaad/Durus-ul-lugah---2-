import React from 'react';
import {
  Award,
  BookOpen,
  TrendingUp,
  CheckCircle,
  Clock,
  Sparkles,
  Zap,
  BookmarkCheck,
  Trophy,
} from 'lucide-react';
import { Lesson } from '../types';

interface DashboardProgressProps {
  lessons: Lesson[];
  masteredWordIds: string[];
  quizScores: Record<number, number>; // lessonId -> best score
  vocabCount: number;
  examHighScores?: Record<string, number>;
}

export default function DashboardProgress({
  lessons,
  masteredWordIds,
  quizScores,
  vocabCount,
  examHighScores = {},
}: DashboardProgressProps) {
  const totalMasteredVocab = masteredWordIds.length;
  const totalLessons = lessons.length;
  
  // Calculate quizzes completed
  const completedQuizCount = Object.keys(quizScores).length;

  // Generate accomplishments list based on milestones
  const accomplishments = [
    {
      id: 'welcome',
      title: 'First Steps (بِدَايَة)',
      description: 'Logged into the study companion.',
      unlocked: true,
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
    },
    {
      id: 'vocab_5',
      title: 'Vocab Novice (مُفْرَدَات)',
      description: 'Mastered 5 vocabulary words.',
      unlocked: totalMasteredVocab >= 5,
      icon: <BookmarkCheck className="w-5 h-5 text-emerald-400" />,
    },
    {
      id: 'vocab_all',
      title: 'Pristine Lexicon (قَامُوس)',
      description: 'Mastered 15 vocabulary words.',
      unlocked: totalMasteredVocab >= 15,
      icon: <CheckCircle className="w-5 h-5 text-blue-400" />,
    },
    {
      id: 'quiz_1',
      title: 'Tested Mind (اِخْتِبَار)',
      description: 'Completed your first grammar quiz.',
      unlocked: completedQuizCount >= 1,
      icon: <Award className="w-5 h-5 text-purple-400" />,
    },
    {
      id: 'inna_scholar',
      title: 'Inna Expert (إِنَّ)',
      description: 'Scored 100% on Lesson 1 Quiz (Inna and its Sisters).',
      unlocked: quizScores[1] === 4, // Max score is 4
      icon: <Zap className="w-5 h-5 text-amber-500" />,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Vocab mastered */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Words Mastered
            </p>
            <p className="text-3xl font-black text-white">
              {totalMasteredVocab} <span className="text-xs text-slate-500">/ {vocabCount}</span>
            </p>
            <p className="text-xs text-emerald-400 font-medium">
              {Math.round((totalMasteredVocab / vocabCount) * 100)}% Memorized
            </p>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-full border border-emerald-500/20">
            <BookmarkCheck className="w-6 h-6 text-emerald-400" />
          </div>
        </div>

        {/* Quizzes completed */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Quizzes Passed
            </p>
            <p className="text-3xl font-black text-white">
              {completedQuizCount} <span className="text-xs text-slate-500">/ {totalLessons}</span>
            </p>
            <p className="text-xs text-purple-400 font-medium">
              Knowledge check complete
            </p>
          </div>
          <div className="p-3 bg-purple-500/10 rounded-full border border-purple-500/20">
            <Award className="w-6 h-6 text-purple-400" />
          </div>
        </div>

        {/* Active Study Chapters */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Active Chapters
            </p>
            <p className="text-3xl font-black text-white">
              {totalLessons} <span className="text-xs text-slate-500">lessons</span>
            </p>
            <p className="text-xs text-blue-400 font-medium">
              Covering Madinah Book 2
            </p>
          </div>
          <div className="p-3 bg-blue-500/10 rounded-full border border-blue-500/20">
            <BookOpen className="w-6 h-6 text-blue-400" />
          </div>
        </div>

        {/* Level Rank */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Scholarly Rank
            </p>
            <p className="text-lg font-black text-white">
              {totalMasteredVocab >= 10 ? 'Advanced Reader' : 'Beginner Disciple'}
            </p>
            <p className="text-xs text-amber-400 font-medium flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Keep up the pace!
            </p>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-full border border-amber-500/20">
            <Zap className="w-6 h-6 text-amber-400" />
          </div>
        </div>
      </div>

      {/* Exam High Scores section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" /> Exam - Level 1-3 Academic Records
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Tracks your highest scores on the comprehensive Multi-Level Level 1-3 Exams.
            </p>
          </div>
          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-xl">
            Lessons 1-3 Comprehensive
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {['easy', 'moderate', 'hard'].map((level) => {
            const score = examHighScores[level] ?? 0;
            const percentage = score * 10;
            let levelColor = 'text-emerald-400 border-emerald-500/20';
            let label = 'Easy (مُبْتَدِئ)';
            if (level === 'moderate') {
              levelColor = 'text-blue-400 border-blue-500/20';
              label = 'Moderate (مُتَوَسِّط)';
            } else if (level === 'hard') {
              levelColor = 'text-amber-400 border-amber-500/20';
              label = 'Hard (مُتَقَدِّم)';
            }

            return (
              <div key={level} className="bg-slate-950 border border-slate-850 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-sm">
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${levelColor}`}>
                    {label}
                  </span>
                  <p className="text-sm font-bold text-slate-200 mt-1 capitalize">{level} Level Exam</p>
                </div>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-black text-white font-mono">{score}</p>
                  <p className="text-xs text-slate-500 font-mono">/ 10</p>
                  <p className="text-xs text-slate-400 ml-auto">{percentage}%</p>
                </div>
                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      level === 'easy' ? 'bg-emerald-500' : level === 'moderate' ? 'bg-blue-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accomplishments & Academic Titles */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-400" /> Academic Achievements & Titles
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Unlock titles as you complete vocab flashcards, grammar rules, and pass lesson quizzes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {accomplishments.map((acc) => (
            <div
              key={acc.id}
              className={`p-4 rounded-2xl border flex items-start gap-4 transition-all duration-300 ${
                acc.unlocked
                  ? 'bg-slate-950 border-slate-850 shadow'
                  : 'bg-slate-950/40 border-slate-950/20 opacity-50'
              }`}
            >
              <div
                className={`p-2.5 rounded-xl border shrink-0 ${
                  acc.unlocked
                    ? 'bg-slate-900 border-slate-800'
                    : 'bg-slate-950 border-slate-900 text-slate-600'
                }`}
              >
                {acc.unlocked ? acc.icon : <Clock className="w-5 h-5 text-slate-600" />}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-white">{acc.title}</h4>
                  {acc.unlocked ? (
                    <span className="bg-emerald-500/10 text-emerald-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-emerald-500/20">
                      Unlocked
                    </span>
                  ) : (
                    <span className="bg-slate-800 text-slate-500 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-slate-700/50">
                      Locked
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {acc.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
