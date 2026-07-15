import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { openInstagram } from '@/lib/instagram';

const QUESTIONS = [
  {
    id: 1,
    question: "Which thumbnail would you click?",
    hint: "Think about what stops you mid-scroll.",
    optionA: { image: '/portfolio/comp2_before.jpg', label: 'Option A' },
    optionB: { image: '/portfolio/comp2_after.jpg', label: 'Option B' },
    correctOption: 'B' as const,
    explanation: 'Professional design wins every time. Bold text overlays, vibrant backgrounds, and clear hierarchy drive 5–10× more clicks. Viewers decide in under 0.3 seconds.',
    insight: 'Design Principle: Visual hierarchy + bold contrast = high CTR.',
  },
  {
    id: 2,
    question: "Which design stops the scroll?",
    hint: "Your audience sees hundreds of thumbnails a day.",
    optionA: { image: '/portfolio/comp3_before.jpg', label: 'Option A' },
    optionB: { image: '/portfolio/comp3_after.png', label: 'Option B' },
    correctOption: 'B' as const,
    explanation: "Storytelling backgrounds, emotional faces, and powerful typography create instant curiosity. Option B uses every pixel to communicate value before the click.",
    insight: 'Design Principle: Curiosity gap + strong visuals = more views.',
  },
  {
    id: 3,
    question: "Which gets 10× more views?",
    hint: "First impressions are everything on YouTube.",
    optionA: { image: '/portfolio/comp1_before.jpg', label: 'Option A' },
    optionB: { image: '/portfolio/comp1_after.jpg', label: 'Option B' },
    correctOption: 'B' as const,
    explanation: 'Designed thumbnails consistently outperform plain photos. Rich backgrounds, emotional energy, and strategic text placement tell a story before the video even starts.',
    insight: 'Design Principle: Emotion + context = click-worthy thumbnails.',
  },
];

type Selection = 'A' | 'B' | null;

export function DesignChallenge() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selection, setSelection] = useState<Selection>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const question = QUESTIONS[currentQ];

  const handleSelect = (option: 'A' | 'B') => {
    if (revealed) return;
    setSelection(option);
    setRevealed(true);
    if (option === question.correctOption) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(q => q + 1);
      setSelection(null);
      setRevealed(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setSelection(null);
    setRevealed(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
          className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Trophy className="w-10 h-10 text-primary" />
        </motion.div>
        <h3 className="text-3xl md:text-4xl font-bold mb-3">
          {score === 3 ? 'Perfect Eye for Design! 🎯' : score === 2 ? 'Great Eye for Design!' : 'You\'re Learning Fast!'}
        </h3>
        <p className="text-muted-foreground text-lg mb-2">You got {score}/3 correct.</p>
        <div className="flex justify-center gap-1.5 mb-8">
          {QUESTIONS.map((_, i) => (
            <div key={i} className="w-3 h-3 rounded-full bg-primary" />
          ))}
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 mb-8">
          <p className="text-xl font-semibold mb-2">Need thumbnails that actually get clicks?</p>
          <p className="text-muted-foreground mb-6">We design scroll-stopping thumbnails that convert — trusted by Telugu creators with millions of views.</p>
          <Button
            size="lg"
            onClick={() => openInstagram()}
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg interactive gap-3 shadow-lg shadow-primary/25"
          >
            <Instagram className="w-5 h-5" />
            Get Your Thumbnail
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        <button onClick={handleRestart} className="text-sm text-muted-foreground hover:text-primary transition-colors underline underline-offset-4">
          Play again →
        </button>
      </motion.div>
    );
  }

  const isCorrect = revealed && selection === question.correctOption;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-2">
          {QUESTIONS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i < currentQ ? 'bg-primary w-8' : i === currentQ ? 'bg-primary w-12' : 'bg-border w-8'
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-muted-foreground font-medium">
          {currentQ + 1} / {QUESTIONS.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center mb-8">
            <p className="text-sm text-primary font-medium uppercase tracking-widest mb-3">Design Challenge</p>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">{question.question}</h3>
            <p className="text-muted-foreground">{question.hint}</p>
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-4 md:gap-6 mb-6">
            {(['A', 'B'] as const).map(option => {
              const isSelected = selection === option;
              const isCorrectOption = option === question.correctOption;
              const img = option === 'A' ? question.optionA.image : question.optionB.image;

              let borderClass = 'border-2 border-border hover:border-primary/50';
              if (revealed) {
                if (isCorrectOption) borderClass = 'border-2 border-green-500 ring-2 ring-green-500/30';
                else if (isSelected && !isCorrectOption) borderClass = 'border-2 border-red-500 ring-2 ring-red-500/30';
                else borderClass = 'border-2 border-border opacity-60';
              } else if (isSelected) {
                borderClass = 'border-2 border-primary ring-2 ring-primary/30';
              }

              return (
                <motion.button
                  key={option}
                  whileHover={revealed ? {} : { scale: 1.02, y: -4 }}
                  whileTap={revealed ? {} : { scale: 0.98 }}
                  onClick={() => handleSelect(option)}
                  disabled={revealed}
                  className={`relative rounded-2xl overflow-hidden ${borderClass} transition-all duration-300 interactive`}
                >
                  <div className="aspect-video">
                    <img src={img} alt={`Option ${option}`} className="w-full h-full object-cover" />
                  </div>

                  {/* Option label */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-black/60 text-white text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">
                      Option {option}
                    </span>
                  </div>

                  {/* Result overlay */}
                  {revealed && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`absolute inset-0 flex items-center justify-center ${
                        isCorrectOption ? 'bg-green-500/20' : isSelected ? 'bg-red-500/20' : 'bg-black/10'
                      }`}
                    >
                      {isCorrectOption && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, delay: 0.1 }}>
                          <CheckCircle2 className="w-12 h-12 text-green-400 drop-shadow-lg" />
                        </motion.div>
                      )}
                      {isSelected && !isCorrectOption && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, delay: 0.1 }}>
                          <XCircle className="w-12 h-12 text-red-400 drop-shadow-lg" />
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className={`rounded-2xl p-6 mb-6 ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}
              >
                <p className={`font-semibold mb-2 ${isCorrect ? 'text-green-700' : 'text-orange-700'}`}>
                  {isCorrect ? '✓ Correct! Great eye!' : '✗ Not quite — Option B was the winner.'}
                </p>
                <p className="text-gray-700 text-sm leading-relaxed mb-3">{question.explanation}</p>
                <p className="text-xs font-medium text-gray-500 bg-white/60 rounded-lg px-3 py-2 inline-block">
                  💡 {question.insight}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Next button */}
          {revealed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <Button
                onClick={handleNext}
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 interactive gap-2"
              >
                {currentQ < QUESTIONS.length - 1 ? 'Next Question' : 'See Results'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
