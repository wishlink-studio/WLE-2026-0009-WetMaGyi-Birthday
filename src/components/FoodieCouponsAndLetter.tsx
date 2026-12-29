'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, Gift, Heart, Send } from 'lucide-react';
import { wetMaGyiConfig } from '@/config/wetmagyi.config';
import { sendTelegramEvent } from '@/lib/notify';

export default function FoodieCouponsAndLetter() {
  const [claimed, setClaimed] = useState<number[]>([]);
  const [reply, setReply] = useState('');
  const [sentReply, setSentReply] = useState('');
  const [autoDelivered, setAutoDelivered] = useState(false);
  const [sending, setSending] = useState(false);

  const handleClaim = (id: number) => {
    if (claimed.includes(id)) return;
    setClaimed((prev) => [...prev, id]);
    const coupon = wetMaGyiConfig.coupons.find((c) => c.id === id);
    if (coupon) {
      void sendTelegramEvent({
        eventType: 'coupon_claimed',
        title: `🎟️ ဝက်မကြီး VIP မုန့်စားကူပွန် ယူလိုက်ပါပြီ!`,
        message: `${coupon.emoji} ${coupon.title}`,
        details: coupon.desc,
      });
    }
    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#ff8fb1', '#fbbf24', '#34d399', '#c084fc'],
    });
  };

  const buildTelegramUrl = (message: string) => {
    const claimedTitles = wetMaGyiConfig.coupons
      .filter((c) => claimed.includes(c.id))
      .map((c) => `${c.emoji} ${c.title}`);
    const couponLine =
      claimedTitles.length > 0
        ? claimedTitles.join(', ')
        : '🎂 မွေးနေ့ VIP ကူပွန် အကုန်လုံး ယူမယ်! ✨';
    const fullText = `🎂 Happy Birthday ပြန်စာ (${wetMaGyiConfig.recipientName} 🐷💖)\n💌 ပြန်စာ — "${message}"\n🎟️ ယူထားသော ကူပွန် — ${couponLine}`;
    return `https://t.me/${wetMaGyiConfig.telegramUsername}?text=${encodeURIComponent(fullText)}`;
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = reply.trim();
    if (!cleaned || sending) return;
    setSending(true);
    const claimedTitles = wetMaGyiConfig.coupons
      .filter((c) => claimed.includes(c.id))
      .map((c) => `${c.emoji} ${c.title}`);
    const couponLine =
      claimedTitles.length > 0
        ? claimedTitles.join(', ')
        : '🎂 မွေးနေ့ VIP ကူပွန် အကုန်လုံး ယူမယ်! ✨';

    const ok = await sendTelegramEvent({
      eventType: 'birthday_reply',
      title: `🎂 Happy Birthday ပြန်စာ (${wetMaGyiConfig.recipientName} 🐷💖)`,
      message: cleaned,
      details: `🎟️ ယူထားသော ကူပွန် — ${couponLine}`,
    });

    setSending(false);
    setAutoDelivered(ok);
    setSentReply(cleaned);
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.7 },
      colors: ['#ff8fb1', '#fbbf24', '#f43f8e'],
    });
    if (!ok) {
      const tgUrl = buildTelegramUrl(cleaned);
      window.open(tgUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="relative z-10 flex w-full flex-col gap-5 pb-6">
      {/* 3 Unlimited Foodie VIP Coupons */}
      <section id="foodie-coupons">
        <div className="rounded-[34px] border-2 border-amber-200/80 bg-white/95 p-5 shadow-[0_18px_44px_rgba(251,191,36,0.1)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-extrabold text-amber-700">
              <Gift className="h-3.5 w-3.5" />
              BIRTHDAY VIP COUPONS
            </span>
            <span className="text-xs font-extrabold text-rose-500">
              ယူပြီး ({claimed.length}/3)
            </span>
          </div>
          <h2 className="mt-2.5 text-lg font-extrabold text-[#4a1530]">
            ဝက်မကြီးအတွက် မွေးနေ့မုန့်စားကူပွန် ၃ ခု 🎟️
          </h2>

          <div className="mt-3.5 flex flex-col gap-3">
            {wetMaGyiConfig.coupons.map((c) => {
              const isClaimed = claimed.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleClaim(c.id)}
                  className={`flex items-center gap-3 rounded-2xl border-2 bg-gradient-to-r p-3.5 text-left transition active:scale-98 ${c.color}`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-xs">
                    {c.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[9.5px] font-extrabold tracking-wider text-rose-400">
                      {c.badge}
                    </span>
                    <div className="text-sm font-extrabold text-[#4a1530]">{c.title}</div>
                    <div className="mt-0.5 text-[11.5px] font-semibold leading-snug text-slate-600">
                      {c.desc}
                    </div>
                  </div>
                  <div className="shrink-0">
                    {isClaimed ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[10.5px] font-extrabold text-white">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        ယူပြီး
                      </span>
                    ) : (
                      <span className="inline-block rounded-full border border-pink-200 bg-white px-3 py-1 text-[11px] font-extrabold text-rose-500 shadow-xs">
                        ယူမယ် ✨
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Romantic Birthday Love Letter */}
      <section id="birthday-letter">
        <div className="rounded-[34px] border-2 border-pink-200/90 bg-white/95 p-5 shadow-[0_20px_50px_rgba(244,63,142,0.12)]">
          <div className="text-center">
            <span className="inline-block rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-[11px] font-extrabold text-rose-500">
              💌 BIRTHDAY LOVE LETTER
            </span>
            <h2 className="mt-2.5 text-lg font-extrabold text-[#4a1530]">
              ဝက်မကြီးအတွက် ရင်တွင်းစကား 🐷💖
            </h2>
          </div>

          <div className="mt-4 rounded-2xl border border-pink-200/80 ruled-love-paper px-4 py-3 text-left shadow-inner">
            {wetMaGyiConfig.letterLines.map((line, i) => (
              <p key={i} className="text-[12.5px] font-bold text-[#4a1530]">
                {line}
              </p>
            ))}
            <p className="mt-2 text-right text-xs font-extrabold text-rose-600">
              — {wetMaGyiConfig.senderName} ♥
            </p>
          </div>

          {sentReply ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/85 p-4 text-center space-y-3"
            >
              <p className="text-xs font-extrabold text-emerald-700">
                {autoDelivered
                  ? '✅ ဝက်ကြီး Telegram ဆီ အလိုအလျောက် ပို့ပြီးပါပြီ! 💌✈️'
                  : 'ဝက်မကြီးရဲ့ မွေးနေ့ပြန်စာ အဆင်သင့်ဖြစ်ပါပြီ ♥'}
              </p>
              <p className="text-sm font-extrabold text-[#4a1530]">“{sentReply}”</p>
              <a
                href={buildTelegramUrl(sentReply)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#229ED9] to-[#0ea5e9] px-5 py-2.5 text-[11px] font-extrabold text-white shadow-sm shadow-sky-200 transition hover:brightness-105"
              >
                <Send className="h-3.5 w-3.5" />
                ✈️ ဝက်ကြီး Telegram Chat ဖွင့်ပြီး ထပ်ပြောမယ် 💌
              </a>
            </motion.div>
          ) : (
            <form onSubmit={handleSend} className="mt-4 space-y-2.5">
              <input
                type="text"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="မွေးနေ့မှာ ဘာမုန့်တွေ စားချင်လဲ ရေးခဲ့... 🍲🧋"
                className="w-full rounded-2xl border-2 border-pink-200 bg-pink-50/35 px-4 py-3 text-xs font-bold text-[#4a1530] placeholder:text-rose-300 focus:border-rose-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#229ED9] via-[#ec4899] to-[#f43f8e] px-6 py-3 text-xs font-extrabold text-white shadow-lg shadow-pink-200 disabled:opacity-65"
              >
                <Send className="h-3.5 w-3.5" />
                {sending ? 'ပို့နေပါပြီ... ✈️' : 'ဝက်ကြီး Telegram ဆီ ပြန်စာပို့လိုက်မယ် ✈️💌'}
              </button>
            </form>
          )}

          <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] font-bold text-rose-400">
            <Heart className="h-3.5 w-3.5 fill-rose-400" />
            <span>Crafted with love by WishLink Events</span>
          </div>
        </div>
      </section>
    </div>
  );
}
