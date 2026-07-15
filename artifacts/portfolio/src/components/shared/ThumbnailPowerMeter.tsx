import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { openWhatsApp } from '@/lib/whatsapp';
import { openInstagram } from '@/lib/instagram';

const METRICS = [
  { label: 'Click Appeal', value: 98, color: '#f97316' },
  { label: 'Visual Quality', value: 100, color: '#eab308' },
  { label: 'Professional Finish', value: 99, color: '#f97316' },
];

function CircularMeter({ label, value, color, delay }: { label: string; value: number; color: string; delay: number }) {
  const [current, setCurrent] = useState(0);
  const r = 36;
  const circumference = 2 * Math.PI * r;

  useEffect(() => {
    const timeout = setTimeout(() => {
      let start = 0;
      const step = () => {
        start += 2;
        if (start <= value) {
          setCurrent(start);
          requestAnimationFrame(step);
        } else {
          setCurrent(value);
        }
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(timeout);
  }, [value, delay]);

  const strokeDash = ((current / 100) * circumference).toFixed(2);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delay / 1000, duration: 0.4 }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 90 90">
          <circle cx="45" cy="45" r={r} fill="none" stroke="#e5e7eb" strokeWidth="6" />
          <circle
            cx="45" cy="45" r={r}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${strokeDash} ${circumference}`}
            style={{ filter: `drop-shadow(0 0 6px ${color}80)`, transition: 'stroke-dasharray 0.05s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold" style={{ color }}>{current}%</span>
        </div>
      </div>
      <p className="text-xs font-medium text-muted-foreground text-center">{label}</p>
    </motion.div>
  );
}

function Confetti({ active }: { active: boolean }) {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: ['#f97316', '#eab308', '#ec4899', '#06b6d4', '#84cc16'][i % 5],
    delay: Math.random() * 0.5,
    duration: 1.2 + Math.random() * 0.8,
    size: 4 + Math.random() * 6,
  }));

  if (!active) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ y: '50%', x: `${p.x}%`, opacity: 1, scale: 1, rotate: 0 }}
          animate={{ y: '-10%', opacity: 0, scale: 0, rotate: 360 * (Math.random() > 0.5 ? 1 : -1) }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
          className="absolute rounded-sm"
          style={{ width: p.size, height: p.size, background: p.color }}
        />
      ))}
    </div>
  );
}

export function ThumbnailPowerMeter() {
  const [revealed, setRevealed] = useState(false);
  const [showMetrics, setShowMetrics] = useState(false);
  const [showCTA, setShowCTA] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    setTimeout(() => {
      setShowMetrics(true);
      setConfetti(true);
      setTimeout(() => setConfetti(false), 2500);
    }, 600);
    setTimeout(() => setShowCTA(true), 3200);
  };

  const handleReset = () => {
    setRevealed(false);
    setShowMetrics(false);
    setShowCTA(false);
    setConfetti(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        {/* Image Panel */}
        <div className="relative">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            {/* Before image */}
            <motion.img
              src="/portfolio/comp2_before.jpg"
              alt="Before"
              className="absolute inset-0 w-full h-full object-cover"
              animate={{ opacity: revealed ? 0 : 1 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
            />
            {/* After image */}
            <motion.img
              src="/portfolio/comp2_after.jpg"
              alt="After"
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: revealed ? 1 : 0 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
            />

            {/* Confetti */}
            <Confetti active={confetti} />

            {/* BEFORE / AFTER label */}
            <AnimatePresence mode="wait">
              {!revealed ? (
                <motion.div
                  key="before-label"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute top-4 left-4"
                >
                  <span className="text-white text-xs font-black tracking-widest px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(220,60,60,0.88)', backdropFilter: 'blur(4px)' }}>
                    BEFORE
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="after-label"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-4 left-4"
                >
                  <span className="text-white text-xs font-black tracking-widest px-3 py-1.5 rounded-full"
                    style={{ background: 'linear-gradient(135deg,#f97316,#eab308)', boxShadow: '0 0 12px #f9731660' }}>
                    AFTER ✨
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Glow overlay when revealed */}
            <AnimatePresence>
              {revealed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse at center, rgba(249,115,22,0.15) 0%, transparent 70%)' }}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Reveal button */}
          {!revealed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-center"
            >
              <motion.button
                onClick={handleReveal}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-bold text-lg interactive overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #f97316, #eab308)' }}
              >
                <motion.span
                  animate={{ rotate: [0, 20, -10, 20, 0] }}
                  transition={{ repeat: Infinity, repeatDelay: 2, duration: 0.6 }}
                >
                  <Sparkles className="w-5 h-5" />
                </motion.span>
                Reveal the Upgrade
                <ArrowRight className="w-5 h-5" />
                {/* shimmer */}
                <motion.div
                  className="absolute inset-0 opacity-30"
                  style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)', width: '200%' }}
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'linear', repeatDelay: 1 }}
                />
              </motion.button>
              <p className="text-sm text-muted-foreground mt-3">See the professional difference</p>
            </motion.div>
          )}

          {revealed && showCTA && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleReset}
              className="mt-4 w-full text-sm text-muted-foreground hover:text-primary transition-colors text-center underline underline-offset-4"
            >
              ↺ Try again
            </motion.button>
          )}
        </div>

        {/* Metrics Panel */}
        <div className="flex flex-col justify-start pt-4">
          <AnimatePresence>
            {!revealed && (
              <motion.div exit={{ opacity: 0 }} className="text-center md:text-left">
                <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">Performance Meter</p>
                <h3 className="text-2xl font-bold mb-3">What makes a thumbnail click-worthy?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every 4D MEDIA thumbnail is engineered for maximum performance. Click the button to see how professional design scores across our key metrics.
                </p>
                <div className="mt-8 space-y-3">
                  {METRICS.map(m => (
                    <div key={m.label} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-border" />
                      <span className="text-muted-foreground text-sm">{m.label}</span>
                      <div className="flex-1 h-1.5 bg-border rounded-full" />
                      <span className="text-xs text-muted-foreground">—</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {showMetrics && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">Performance Meter</p>
              <h3 className="text-2xl font-bold mb-6">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  🎯 Performance Score
                </motion.span>
              </h3>

              <div className="flex gap-6 justify-center md:justify-start mb-8 flex-wrap">
                {METRICS.map((m, i) => (
                  <CircularMeter key={m.label} {...m} delay={i * 400 + 200} />
                ))}
              </div>

              {showCTA && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <p className="text-lg font-semibold">
                    Imagine your next thumbnail looking this good.
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Every project gets this level of care, precision, and impact. Ready to go viral?
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Button
                      onClick={() => openWhatsApp()}
                      className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 interactive gap-2 shadow-lg shadow-primary/25"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Get Your Thumbnail
                    </Button>
                    <Button
                      onClick={() => openInstagram()}
                      variant="outline"
                      className="rounded-full px-6 interactive gap-2 hover:bg-primary/10 hover:border-primary"
                    >
                      <Instagram className="w-4 h-4" />
                      Instagram
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
