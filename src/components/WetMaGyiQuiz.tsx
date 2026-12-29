'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { wetMaGyiConfig } from '@/config/wetmagyi.config';
import { sendTelegramEvent } from '@/lib/notify';

export default function WetMaGyiQuiz() {
  const [step, setStep] = useState(0); // 0=Q1, 1=Q2 Slider, 2=Q3 Trick, 3=Diploma
  const [wrongMsg, setWrongMsg] = useState('');
  const [passed, setPassed] = useState(false);
  const [sliderVal, setSliderVal] = useState(45);
  const [trickFlipped, setTrickFlipped] = useState(false);
  const [stamped, setStamped] = useState(false);

  const celebrate = () => {
    setPassed(true);
    setWrongMsg('');
    confetti({
      particleCount: 65,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#ff8fb1', '#fbbf24', '#34d399', '#c084fc'],
    });
  };

  const goNext = () => {
    setStep((s) => s + 1);
    setPassed(false);
    setWrongMsg('');
  };

  return (
    <section id="birthday-quiz" className="relative z-10 w-full">
      <div className="rounded-[34px] border-2 border-purple-200/85 bg-white/95 p-5 shadow-[0_20px_50px_rgba(147,51,234,0.1)]">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-[10.5px] font-extrabold text-purple-600">
            🧠 BIRTHDAY QUIZ
          </span>
          <span className="text-xs font-extrabold text-rose-500">
            {step < 3 ? `မေးခွန်း ${step + 1}/3` : '🏆 A+ 100%'}
          </span>
        </div>

        {/* Q1: Foodie Favorite */}
        {step === 0 && (
          <div className="mt-3">
            <h2 className="text-lg font-extrabold leading-snug text-[#4a1530]">
              ဝက်မကြီး စိတ်ကောက်ရင် ဘာဝယ်ကျွေးရင် ၁ စက္ကန့်အတွင်း ပြေလဲ? 🍲🧋
            </h2>
            <div className="mt-3.5 flex flex-col gap-2.5">
              {[
                { id: 'a', label: '🍲 မာလာရှမ်းကော & ဟော့ပေါ့', ok: false, msg: 'အဲ့ဒါတစ်မျိုးတည်းနဲ့ မလောက်သေးဘူးနော် 😜 အောက်ဆုံးဟာ ရွေးကြည့်!' },
                { id: 'b', label: '🧋 Bubble Tea & ကိတ်မုန့်', ok: false, msg: 'မုန့်ချိုချိုအပြင် အစပ်လေးလည်း စားချင်သေးတယ် 😤' },
                { id: 'c', label: '💖 အကုန်လုံး တဖြဲနစ်ဖြဲ ဝယ်ကျွေးရမယ်!', ok: true, msg: '' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => (opt.ok ? celebrate() : setWrongMsg(opt.msg))}
                  className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-xs font-extrabold transition ${
                    passed && opt.ok
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                      : 'border-pink-100 bg-pink-50/40 text-[#4a1530] hover:border-pink-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {wrongMsg && !passed && (
              <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-center text-xs font-extrabold text-rose-600">
                {wrongMsg}
              </p>
            )}
            {passed && (
              <button
                type="button"
                onClick={goNext}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 to-purple-500 py-3 text-xs font-extrabold text-white"
              >
                မှန်လိုက်တာ! နောက်မေးခွန်း သွားမယ် <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Q2: Scale-Breaking Love Slider */}
        {step === 1 && (
          <div className="mt-3 text-center">
            <h2 className="text-lg font-extrabold leading-snug text-[#4a1530]">
              ဝက်မကြီးကို ဝက်ကြီး ဘယ်လောက်ထိ ချစ်လဲ? Slider ဆွဲကြည့် 💕
            </h2>
            <div className="mt-4 rounded-2xl border border-pink-100 bg-pink-50/50 p-4">
              <div className="text-3xl font-extrabold text-rose-500">
                {passed ? '∞ 1,000,000% 💖' : `${sliderVal}% 💗`}
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderVal}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setSliderVal(v);
                  if (v >= 98 && !passed) celebrate();
                }}
                className="love-slider mt-3 w-full"
              />
              {!passed ? (
                <button
                  type="button"
                  onClick={() => {
                    setSliderVal(100);
                    celebrate();
                  }}
                  className="mt-3 inline-flex items-center gap-1 rounded-full bg-rose-500 px-4 py-2 text-xs font-extrabold text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  100% အဆုံးထိ ဆွဲလိုက်မယ်! 💖
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 to-purple-500 py-3 text-xs font-extrabold text-white"
                >
                  စကေးတောင် ပေါက်ကွဲသွားပြီ! နောက်ဆုံးမေးခွန်း <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Q3: Trick Question */}
        {step === 2 && (
          <div className="mt-3">
            <h2 className="text-lg font-extrabold leading-snug text-[#4a1530]">
              အစားတွေ တဖြဲနစ်ဖြဲစားပြီး ဝလာရင်ရော ဆက်ချစ်ဦးမှာလား? 🐷👀
            </h2>
            <div className="mt-3.5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={celebrate}
                className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-xs font-extrabold transition ${
                  passed
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                    : 'border-pink-200 bg-pink-50/50 text-[#4a1530]'
                }`}
              >
                💖 ဝလာလေ ပိုချစ်စရာကောင်းလေ — အရင်ထက်ပိုချစ်မယ်!
              </button>
              <button
                type="button"
                onClick={() => {
                  setTrickFlipped(true);
                  setWrongMsg('ဟာ... စနောက်တာပါ 😂 ဝက်မကြီး ဝလာလေ ပိုချစ်ဖို့ကောင်းလေ!');
                }}
                className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-xs font-extrabold transition ${
                  trickFlipped
                    ? 'border-amber-300 bg-amber-50 text-amber-700 line-through opacity-75'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                {trickFlipped ? 'ဟာ... ပိုတောင်ချစ်သေးတယ် ဝက်မကြီးရဲ့ 😂💖' : '😤 မချစ်တော့ဘူး'}
              </button>
            </div>
            {wrongMsg && !passed && (
              <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-center text-xs font-extrabold text-rose-600">
                {wrongMsg}
              </p>
            )}
            {passed && (
              <button
                type="button"
                onClick={goNext}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-purple-500 py-3 text-xs font-extrabold text-white"
              >
                🏆 ဝက်မကြီး A+ မွေးနေ့လက်မှတ် ထုတ်ကြည့်မယ်!
              </button>
            )}
          </div>
        )}

        {/* Final A+ Birthday Queen Certificate */}
        {step === 3 && (
          <div className="relative mt-3 rounded-3xl border-4 border-amber-300 bg-gradient-to-b from-[#fffdf7] to-[#fff5f9] p-4 text-center">
            {stamped && (
              <motion.div
                initial={{ scale: 2, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 1, rotate: -10 }}
                className="pointer-events-none absolute right-3 top-3 rounded-xl border-2 border-emerald-500 bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700 shadow-md"
              >
                CERTIFIED ✅
              </motion.div>
            )}
            <div className="mx-auto inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-extrabold text-white">
              <Award className="h-3 w-3" />
              BIRTHDAY QUEEN DIPLOMA
            </div>
            <h3 className="mt-2 text-lg font-extrabold text-[#4a1530]">
              👑 {wetMaGyiConfig.recipientName} — A+ (100%)
            </h3>
            <p className="mt-1 text-xs font-bold text-purple-700">
              Official Best Foodie Girlfriend & Soulmate 🐷💖
            </p>
            <div className="mt-3 space-y-1.5 rounded-xl bg-white p-3 text-left text-[11.5px] font-bold border border-amber-100">
              <div className="flex justify-between">
                <span>အစားတဖြဲနစ်ဖြဲစားမှု 🍲</span>
                <span className="text-emerald-600">A+ (100%)</span>
              </div>
              <div className="flex justify-between">
                <span>ချစ်စရာကောင်းမှု 🐷💖</span>
                <span className="text-emerald-600">1,000,000%</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!stamped) {
                  void sendTelegramEvent({
                    eventType: 'quiz_diploma',
                    title: '🏆 ဝက်မကြီး Birthday Quiz A+ (100%) ရွှေတံဆိပ် ထုသိမ်းလိုက်ပါပြီ! 👑',
                    details: 'Official Best Foodie Girlfriend & Soulmate Diploma Certified ✅',
                  });
                }
                setStamped(true);
                confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
              }}
              className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-extrabold text-white ${
                stamped ? 'bg-emerald-500' : 'bg-gradient-to-r from-amber-400 to-rose-500'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {stamped ? 'ရွှေတံဆိပ် သိမ်းဆည်းပြီးပါပြီ! 🏅' : '🏅 ရွှေတံဆိပ်ထုပြီး သိမ်းမယ် ✨'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
