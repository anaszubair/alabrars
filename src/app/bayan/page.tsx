"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import { Download, Calendar, Mic2, Search } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type Category = "All" | "Moulana Abrar Ul Haq" | "Mufti Rizwan Ul Haq" | "Khulafa" | "Ramazan";
type SubCategory = "Friday" | "Sunday" | "Taraweeh" | "Khatm-e-Quran" | "Azan" | "Aqamah" | "All";

export default function BayanPage() {
  const { t, isUrdu } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activeSubCategory, setActiveSubCategory] = useState<SubCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories: Category[] = ["All", "Moulana Abrar Ul Haq", "Mufti Rizwan Ul Haq", "Khulafa", "Ramazan"];
  
  const [bayans, setBayans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBayans() {
      try {
        const { collection, getDocs, query, orderBy } = await import("firebase/firestore");
        const { db } = await import("@/lib/firebase");
        const q = query(collection(db, "bayans"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        
        const fetchedBayans = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setBayans(fetchedBayans);
      } catch (error) {
        console.error("Error fetching bayans:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchBayans();
  }, []);

  const filteredBayans = bayans.filter(bayan => {
    const matchesCategory = activeCategory === "All" || bayan.category === activeCategory;
    const matchesSubCategory = activeCategory === "Mufti Rizwan Ul Haq" && activeSubCategory !== "All" 
      ? bayan.subCategory === activeSubCategory 
      : activeCategory === "Ramazan" && activeSubCategory !== "All"
      ? bayan.subCategory === activeSubCategory
      : true;
    const matchesSearch = bayan.title?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSubCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className={`text-4xl md:text-5xl font-bold text-primary-800 dark:text-primary-300 ${isUrdu ? "font-urdu" : "font-serif"}`}>
            {t.bayan.title}
          </h1>
          <div className="mt-4 w-24 h-1 bg-gold-400 mx-auto rounded-full"></div>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <input
              type="text"
              placeholder={t.bayan.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-primary-200 dark:border-primary-800 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm"
            />
            <Search className="absolute left-4 top-3.5 text-zinc-400 w-5 h-5" />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setActiveSubCategory("All"); // Reset subcategory
              }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm border ${
                activeCategory === category
                  ? "bg-primary-600 text-white border-primary-600 shadow-md transform scale-105"
                  : "bg-white dark:bg-black text-zinc-600 dark:text-zinc-300 border-primary-100 dark:border-primary-800 hover:bg-primary-50 dark:hover:bg-primary-900/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Subcategories for Mufti Rizwan */}
        {activeCategory === "Mufti Rizwan Ul Haq" && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex justify-center gap-3 mb-10"
          >
            {["All", "Friday", "Sunday"].map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubCategory(sub as SubCategory)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeSubCategory === sub
                    ? "bg-gold-500 text-white"
                    : "bg-gold-50 text-gold-700 dark:bg-gold-900/20 dark:text-gold-400 hover:bg-gold-100"
                }`}
              >
                {sub === "All" ? "All Days" : `${sub} Bayans`}
              </button>
            ))}
          </motion.div>
        )}

        {/* Subcategories for Ramazan */}
        {activeCategory === "Ramazan" && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {["All", "Taraweeh", "Khatm-e-Quran", "Azan", "Aqamah"].map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubCategory(sub as SubCategory)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeSubCategory === sub
                    ? "bg-primary-500 text-white"
                    : "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400 hover:bg-primary-100"
                }`}
              >
                {sub}
              </button>
            ))}
          </motion.div>
        )}

        {/* Bayan Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredBayans.map((bayan, idx) => (
            <motion.div
              key={bayan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-black rounded-2xl shadow-lg border border-primary-100 dark:border-primary-800 overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-primary-50 dark:border-primary-900/30">
                <div className="flex justify-between items-start mb-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                    {bayan.category}
                  </span>
                  <div className="flex items-center text-xs text-zinc-500 dark:text-zinc-400">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {bayan.date}
                  </div>
                </div>
                <h3 className={`text-lg font-bold text-foreground mb-1 line-clamp-2 ${isUrdu ? "font-urdu" : ""}`}>
                  {isUrdu && bayan.titleUrdu ? bayan.titleUrdu : bayan.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {t.bayan.by} {bayan.scholar}
                </p>
              </div>
              
              <div className="p-5 bg-primary-50/30 dark:bg-primary-900/5 flex-grow flex flex-col justify-between">
                <div className="mb-5 audio-player-custom">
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
                  className="flex items-center justify-center w-full py-2.5 px-4 bg-white dark:bg-zinc-900 border border-primary-200 dark:border-primary-800 hover:bg-primary-50 dark:hover:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg transition-colors font-medium shadow-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {t.bayan.download}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredBayans.length === 0 && !loading && (
          <div className="text-center py-20">
            <Mic2 className="w-16 h-16 text-zinc-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-zinc-500">{t.bayan.noBayans}</h3>
            <p className="text-zinc-400 mt-2">{t.bayan.noBayansDesc}</p>
          </div>
        )}

      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .audio-player-custom .rhap_container { background-color: transparent; box-shadow: none; padding: 0; }
        .audio-player-custom .rhap_progress-filled { background-color: var(--color-primary-500); }
        .audio-player-custom .rhap_progress-indicator { background-color: var(--color-primary-600); }
        .audio-player-custom .rhap_main-controls-button { color: var(--color-primary-600); }
        .dark .audio-player-custom .rhap_time { color: var(--color-foreground); }
        .dark .audio-player-custom .rhap_main-controls-button { color: var(--color-primary-400); }
      `}} />
    </div>
  );
}
