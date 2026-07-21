import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Volume2,
  CheckCircle,
  HelpCircle,
  Award,
  Layers,
  Sparkles,
} from 'lucide-react';
import { VocabularyWord } from '../types';
import { speakArabic } from '../utils/speech';

interface FlashcardDeckProps {
  vocabulary: VocabularyWord[];
  masteredWordIds: string[];
  onToggleMastered: (id: string) => void;
  selectedLessonId: number | 'all';
}

export default function FlashcardDeck({
  vocabulary,
  masteredWordIds,
  onToggleMastered,
  selectedLessonId,
}: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filterPart, setFilterPart] = useState<string>('all');

  // Filter vocabulary based on selection
  const filteredVocab = vocabulary.filter((word) => {
    const lessonMatch = selectedLessonId === 'all' || word.lessonId === selectedLessonId;
    const partMatch = filterPart === 'all' || word.partOfSpeech === filterPart;
    return lessonMatch && partMatch;
  });

  const currentWord: VocabularyWord | undefined = filteredVocab[currentIndex];

  // Reset index when filters change
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [selectedLessonId, filterPart]);

  // Handle arrow key and spacebar navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (filteredVocab.length === 0) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, filteredVocab.length]);

  const handleNext = () => {
    if (filteredVocab.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredVocab.length);
    }, 150);
  };

  const handlePrev = () => {
    if (filteredVocab.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length);
    }, 150);
  };

  const handleSpeak = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (currentWord) {
      speakArabic(currentWord.arabic);
    }
  };

  const masteryPercentage = filteredVocab.length
    ? Math.round(
        (filteredVocab.filter((w) => masteredWordIds.includes(w.id)).length /
          filteredVocab.length) *
          100
      )
    : 0;

  return (
    <div className="space-y-6">
      {/* Filters & Progress Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left Side: Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> Type:
          </span>
          {['all', 'noun', 'verb', 'adjective', 'particle', 'number'].map((pos) => (
            <button
              key={pos}
              onClick={() => setFilterPart(pos)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition shrink-0 ${
                filterPart === pos
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {pos === 'all' ? 'All Words' : pos + 's'}
            </button>
          ))}
        </div>

        {/* Right Side: Progress Meter */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
              Lesson Mastery
            </p>
            <p className="text-xs font-bold text-emerald-400">{masteryPercentage}% Complete</p>
          </div>
          <div className="w-32 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700/50">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${masteryPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {filteredVocab.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-4">
          <HelpCircle className="w-12 h-12 text-slate-600" />
          <h3 className="text-lg font-bold text-white">No Vocabulary Words Found</h3>
          <p className="text-sm max-w-md">
            No words match the selected category filters for this lesson. Try changing the type filters.
          </p>
        </div>
      ) : (
        <div className="max-w-xl mx-auto space-y-6">
          {/* 3D Flippable Card Frame */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full aspect-[1.5/1] cursor-pointer group"
            style={{ perspective: '1200px' }}
          >
            <div
              className={`relative w-full h-full duration-500 transition-transform`}
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* Card FRONT (Arabic Side) */}
              <div
                className="absolute inset-0 bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl overflow-hidden backface-hidden"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Decorative mesh */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

                {/* Card Top Header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="font-semibold text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      {currentWord.partOfSpeech}
                    </span>
                    <span>•</span>
                    <span>Lesson {currentWord.lessonId}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {masteredWordIds.includes(currentWord.id) && (
                      <span className="flex items-center gap-1 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        <CheckCircle className="w-3 h-3" /> Mastered
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-slate-500">
                      {currentIndex + 1} / {filteredVocab.length}
                    </span>
                  </div>
                </div>

                {/* Central Arabic Word */}
                <div className="flex flex-col items-center justify-center flex-1 space-y-4 py-6">
                  <span className="text-5xl md:text-6xl font-serif text-white leading-normal select-all font-bold tracking-wide rtl">
                    {currentWord.arabic}
                  </span>
                  <span className="text-sm text-slate-400 italic">
                    /{currentWord.transliteration}/
                  </span>
                </div>

                {/* Card Footer Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-850">
                  <button
                    onClick={handleSpeak}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition bg-slate-800/50 hover:bg-slate-800 border border-slate-750 px-3 py-1.5 rounded-xl"
                    title="Pronounce word"
                  >
                    <Volume2 className="w-4 h-4" /> Speak
                  </button>

                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Click card to flip
                  </span>
                </div>
              </div>

              {/* Card BACK (English Meaning Side) */}
              <div
                className="absolute inset-0 bg-slate-900 border border-emerald-500/20 rounded-3xl p-8 flex flex-col justify-between shadow-2xl overflow-hidden backface-hidden"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

                {/* Back Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                    Translation & Plurals
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    Back Side
                  </span>
                </div>

                {/* Translation Details */}
                <div className="flex-1 flex flex-col justify-center space-y-5 text-center">
                  <div className="space-y-1">
                    <p className="text-xs uppercase text-slate-500 font-semibold tracking-wide">English Meaning</p>
                    <p className="text-2xl font-bold text-white capitalize">{currentWord.english}</p>
                  </div>

                  {currentWord.plural && (
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 max-w-sm mx-auto w-full">
                      <p className="text-[10px] text-slate-400 uppercase font-semibold">Plural Form (الجمع)</p>
                      <p className="text-xl font-serif text-amber-400 leading-normal font-bold rtl">{currentWord.plural}</p>
                    </div>
                  )}

                  {currentWord.exampleSentence && (
                    <div className="space-y-1">
                      <p className="text-[10px] text-slate-400 uppercase font-semibold">Contextual Example</p>
                      <p className="text-lg font-serif text-slate-200 rtl leading-relaxed">{currentWord.exampleSentence}</p>
                      <p className="text-xs text-slate-400 italic">"{currentWord.exampleEnglish}"</p>
                    </div>
                  )}
                </div>

                {/* Back Footer Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-850">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleMastered(currentWord.id);
                    }}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl transition border ${
                      masteredWordIds.includes(currentWord.id)
                        ? 'bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-500'
                        : 'bg-slate-800 hover:bg-slate-700/80 border-slate-700/50 text-slate-300'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {masteredWordIds.includes(currentWord.id) ? 'Mastered' : 'Mark Mastered'}
                  </button>

                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Click to flip
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrev}
              id="prev-flashcard"
              className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-300 px-4 py-2.5 rounded-xl transition"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            {/* Quick helper tip */}
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-500 bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-800/50">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Use <kbd className="bg-slate-800 px-1 py-0.5 rounded text-[10px] text-slate-300 font-mono">←</kbd> <kbd className="bg-slate-800 px-1 py-0.5 rounded text-[10px] text-slate-300 font-mono">→</kbd> and <kbd className="bg-slate-800 px-1 py-0.5 rounded text-[10px] text-slate-300 font-mono">Space</kbd> keys
            </span>

            <button
              onClick={handleNext}
              id="next-flashcard"
              className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-300 px-4 py-2.5 rounded-xl transition"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
