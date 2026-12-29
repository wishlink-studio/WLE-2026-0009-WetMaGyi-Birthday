'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Wind } from 'lucide-react';
import { wetMaGyiConfig } from '@/config/wetmagyi.config';
import { sendTelegramEvent } from '@/lib/notify';

export default function InteractiveBirthdayCake() {
  const [litCandles, setLitCandles] = useState([true, true, true, true, true]);
  const [wished, setWished] = useState(false);

  const litCount = litCandles.filter(Boolean).length;

  const fireCelebration = () => {
    if (!wished) {
      void sendTelegramEvent({
        eventType: 'candles_blown',
        title: '🎂 ဝက်မကြီး မွေးနေ့ကိတ် ဖယောင်းတိုင် ၅ တိုင်လုံး မီးမှုတ်ဆုတောင်းလိုက်ပါပြီ! 🕯️✨',
        details: 'Make a Birthday Wish completed 💖',
      });
    }
    setWished(true);
    confetti({
      particleCount: 110,
      spread: 95,
      origin: { y: 0.52 },
      colors: ['#ff8fb1', '#fbbf24', '#fb7185', '#c084fc', '#34d399'],
    });
    setTimeout(() => {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#fbbf24', '#f472b6', '#fb7185'],
      });
    }, 350);
  };

  const blowCandle = (idx: number) => {
    if (!litCandles[idx]) return;
    const next = [...litCandles];
    next[idx] = false;
    setLitCandles(next);
    if (next.every((v) => !v)) {
      fireCelebration();
    }
  };

  const blowAllCandles = () => {
    setLitCandles([false, false, false, false, false]);
    fireCelebration();
  };

  return (
    <section id="birthday-cake" className="relative z-10 w-full">
      <div className="rounded-[34px] border-2 border-pink-200/90 bg-white/95 p-5 text-center shadow-[0_20px_50px_rgba(244,63,142,0.13)]">
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-[11px] font-extrabold text-amber-700">
          <Sparkles className="h-3.5 w-3.5" />
          MAKE A BIRTHDAY WISH 🕯️
        </span>

        <h1 className="mt-3 text-[23px] font-extrabold text-[#4a1530]">
          Happy Birthday {wetMaGyiConfig.recipientName}! 🎂🐷
        </h1>
        <p className="mt-1 text-xs font-bold leading-relaxed text-rose-500/90">
          {wetMaGyiConfig.heroSubtitle}
        </p>

        {/* Hand-crafted Interactive Pastel Strawberry Birthday Cake */}
        <div className="relative mx-auto mt-5 flex flex-col items-center rounded-3xl border border-pink-100 bg-gradient-to-b from-[#fff5f8] via-[#fffaf4] to-[#fef2f2] px-4 pb-5 pt-7">
          {/* 5 Interactive Candles */}
          <div className="relative z-20 flex items-end justify-center gap-4 -mb-1">
            {litCandles.map((isLit, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Blow candle ${i + 1}`}
                onClick={() => blowCandle(i)}
                className="group relative flex flex-col items-center focus:outline-none"
              >
                {isLit ? (
                  <div className="animate-flame mb-0.5 flex flex-col items-center">
                    <div className="h-5 w-3.5 rounded-full bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-200 shadow-[0_0_16px_rgba(251,191,36,0.9)]" />
                  </div>
                ) : (
                  <div className="animate-smoke mb-1 h-4 w-2 rounded-full bg-slate-300/70 blur-[2px]" />
                )}
                <div
                  className={`h-9 w-2.5 rounded-t-full border border-white shadow-xs ${
                    i % 2 === 0
                      ? 'bg-gradient-to-b from-pink-400 to-rose-400'
                      : 'bg-gradient-to-b from-amber-300 to-amber-400'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Cake Top Tier */}
          <div className="relative z-10 h-14 w-44 rounded-t-3xl border-2 border-white bg-gradient-to-b from-[#ffe4ec] to-[#fbcfe8] shadow-sm overflow-hidden">
            {/* Creamy Drips */}
            <div className="flex justify-around">
              {[0, 1, 2, 3, 4, 5].map((d) => (
                <div
                  key={d}
                  className={`w-5 rounded-b-full bg-white/95 ${d % 2 === 0 ? 'h-5' : 'h-3.5'}`}
                />
              ))}
            </div>
            <div className="mt-1 flex justify-center gap-3 text-xs select-none">🍓 🐷 🍓</div>
          </div>

          {/* Cake Bottom Tier */}
          <div className="relative -mt-1 flex h-16 w-56 items-center justify-center rounded-t-2xl rounded-b-3xl border-2 border-white bg-gradient-to-b from-[#fda4af] to-[#fb7185] shadow-md">
            <span className="rounded-full bg-white/90 px-4 py-1 text-xs font-extrabold text-rose-600 shadow-xs">
              ♥ {wetMaGyiConfig.recipientName} ♥
            </span>
          </div>

          {/* Cake Stand Plate */}
          <div className="mt-1 h-3 w-64 rounded-full bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 shadow-sm" />
        </div>

        {/* Action Button */}
        {!wished ? (
          <button
            type="button"
            aria-label="Blow all birthday candles"
            onClick={blowAllCandles}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#fb7185] via-[#ec4899] to-[#f59e0b] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(244,63,142,0.32)] transition hover:brightness-105 active:scale-95"
          >
            <Wind className="h-4 w-4" />
            ဖယောင်းတိုင် ({litCount}) တိုင် မီးမှုတ်ဆုတောင်းမယ် 🌬️✨
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 rounded-2xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 via-pink-50 to-rose-50 px-4 py-3.5"
          >
            <p className="text-sm font-extrabold text-rose-600">
              🎉 ဆုတောင်းပြည့်ပါစေ ဝက်မကြီးရေ! 💖✨
            </p>
            <p className="mt-1 text-xs font-bold text-amber-800">
              တစ်သက်လုံး စားချင်တာအကုန် တဖြဲနစ်ဖြဲ စားနိုင်ပြီး အမြဲပျော်ရွှင်ပါစေ 🍲🧋🍰
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
