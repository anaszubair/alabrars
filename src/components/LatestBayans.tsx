"use client";

import { motion } from "framer-motion";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import { Download, Calendar, Mic2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useState } from "react";

export default function LatestBayans() {
  const { t, isUrdu } = useLanguage();
  const [latestBayans, setLatestBayans] = useState<any[]>([]);

  useEffect(() => {
    async function fetchBayans() {
      try {
        const { collection, getDocs, query, orderBy, limit } = await import("firebase/firestore");
        const { db } = await import("@/lib/firebase");
        const q = query(collection(db, "bayans"), orderBy("createdAt", "desc"), limit(4));
        const querySnapshot = await getDocs(q);
        
        const fetchedBayans = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setLatestBayans(fetchedBayans);
      } catch (error) {
        console.error("Error fetching latest bayans:", error);
      }
    }
    fetchBayans();
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold text-primary-800 dark:text-primary-300 ${isUrdu ? "font-urdu" : "font-serif"}`}>
            {t.home.latestBayans}
          </h2>
          <div className="mt-4 w-24 h-1 bg-gold-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {latestBayans.map((bayan, index) => (
            <motion.div
              key={bayan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white dark:bg-black rounded-2xl shadow-lg border border-primary-100 dark:border-primary-800 overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-primary-50 dark:border-primary-900/30">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    bayan.subCategory === 'Friday' ? 'bg-primary-100 text-primary-700' : 'bg-gold-100 text-gold-700'
                  }`}>
                    {bayan.subCategory} Bayan
                  </span>
                  <div className="flex items-center text-sm text-zinc-500 dark:text-zinc-400">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    {bayan.date}
                  </div>
                </div>
                <h3 className={`text-xl font-bold text-foreground mb-2 flex items-start ${isUrdu ? "font-urdu" : ""}`}>
                  <Mic2 className="w-5 h-5 mr-2 mt-1 text-primary-500 shrink-0" />
                  {isUrdu && bayan.titleUrdu ? bayan.titleUrdu : bayan.title}
                </h3>
              </div>
              
              <div className="p-6 bg-primary-50/50 dark:bg-primary-900/10 flex-grow flex flex-col justify-between">
                <div className="mb-6 audio-player-custom">
                  <AudioPlayer
                    src={bayan.url}
                    showJumpControls={false}
                    customAdditionalControls={[]}
                    customVolumeControls={[]}
                    layout="horizontal-reverse"
                  />
                </div>
                <a
                  href={bayan.url}
                  download
                  className="flex items-center justify-center w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl transition-colors font-medium shadow-sm hover:shadow-md"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {t.home.downloadAudio}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a href="/bayan" className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-800 dark:hover:text-primary-300 transition-colors">
            {t.home.viewAllBayans}
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </a>
        </div>
      </div>

      {/* Global styles for customizing the audio player to match our theme */}
      <style dangerouslySetInnerHTML={{__html: `
        .audio-player-custom .rhap_container {
          background-color: transparent;
          box-shadow: none;
          padding: 0;
        }
        .audio-player-custom .rhap_progress-filled {
          background-color: var(--color-primary-500);
        }
        .audio-player-custom .rhap_progress-indicator {
          background-color: var(--color-primary-600);
        }
        .audio-player-custom .rhap_main-controls-button {
          color: var(--color-primary-600);
        }
        .dark .audio-player-custom .rhap_time {
          color: var(--color-foreground);
        }
        .dark .audio-player-custom .rhap_main-controls-button {
          color: var(--color-primary-400);
        }
      `}} />
    </section>
  );
}
