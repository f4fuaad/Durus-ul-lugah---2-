import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Zap,
  Volume2,
  Check,
  X,
  RotateCw,
  HelpCircle,
  HelpCircle as InfoIcon,
  ChevronRight,
  Sliders,
} from 'lucide-react';
import { ConjugationSubject, ConjugationForm } from '../types';
import { speakArabic } from '../utils/speech';

interface ConjugationWorkshopProps {
  subjects: ConjugationSubject[];
  selectedLessonId: number | 'all';
}

export default function ConjugationWorkshop({
  subjects,
  selectedLessonId,
}: ConjugationWorkshopProps) {
  // Filter available subjects based on selected lesson
  const filteredSubjects = subjects.filter(
    (subj) => selectedLessonId === 'all' || subj.lessons.includes(selectedLessonId)
  );

  const [activeSubjectIndex, setActiveSubjectIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'reference' | 'practice'>('reference');

  // Selected subject
  const currentSubject: ConjugationSubject | undefined = filteredSubjects[activeSubjectIndex];

  // Practice state
  const [practicePronoun, setPracticePronoun] = useState<ConjugationForm | null>(null);
  const [practiceOptions, setPracticeOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [streak, setStreak] = useState(0);

  // Reset states when subject changes
  useEffect(() => {
    setActiveSubjectIndex(0);
    resetPracticeGame();
  }, [selectedLessonId]);

  useEffect(() => {
    resetPracticeGame();
  }, [activeSubjectIndex, currentSubject]);

  const resetPracticeGame = () => {
    if (!currentSubject || currentSubject.conjugations.length === 0) {
      setPracticePronoun(null);
      setPracticeOptions([]);
      setSelectedOption(null);
      setIsAnswered(false);
      return;
    }

    // Pick a random conjugation form
    const randomIndex = Math.floor(Math.random() * currentSubject.conjugations.length);
    const targetForm = currentSubject.conjugations[randomIndex];
    setPracticePronoun(targetForm);
    setSelectedOption(null);
    setIsAnswered(false);

    // Build distractors from other conjugations
    const otherAnswers = currentSubject.conjugations
      .filter((c) => c.arabic !== targetForm.arabic)
      .map((c) => c.arabic);

    // Shuffle and pick 3 other answers as distractors
    const shuffledOthers = [...otherAnswers].sort(() => 0.5 - Math.random());
    const distractors = shuffledOthers.slice(0, 3);

    // Combine with correct and shuffle all
    const allOptions = [...distractors, targetForm.arabic].sort(() => 0.5 - Math.random());
    setPracticeOptions(allOptions);
  };

  const handleSelectOption = (option: string) => {
    if (isAnswered || !practicePronoun) return;
    setSelectedOption(option);
    setIsAnswered(true);
    
    const correct = option === practicePronoun.arabic;
    setIsCorrect(correct);
    if (correct) {
      setStreak((prev) => prev + 1);
      speakArabic(practicePronoun.arabic);
    } else {
      setStreak(0);
    }
  };

  const handleSpeak = (text: string) => {
    speakArabic(text);
  };

  if (filteredSubjects.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-4">
        <HelpCircle className="w-12 h-12 text-slate-600" />
        <h3 className="text-lg font-bold text-white">No Conjugation Drills Available</h3>
        <p className="text-sm max-w-md">
          There are no explicit conjugations detailed in the curriculum for the selected lesson. Please switch to another lesson or select "All Lessons".
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
      {/* Subject Picker Left Column */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2">
            <Sliders className="w-3.5 h-3.5 text-emerald-400" /> Choose Conjugation Subject
          </p>
          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
            {filteredSubjects.map((subj, idx) => (
              <button
                key={subj.id}
                onClick={() => setActiveSubjectIndex(idx)}
                id={`conjugation-subject-${subj.id}`}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                  activeSubjectIndex === idx
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-white shadow-md'
                    : 'bg-slate-950 border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                    {subj.type}
                  </p>
                  <p className="font-bold text-sm text-white">{subj.name}</p>
                </div>
                <span className="text-xl font-serif font-bold text-slate-300">
                  {subj.baseForm}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Streak counter when in practice mode */}
        {activeTab === 'practice' && (
          <div className="bg-gradient-to-br from-amber-600/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-5 flex items-center justify-between shadow">
            <div>
              <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">Practice Streak</p>
              <p className="text-2xl font-black text-white">{streak} Correct</p>
            </div>
            <div className="p-3 bg-amber-500/10 rounded-full border border-amber-500/20">
              <Zap className="w-6 h-6 text-amber-400 animate-pulse" />
            </div>
          </div>
        )}
      </div>

      {/* Conjugation Area Right Column */}
      <div className="lg:col-span-8 space-y-6">
        {/* Tabs switcher */}
        <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800 shadow">
          <button
            onClick={() => setActiveTab('reference')}
            id="tab-conjugation-reference"
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2 ${
              activeTab === 'reference'
                ? 'bg-slate-800 text-emerald-400 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Conjugation Paradigm
          </button>
          <button
            onClick={() => setActiveTab('practice')}
            id="tab-conjugation-practice"
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2 ${
              activeTab === 'practice'
                ? 'bg-slate-800 text-emerald-400 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            Interactive Trainer
          </button>
        </div>

        {/* Content Render */}
        <AnimatePresence mode="wait">
          {activeTab === 'reference' ? (
            <motion.div
              key="reference-table"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="bg-slate-950 p-4 border-b border-slate-800/80 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-sm">
                    Reference Map: {currentSubject?.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Click any row to hear pronunciation
                  </p>
                </div>
                <span className="text-lg font-serif text-emerald-400 font-bold px-3 py-1 rounded bg-slate-900 border border-slate-800">
                  {currentSubject?.baseForm}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-5 text-center">Pronoun</th>
                      <th className="py-3 px-5 text-right font-serif">Conjugated Form</th>
                      <th className="py-3 px-5 text-left">English Meaning</th>
                      <th className="py-3 px-5 text-center">Listen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {currentSubject?.conjugations.map((item, index) => (
                      <tr
                        key={index}
                        onClick={() => handleSpeak(item.arabic)}
                        className="hover:bg-slate-850/50 cursor-pointer transition group"
                      >
                        {/* Pronoun */}
                        <td className="py-3.5 px-5 text-center">
                          <span className="bg-slate-950 border border-slate-850 text-xs px-2.5 py-1.5 rounded-lg text-slate-300 font-semibold group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition">
                            {item.pronoun}
                          </span>
                        </td>
                        {/* Arabic form */}
                        <td className="py-3.5 px-5 text-right">
                          <span className="text-2xl font-serif text-white font-bold leading-normal rtl">
                            {item.arabic}
                          </span>
                        </td>
                        {/* Translation */}
                        <td className="py-3.5 px-5 text-left">
                          <p className="text-sm font-semibold text-slate-200">
                            {item.english}
                          </p>
                          {item.explanation && (
                            <p className="text-[11px] text-slate-400 italic">
                              {item.explanation}
                            </p>
                          )}
                        </td>
                        {/* Audio trigger icon */}
                        <td className="py-3.5 px-5 text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSpeak(item.arabic);
                            }}
                            className="p-1.5 rounded-lg bg-slate-950 border border-slate-850 text-slate-500 hover:text-emerald-400 hover:border-slate-700 transition"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="practice-trainer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6"
            >
              <div className="text-center space-y-2 border-b border-slate-800/80 pb-4">
                <span className="bg-amber-500/10 text-amber-400 text-xs font-semibold px-2.5 py-1 rounded border border-amber-500/20 uppercase tracking-wider">
                  Active Conjugation Arena
                </span>
                <h3 className="text-xl font-bold text-white">
                  Conjugate: <span className="text-emerald-400 font-serif font-black">{currentSubject?.baseForm}</span>
                </h3>
              </div>

              {practicePronoun && (
                <div className="space-y-6">
                  {/* Prompt Card */}
                  <div className="bg-slate-950 rounded-2xl p-6 border border-slate-850/60 shadow-inner text-center space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl" />
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                      For Subject Pronoun
                    </p>
                    <p className="text-3xl font-bold text-white font-sans">
                      {practicePronoun.pronoun}
                    </p>
                    <p className="text-sm text-slate-400 italic">
                      "{practicePronoun.english}"
                    </p>
                  </div>

                  {/* Multiple Choice Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {practiceOptions.map((option, idx) => {
                      const isOptionSelected = selectedOption === option;
                      const isCorrectOption = option === practicePronoun.arabic;

                      let btnStyle =
                        'bg-slate-950 border-slate-850 text-white hover:border-slate-700 hover:bg-slate-850';
                      let iconNode = null;

                      if (isAnswered) {
                        if (isCorrectOption) {
                          btnStyle = 'bg-emerald-600/10 border-emerald-500 text-emerald-400';
                          iconNode = <Check className="w-5 h-5 text-emerald-400 shrink-0" />;
                        } else if (isOptionSelected) {
                          btnStyle = 'bg-rose-600/10 border-rose-500 text-rose-400';
                          iconNode = <X className="w-5 h-5 text-rose-400 shrink-0" />;
                        } else {
                          btnStyle = 'bg-slate-950/40 border-slate-900 text-slate-500 pointer-events-none';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(option)}
                          className={`p-5 rounded-2xl border text-right font-serif text-2xl font-bold transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          {iconNode || <span className="w-5 h-5 shrink-0" />}
                          <span className="rtl">{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanatory Footer Panel */}
                  <AnimatePresence>
                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-xl border ${
                          isCorrect
                            ? 'bg-emerald-950/20 border-emerald-900/30 text-emerald-400'
                            : 'bg-rose-950/20 border-rose-900/30 text-rose-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">
                            {isCorrect ? (
                              <Check className="w-5 h-5 text-emerald-400" />
                            ) : (
                              <X className="w-5 h-5 text-rose-400" />
                            )}
                          </div>
                          <div className="space-y-1">
                            <p className="font-bold text-sm">
                              {isCorrect ? 'Correct Answer!' : 'Incorrect Attempt'}
                            </p>
                            <p className="text-xs leading-relaxed text-slate-300">
                              For <span className="font-bold">{practicePronoun.pronoun}</span>, the correct form of <span className="font-bold">{currentSubject?.baseForm}</span> is <span className="text-emerald-400 font-serif font-bold text-base">{practicePronoun.arabic}</span>. {practicePronoun.explanation}
                            </p>
                          </div>
                        </div>

                        {/* Next Prompt Trigger */}
                        <div className="mt-4 flex justify-end">
                          <button
                            onClick={resetPracticeGame}
                            className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                          >
                            <RotateCw className="w-3.5 h-3.5" /> Next Conjugation
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
