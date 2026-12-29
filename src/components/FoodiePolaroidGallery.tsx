'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import { wetMaGyiConfig, type FoodiePhoto } from '@/config/wetmagyi.config';

export default function FoodiePolaroidGallery() {
  const [selected, setSelected] = useState<FoodiePhoto | null>(null);

  return (
    <section id="foodie-gallery" className="relative z-10 w-full">
      <div className="rounded-[34px] border-2 border-pink-200/90 bg-white/95 p-5 shadow-[0_20px_50px_rgba(244,63,142,0.11)]">
        <div className="text-center">
          <span className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-[11px] font-extrabold text-rose-500">
            <Camera className="h-3.5 w-3.5" />
            FOODIE MEMORIES • 4 POLAROIDS
          </span>
          <h2 className="mt-2.5 text-xl font-extrabold text-[#4a1530]">
            တဖြဲနစ်ဖြဲ စားနေတဲ့ ဝက်မကြီး 🍜🐷
          </h2>
          <p className="mt-1 text-xs font-bold text-rose-500/85">
            ပုံလေးတွေကို ထိလိုက်ရင် ကြီးကြီးနဲ့ အချစ်စာတန်းလေး ဖတ်လို့ရတယ်နော် ✨
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3.5">
          {wetMaGyiConfig.photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelected(photo)}
              className={`group flex flex-col rounded-2xl border-2 border-pink-100 bg-white p-2 pb-3 text-left shadow-md transition hover:scale-[1.03] hover:rotate-0 ${photo.rotate}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-pink-50">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-2 text-[9.5px] font-extrabold tracking-wider text-rose-400">
                {photo.tag}
              </span>
              <span className="mt-0.5 text-[11.5px] font-extrabold leading-snug text-[#4a1530] line-clamp-2">
                {photo.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#4a1530]/60 px-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.85, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[374px] rounded-[30px] border-2 border-white bg-white p-4 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-pink-100 text-rose-600"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="overflow-hidden rounded-2xl max-h-[380px] bg-pink-50/40 flex items-center justify-center">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="max-h-[380px] w-full object-contain rounded-2xl"
                />
              </div>
              <div className="mt-3 text-center">
                <span className="rounded-full bg-pink-50 px-3 py-0.5 text-[10.5px] font-extrabold text-rose-500">
                  {selected.tag}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#4a1530]">
                  {selected.title}
                </h3>
                <p className="mt-1.5 text-xs font-bold leading-relaxed text-slate-600">
                  “{selected.caption}”
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
