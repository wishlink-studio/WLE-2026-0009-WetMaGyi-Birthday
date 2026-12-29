const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export interface FoodiePhoto {
  id: number;
  image: string;
  tag: string;
  title: string;
  caption: string;
  rotate: string;
}

export interface FoodieCoupon {
  id: number;
  emoji: string;
  badge: string;
  title: string;
  desc: string;
  color: string;
}

export const wetMaGyiConfig = {
  recipientName: 'ဝက်မကြီး',
  senderName: 'မင်းကိုအချစ်ဆုံး ဝက်ကြီး',
  coupleTitle: 'ဝက်ကြီး ♥ ဝက်မကြီး',
  telegramUsername: 'lynx201',
  birthdayDateLabel: '30 December • Happy Birthday 🎂',
  heroSubtitle: 'ကမ္ဘာပေါ်မှာ အစားအသောက်အချစ်ဆုံးနဲ့ ဝက်ကြီးရဲ့ အချစ်ရဆုံး ဝက်မကြီးအတွက် မွေးနေ့လက်ဆောင် 🐷💖',
  gatePhoto: `${basePath}/images/foodie-2-cake-boba.jpg`,
  photos: [
    {
      id: 1,
      image: `${basePath}/images/foodie-1-hotpot.jpg`,
      tag: '🍲 HOTPOT QUEEN',
      title: 'မာလာရှမ်းကော & ဟော့ပေါ့ တွေ့ရင်',
      caption: 'ဟော့ပေါ့နဲ့ မာလာရှမ်းကော တွေ့လိုက်တာနဲ့ မျက်လုံးအရောင်တောက်ပြီး တဖြဲနစ်ဖြဲစားတတ်တဲ့ ဝက်မကြီး ♥',
      rotate: '-rotate-2',
    },
    {
      id: 2,
      image: `${basePath}/images/foodie-2-cake-boba.jpg`,
      tag: '🎂 BIRTHDAY FEAST',
      title: 'မွေးနေ့ကိတ်နဲ့ Bubble Tea ဆို',
      caption: 'မုန့်ချိုချိုလေးတွေနဲ့ Bubble Tea ကို ပါးဖောင်းဖောင်းလေးနဲ့ စားနေတာ ဝက်ကြီးအတွက် အချစ်စရာအကောင်းဆုံးပဲ 🧋✨',
      rotate: 'rotate-2',
    },
    {
      id: 3,
      image: `${basePath}/images/foodie-3-noodles.jpg`,
      tag: '🍜 NOODLE LOVER',
      title: 'ခေါက်ဆွဲပူပူလေး တဖြဲနစ်ဖြဲ',
      caption: 'ဘာမုန့်ပဲဖြစ်ဖြစ် အားရပါးရ စားနေတဲ့ မင်းရဲ့ပုံစံလေးကို ကြည့်ရတာ ဝက်ကြီးအတွက် အပျော်ဆုံးပဲ 🍜💖',
      rotate: '-rotate-1',
    },
    {
      id: 4,
      image: `${basePath}/images/foodie-4-piggy-couple.jpg`,
      tag: '🍗 OUR SWEET DATE',
      title: 'ဗိုက်ပြည့်နေချိန် အပျော်ဆုံး ဝက်မကြီး',
      caption: 'နှုတ်ခမ်းပေါ် ဆော့စ်ပေနေတာတောင် ချစ်ဖို့ကောင်းတဲ့ ဝက်မကြီး — ဝက်ကြီးက တစ်သက်လုံး မုန့်ဝယ်ကျွေးသွားမယ်နော် 🐷💕',
      rotate: 'rotate-1',
    },
  ] as FoodiePhoto[],
  coupons: [
    {
      id: 1,
      emoji: '🍲',
      badge: 'UNLIMITED FEAST #1',
      title: 'ဟော့ပေါ့ & မာလာရှမ်းကော VIP',
      desc: 'ဝက်မကြီး စားချင်တဲ့ဆိုင်မှာ တဖြဲနစ်ဖြဲ ကြိုက်သလောက်စား — 100% ရှင်းပေးမယ်!',
      color: 'from-rose-50 to-pink-50 border-pink-200',
    },
    {
      id: 2,
      emoji: '🧋',
      badge: 'SWEET TREAT #2',
      title: 'Bubble Tea + ကိတ်မုန့် Unlimited',
      desc: 'စိတ်ကောက်တိုင်း၊ ဗိုက်ဆာတိုင်း ချက်ချင်းဝယ်တိုက်မယ့် Lifetime ကူပွန် ✨',
      color: 'from-amber-50 to-orange-50 border-amber-200',
    },
    {
      id: 3,
      emoji: '🤗',
      badge: 'FOREVER LOVE #3',
      title: 'တစ်သက်လုံး ချစ်ပြီးချော့မယ့် VIP',
      desc: 'ဘယ်လောက်ပဲ ဝလာဝလာ အရင်ထက်ပိုပြီး ဖက်ထားချစ်သွားမယ့် ကတိ 🐷💖',
      color: 'from-purple-50 to-pink-50 border-purple-200',
    },
  ] as FoodieCoupon[],
  letterLines: [
    'Happy Birthday ပါ ချစ်ရတဲ့ ဝက်မကြီးရေ 🎂🐷💖',
    'ဒီနေ့ကျရောက်တဲ့ မင်းရဲ့မွေးနေ့လေးကစပြီး နောင်နှစ်ပေါင်းများစွာတိုင်အောင် အမြဲတမ်း ပျော်ရွှင်ကျန်းမာပြီး စားချင်တဲ့မုန့်တွေ အကုန် တဖြဲနစ်ဖြဲ စားနိုင်ပါစေနော် 🍲🧋🍰',
    'မင်း ပါးဖောင်းဖောင်းလေးနဲ့ အားရပါးရ မုန့်စားပြီး ပြုံးနေတဲ့မျက်နှာလေးက ကိုယ့်အတွက် ကမ္ဘာပေါ်မှာ အလှဆုံးမြင်ကွင်းလေးပါပဲ။',
    'ဘယ်လောက်ပဲ အစားပုပ်ပုပ်၊ ဘယ်လောက်ပဲ စိတ်ကောက်ကောက် ကိုယ်ကတော့ ဝက်မကြီးအနားမှာ အမြဲတမ်း မုန့်ဝယ်ကျွေးပြီး တစ်သက်လုံး ချစ်သွားမယ်နော် ♥',
  ],
};
