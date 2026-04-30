"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import Masjid1 from '../../public/assets/masjid-2.jpeg'

export default function HeroSection() {
  const { t, isUrdu } = useLanguage();

  return (
    <div className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${Masjid1.src})` }}
      >
        <div className="absolute inset-0 bg-black/60 dark:bg-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className={`${isUrdu ? "font-urdu text-5xl md:text-6xl lg:text-7xl mb-8" : "font-serif text-4xl md:text-5xl lg:text-7xl mb-4"} font-bold text-white drop-shadow-lg leading-tight`}>
            {t.home.heroTitle} {!isUrdu && <span className="text-gold-400 text-2xl md:text-3xl lg:text-4xl align-top">(DB)</span>}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <h2 className={`${isUrdu ? "font-urdu text-3xl md:text-4xl lg:text-5xl mb-12" : "font-serif text-2xl md:text-3xl lg:text-4xl mb-8"} text-primary-200 drop-shadow-md`}>
            {t.home.heroSubtitle} {!isUrdu && <span className="text-xl align-top">(R.T)</span>}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="bg-primary-900/40 backdrop-blur-sm border border-primary-500/30 rounded-2xl p-6 md:p-8 max-w-3xl"
        >
          <p className={`text-lg md:text-xl text-primary-50 font-medium leading-relaxed ${isUrdu ? 'font-urdu' : ''}`}>
            {t.home.heroDesc1}
            <br />
            <span className={`${isUrdu ? "font-urdu" : "font-serif"} text-gold-300 font-bold text-2xl md:text-3xl mt-2 block`}>
              {t.home.heroDesc2}
            </span>
            {t.home.heroDesc3}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
