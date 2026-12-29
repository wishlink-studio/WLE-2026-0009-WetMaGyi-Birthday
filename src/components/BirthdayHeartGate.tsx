'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { wetMaGyiConfig } from '@/config/wetmagyi.config';

interface BirthdayHeartGateProps {
  onUnlock: () => void;
}

export default function BirthdayHeartGate({ onUnlock }: BirthdayHeartGateProps) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const playBirthdayChime = () => {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      // Gentle Happy Birthday opening notes (C4 C4 D4 C4 F4 E4)
      const notes = [
        { f: 523.25, t: 0.0, d: 0.22 },
        { f: 523.25, t: 0.24, d: 0.18 },
        { f: 587.33, t: 0.46, d: 0.36 },
        { f: 523.25, t: 0.86, d: 0.36 },
        { f: 698.46, t: 1.26, d: 0.36 },
        { f: 659.25, t: 1.66, d: 0.65 },
      ];
      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = n.f;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + n.t);
        gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + n.t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + n.t + n.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + n.t);
        osc.stop(ctx.currentTime + n.t + n.d + 0.05);
      });
    } catch {
      // ignore audio context restrictions
    }
  };

  const finishUnlock = () => {
    if (done) return;
    setDone(true);
    setProgress(100);
    playBirthdayChime();
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#ff8fb1', '#fbbf24', '#fb7185', '#c084fc', '#6ee7b7'],
    });
    setTimeout(() => onUnlock(), 850);
  };

  useEffect(() => {
    if (!holding || done) return;
    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 5);
        if (next >= 100) {
          if (timerRef.current) clearInterval(timerRef.current);
          finishUnlock();
        }
        return next;
      });
    }, 45);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [holding, done]);

  const handleAutoOpen = () => {
    if (done || holding) return;
    setHolding(true);
  };

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, y: -20 }}
      transition={{ duration: 0.45 }}
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-[430px] flex-col items-center justify-center px-5 py-12"
    >
      <div className="w-full rounded-[34px] border-2 border-dashed border-pink-300 bg-white/95 p-6 text-center shadow-[0_24px_60px_rgba(244,63,142,0.16)] backdrop-blur-md">
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-[11px] font-extrabold tracking-wider text-amber-700">
          <Sparkles className="h-3.5 w-3.5" />
          SPECIAL BIRTHDAY GIFT 🎂
        </div>

        <div className="mx-auto mt-4 h-40 w-56 overflow-hidden rounded-3xl border-4 border-pink-100 bg-pink-50/40 shadow-md">
          <img
            src={wetMaGyiConfig.gatePhoto}
            alt="Happy Birthday Wet Ma Gyi"
            className="h-full w-full object-cover"
          />
        </div>

        <h1 className="mt-4 text-[24px] font-extrabold leading-snug text-[#4a1530]">
          Happy Birthday {wetMaGyiConfig.recipientName}! 🐷👑
        </h1>
        <p className="mt-1 text-xs font-extrabold text-rose-500">
          {wetMaGyiConfig.coupleTitle} • {wetMaGyiConfig.birthdayDateLabel}
        </p>
        <p className="mt-2 text-xs font-semibold leading-relaxed text-slate-600">
          မွေးနေ့လက်ဆောင်လေး ဖွင့်ကြည့်ဖို့ အသည်းပုံလေးကို နှိပ်/ဖိထားပေးပါနော် 💖✨
        </p>

        <div className="relative mx-auto mt-5 flex h-36 w-36 items-center justify-center">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 132 132">
            <circle cx="66" cy="66" r={radius} fill="none" stroke="#fce7f3" strokeWidth="8" />
            <circle
              cx="66"
              cy="66"
              r={radius}
              fill="none"
              stroke="url(#bdayRing)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 50ms linear' }}
            />
            <defs>
              <linearGradient id="bdayRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
            </defs>
          </svg>

          <motion.button
            type="button"
            aria-label="Open birthday gift"
            whileTap={{ scale: 0.92 }}
            onClick={handleAutoOpen}
            className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#fb7185] via-[#ec4899] to-[#e11d48] text-white shadow-[0_14px_30px_rgba(225,29,72,0.36)]"
          >
            <Heart className={`h-9 w-9 fill-white ${holding ? 'animate-ping' : ''}`} />
            <span className="mt-0.5 text-[11px] font-extrabold">
              {done ? '100% 🎂' : holding ? `${progress}%` : 'ဖွင့်မယ် 💖'}
            </span>
          </motion.button>
        </div>

        <p className="mt-3 text-xs font-extrabold text-rose-500">
          {done
            ? '🎉 ပွင့်သွားပြီ! ပျော်ရွှင်စရာ မွေးနေ့လေး ဖြစ်ပါစေ ဝက်မကြီး 💕'
            : '👆 အသည်းပုံလေး နှိပ်ပြီး မွေးနေ့ကိတ်လေး ဖွင့်ကြည့်ပါ'}
        </p>
      </div>
    </motion.div>
  );
}
