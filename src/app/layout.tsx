import type { Metadata } from 'next';
import { Noto_Sans_Myanmar, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const myanmarFont = Noto_Sans_Myanmar({
  subsets: ['myanmar'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-myanmar',
});

const jakartaFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Happy Birthday ဝက်မကြီး 🎂🐷💖 — Romantic Birthday & Quiz',
  description: 'ဝက်မကြီးအတွက် အထူးဖန်တီးထားတဲ့ Romantic Birthday Cake, Foodie Memories & Birthday Quiz လက်ဆောင် Website',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="my" className={`${myanmarFont.variable} ${jakartaFont.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
