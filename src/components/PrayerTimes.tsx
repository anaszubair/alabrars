"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";

type PrayerTime = {
  name: string;
  azan: string;
  jamaat: string;
};

export default function PrayerTimes() {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPrayerTimes() {
      try {
        // Fetch Daily Prayer Times from Aladhan API (using Karachi coordinates for example)
        // Latitude: 24.8607, Longitude: 67.0011
        const date = new Date();
        const formattedDate = format(date, "dd-MM-yyyy");
        const response = await fetch(`https://api.aladhan.com/v1/timings/${formattedDate}?latitude=24.8607&longitude=67.0011&school=1&method=1`);
        const data = await response.json();

        if (data && data.data && data.data.timings) {
          const timings = data.data.timings;

          // Fetch Firebase Jamaat times
          const { doc, getDoc } = await import("firebase/firestore");
          const { db } = await import("@/lib/firebase");
          const docRef = doc(db, "settings", "jamaatTimings");
          const docSnap = await getDoc(docRef);

          let jamaatTimes = {
            Fajr: "06:15",
            Dhuhr: "13:30",
            Asr: "17:00",
            Maghrib: "18:25",
            Isha: "20:00",
            Jummah: "14:00"
          };

          if (docSnap.exists()) {
            jamaatTimes = docSnap.data() as typeof jamaatTimes;
          }

          const formattedTimes: PrayerTime[] = [
            { name: "Fajr", azan: timings.Fajr, jamaat: jamaatTimes.Fajr },
            { name: "Dhuhr / Jummah", azan: timings.Dhuhr, jamaat: jamaatTimes.Dhuhr + " / " + jamaatTimes.Jummah },
            { name: "Asr", azan: timings.Asr, jamaat: jamaatTimes.Asr },
            { name: "Maghrib", azan: timings.Maghrib, jamaat: jamaatTimes.Maghrib },
            { name: "Isha", azan: timings.Isha, jamaat: jamaatTimes.Isha },
          ];

          setPrayerTimes(formattedTimes);
        }
      } catch (error) {
        console.error("Error fetching prayer times:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPrayerTimes();
  }, []);

  return (
    <section className="py-16 bg-primary-50 dark:bg-primary-900/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif font-bold text-primary-800 dark:text-primary-300">
            Prayer Timings
          </h2>
          <p className="mt-4 text-primary-600 dark:text-primary-400">
            Jamia Masjid Quba, Sector 10, Kalyana Town
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-black rounded-2xl shadow-xl overflow-hidden border border-primary-100 dark:border-primary-800"
          >
            <div className="grid grid-cols-3 bg-primary-600 text-white p-4 font-semibold text-center text-sm md:text-base">
              <div>Prayer</div>
              <div>Azan</div>
              <div>Jamaat</div>
            </div>
            <div className="divide-y divide-primary-100 dark:divide-primary-800/50">
              {prayerTimes.map((prayer, index) => (
                <motion.div
                  key={prayer.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="grid grid-cols-3 p-4 text-center items-center hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                >
                  <div className="font-serif font-bold text-lg text-primary-700 dark:text-primary-300">
                    {prayer.name}
                  </div>
                  <div className="text-foreground font-medium">
                    {prayer.azan}
                  </div>
                  <div className="text-primary-600 dark:text-primary-400 font-bold">
                    {prayer.jamaat}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
