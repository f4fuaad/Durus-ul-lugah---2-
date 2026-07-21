import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Volume2, Info, BookOpen, ChevronRight, FileText } from 'lucide-react';
import { Lesson, DialogueLine } from '../types';
import { speakArabic } from '../utils/speech';

interface LessonNavigatorProps {
  lesson: Lesson;
  onStartQuiz: () => void;
  onGoToFlashcards: () => void;
  onGoToConjugations: () => void;
}

export default function LessonNavigator({
  lesson,
  onStartQuiz,
  onGoToFlashcards,
  onGoToConjugations,
}: LessonNavigatorProps) {
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'text' | 'grammar'>('text');
  const [speakingLine, setSpeakingLine] = useState<number | null>(null);

  const handleSpeak = async (text: string, index: number) => {
    setSpeakingLine(index);
    await speakArabic(text);
    setSpeakingLine(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Lesson Detail Overview & Navigation */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900 border border-emerald-800/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl" />
          
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-emerald-500/10 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-500/20">
              Lesson {lesson.id}
            </span>
            <span className="bg-amber-500/10 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-amber-500/20">
              {lesson.difficulty}
            </span>
          </div>

          <h2 className="text-3xl font-bold font-sans text-white mb-1">
            {lesson.titleEnglish}
          </h2>
          <p className="text-2xl font-bold text-emerald-400 mb-4 font-serif text-right rtl">
            {lesson.titleArabic}
          </p>

          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            {lesson.summary}
          </p>

          <div className="space-y-3">
            <button
              onClick={onStartQuiz}
              id={`start-quiz-${lesson.id}`}
              className="w-full flex items-center justify-between bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 px-4 rounded-xl transition duration-150 shadow-lg shadow-emerald-950/20"
            >
              <span className="flex items-center gap-2 text-sm">
                <BookOpen className="w-4 h-4" />
                Practice Lesson Quiz
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onGoToFlashcards}
                id={`lesson-flashcards-${lesson.id}`}
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700/50 text-slate-300 text-xs font-medium transition"
              >
                <FileText className="w-5 h-5 text-emerald-400 mb-1" />
                Flashcards ({lesson.vocabulary.length})
              </button>

              <button
                onClick={onGoToConjugations}
                id={`lesson-conjugations-${lesson.id}`}
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700/50 text-slate-300 text-xs font-medium transition"
              >
                <Volume2 className="w-5 h-5 text-amber-400 mb-1" />
                Conjugations
              </button>
            </div>
          </div>
        </div>

        {/* Tip Box */}
        <div className="bg-slate-850/50 border border-slate-800 rounded-xl p-4 text-xs text-slate-400 leading-relaxed">
          <p className="font-semibold text-emerald-400 mb-1 flex items-center gap-1">
            <Info className="w-3.5 h-3.5" /> Study Tip:
          </p>
          Read the Arabic dialogue out loud. Click any sentence to hear the correct native pronunciation and view grammatical highlights.
        </div>
      </div>

      {/* Right Column: Dialogue and Grammar tabs */}
      <div className="lg:col-span-8 space-y-6">
        {/* Tab Selection */}
        <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800/80 shadow-md">
          <button
            onClick={() => setActiveTab('text')}
            id="tab-text"
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2 ${
              activeTab === 'text'
                ? 'bg-slate-800 text-emerald-400 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Dialogue Text
          </button>
          <button
            onClick={() => setActiveTab('grammar')}
            id="tab-grammar"
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2 ${
              activeTab === 'grammar'
                ? 'bg-slate-800 text-emerald-400 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Info className="w-4 h-4" />
            Grammar Guide
          </button>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'text' ? (
            <motion.div
              key="dialogue"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-4"
            >
              {lesson.dialogue.map((line, index) => (
                <div
                  key={index}
                  onClick={() => setActiveLine(activeLine === index ? null : index)}
                  className={`group relative border rounded-2xl p-5 cursor-pointer transition ${
                    activeLine === index
                      ? 'bg-emerald-950/20 border-emerald-500/50 shadow-md shadow-emerald-950/30'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-850/60'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    {/* Speaker badge */}
                    <div className="flex items-center gap-2 self-start">
                      <span className="text-xs px-2.5 py-1 rounded-md font-semibold bg-slate-800 text-emerald-400 border border-slate-700/50">
                        {line.speaker}
                      </span>
                    </div>

                    {/* Speech / Translation */}
                    <div className="flex-1 space-y-3">
                      {/* Arabic text with beautiful typography */}
                      <p className="text-2xl md:text-3xl text-right text-slate-100 font-serif leading-loose tracking-wide select-all rtl">
                        {line.arabic}
                      </p>
                      {/* English translation */}
                      <p className="text-sm text-slate-400 italic">
                        {line.english}
                      </p>
                    </div>

                    {/* Audio trigger button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSpeak(line.arabic, index);
                      }}
                      className={`p-2.5 rounded-xl border transition ${
                        speakingLine === index
                          ? 'bg-emerald-600 text-white border-emerald-500'
                          : 'bg-slate-800 border-slate-700/50 text-slate-400 group-hover:text-emerald-400 group-hover:border-slate-600/50'
                      }`}
                      title="Listen to pronunciation"
                    >
                      <Volume2 className={`w-4 h-4 ${speakingLine === index ? 'animate-bounce' : ''}`} />
                    </button>
                  </div>

                  {/* Footnotes / Grammar notes expansion */}
                  <AnimatePresence>
                    {activeLine === index && line.explanation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.15 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-emerald-900/30 text-xs text-slate-300 leading-relaxed bg-emerald-950/10 p-4 rounded-xl flex items-start gap-2">
                          <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono font-bold uppercase shrink-0">
                            Grammar Focus
                          </span>
                          <p>{line.explanation}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="grammar"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              {lesson.grammarRules.map((rule, ruleIdx) => (
                <div
                  key={ruleIdx}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow"
                >
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                    <span className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                    {rule.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {rule.explanation}
                  </p>

                  {/* Render Table Data if present */}
                  {rule.tableData && (
                    <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-900 text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800">
                          <tr>
                            {rule.tableData.headers.map((h, i) => (
                              <th key={i} className="py-3 px-4 font-sans text-center">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {rule.tableData.rows.map((row, rowIdx) => (
                            <tr key={rowIdx} className="hover:bg-slate-900/50 transition">
                              {row.map((cell, colIdx) => (
                                <td
                                  key={colIdx}
                                  className={`py-3 px-4 text-center ${
                                    colIdx === 2
                                      ? 'font-serif text-lg font-medium text-emerald-400'
                                      : 'text-slate-300'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Render Examples */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                      Examples:
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {rule.examples.map((ex, exIdx) => (
                        <div
                          key={exIdx}
                          className="bg-slate-950 border border-slate-850/50 rounded-xl p-4 flex flex-col justify-between space-y-2 hover:border-slate-800 transition"
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-slate-900 pb-2">
                            <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded uppercase font-semibold">
                              Example {exIdx + 1}
                            </span>
                            <button
                              onClick={() => speakArabic(ex.arabic)}
                              className="text-slate-400 hover:text-emerald-400 p-1"
                              title="Listen"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          <p className="text-xl text-right font-serif text-slate-100 leading-normal py-1 rtl">
                            {ex.arabic}
                          </p>
                          <p className="text-xs text-slate-400 italic">
                            {ex.english}
                          </p>
                          {ex.analysis && (
                            <p className="text-[11px] text-emerald-400 bg-emerald-950/20 border border-emerald-950/40 p-2 rounded-lg mt-2 leading-relaxed">
                              {ex.analysis}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
