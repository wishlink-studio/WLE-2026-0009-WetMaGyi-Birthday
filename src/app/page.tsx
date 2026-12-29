'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import RomanticPetalBg from '@/components/RomanticPetalBg';
import BirthdayHeartGate from '@/components/BirthdayHeartGate';
import InteractiveBirthdayCake from '@/components/InteractiveBirthdayCake';
import FoodiePolaroidGallery from '@/components/FoodiePolaroidGallery';
import WetMaGyiQuiz from '@/components/WetMaGyiQuiz';
import FoodieCouponsAndLetter from '@/components/FoodieCouponsAndLetter';

export default function WetMaGyiBirthdayPage() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <RomanticPetalBg />

      <AnimatePresence mode="wait">
        {!opened ? (
          <BirthdayHeartGate key="gate" onUnlock={() => setOpened(true)} />
        ) : (
          <motion.div
            key="bday-main"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 mx-auto flex w-full max-w-[430px] flex-col gap-5 px-4 pb-12 pt-8"
          >
            <InteractiveBirthdayCake />
            <FoodiePolaroidGallery />
            <WetMaGyiQuiz />
            <FoodieCouponsAndLetter />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
