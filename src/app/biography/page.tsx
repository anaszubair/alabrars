"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "early-life", title: "Early Life & Education" },
  { id: "khilafat", title: "Khilafat & Spiritual Journey" },
  { id: "teaching", title: "Teaching & Khidmat-e-Deen" },
  { id: "jamia-quba", title: "Jamia Masjid Quba" },
];

export default function BiographyPage() {
  const [activeSection, setActiveSection] = useState("early-life");

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-primary-800 dark:text-primary-300"
          >
            Biography
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 w-24 h-1 bg-gold-400 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Side Navigation */}
          <div className="md:w-1/4">
            <div className="sticky top-28 bg-white dark:bg-black rounded-2xl shadow-md border border-primary-100 dark:border-primary-900 p-6">
              <h3 className="text-xl font-serif font-bold text-foreground mb-4 border-b border-primary-100 dark:border-primary-900 pb-2">
                Contents
              </h3>
              <ul className="space-y-3">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => {
                        setActiveSection(section.id);
                        document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`text-left w-full transition-colors ${
                        activeSection === section.id
                          ? "text-primary-600 dark:text-primary-400 font-bold"
                          : "text-zinc-600 dark:text-zinc-400 hover:text-primary-500"
                      }`}
                    >
                      {section.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Content Timeline / Sections */}
          <div className="md:w-3/4 space-y-20">
            {/* Early Life */}
            <motion.section 
              id="early-life"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              onViewportEnter={() => setActiveSection("early-life")}
              className="scroll-mt-32"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 dark:text-primary-300 font-serif font-bold text-xl">1</div>
                <h2 className="text-3xl font-serif font-bold text-primary-800 dark:text-primary-200">Early Life & Education</h2>
              </div>
              <div className="prose prose-lg dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300">
                <p>Hazrat Mufti Rizwan Ul Haq Kalyanvi (DB) was born in a pious family...</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <div className="my-8 rounded-2xl overflow-hidden shadow-lg border-2 border-primary-50 dark:border-primary-900">
                  <img src="https://images.unsplash.com/photo-1579006095033-92f7e765518b?q=80&w=2070&auto=format&fit=crop" alt="Early Life" className="w-full h-auto object-cover max-h-96" />
                </div>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              </div>
            </motion.section>

            {/* Khilafat */}
            <motion.section 
              id="khilafat"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              onViewportEnter={() => setActiveSection("khilafat")}
              className="scroll-mt-32"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 dark:text-primary-300 font-serif font-bold text-xl">2</div>
                <h2 className="text-3xl font-serif font-bold text-primary-800 dark:text-primary-200">Khilafat & Spiritual Journey</h2>
              </div>
              <div className="prose prose-lg dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300">
                <p>Hazrat Mufti Sahab spent significant time in the blessed company of Hazrat Moulana Abrar Ul Haq Kalyanvi (R.T), gaining spiritual insights and tarbiyat.</p>
                <p>He was granted Khilafat and authorized to guide others in the path of Tasawwuf and spiritual purification.</p>
              </div>
            </motion.section>

            {/* Teaching */}
            <motion.section 
              id="teaching"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              onViewportEnter={() => setActiveSection("teaching")}
              className="scroll-mt-32"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 dark:text-primary-300 font-serif font-bold text-xl">3</div>
                <h2 className="text-3xl font-serif font-bold text-primary-800 dark:text-primary-200">Teaching & Khidmat-e-Deen</h2>
              </div>
              <div className="prose prose-lg dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300">
                <p>Hazrat is actively engaged in teaching various subjects of Dars-e-Nizami and imparting Islamic knowledge to countless students.</p>
                <div className="my-8 rounded-2xl overflow-hidden shadow-lg border-2 border-primary-50 dark:border-primary-900">
                  <img src="https://images.unsplash.com/photo-1594968973184-9040a5a79963?q=80&w=2070&auto=format&fit=crop" alt="Teaching" className="w-full h-auto object-cover max-h-96" />
                </div>
              </div>
            </motion.section>

            {/* Jamia Quba */}
            <motion.section 
              id="jamia-quba"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              onViewportEnter={() => setActiveSection("jamia-quba")}
              className="scroll-mt-32"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 dark:text-primary-300 font-serif font-bold text-xl">4</div>
                <h2 className="text-3xl font-serif font-bold text-primary-800 dark:text-primary-200">Jamia Masjid Quba</h2>
              </div>
              <div className="prose prose-lg dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300">
                <p>Currently serving as the Imam and Khateeb of Jamia Masjid Quba, Sector 10, Kalyana Town, North Karachi. Under his supervision, the masjid has become a center of spiritual growth and Islamic education.</p>
                <p>Weekly Bayans, Tafseer-e-Quran, and Majalis-e-Zikr are regularly held.</p>
              </div>
            </motion.section>

          </div>
        </div>
      </div>
    </div>
  );
}
