'use client';

export default function RomanticPetalBg() {
  const charms = [
    { left: '6%', top: '10%', icon: '🌸', delay: '0s' },
    { left: '88%', top: '13%', icon: '✨', delay: '0.6s' },
    { left: '10%', top: '36%', icon: '🐷', delay: '1.1s' },
    { left: '87%', top: '42%', icon: '🧋', delay: '0.4s' },
    { left: '8%', top: '68%', icon: '💖', delay: '1.4s' },
    { left: '89%', top: '76%', icon: '🎂', delay: '0.8s' },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden romantic-dots">
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-200/45 blur-3xl" />
      <div className="absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-amber-200/35 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" />
      {charms.map((c, idx) => (
        <span
          key={idx}
          className="animate-float-petal absolute text-base opacity-55 select-none"
          style={{ left: c.left, top: c.top, animationDelay: c.delay }}
        >
          {c.icon}
        </span>
      ))}
    </div>
  );
}
