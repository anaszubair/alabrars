"use client";

import { motion } from "framer-motion";

export default function FeaturedVideo() {
  return (
    <section className="py-20 bg-white dark:bg-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-800 dark:text-primary-300">
            Featured Video
          </h2>
          <div className="mt-4 w-24 h-1 bg-gold-400 mx-auto rounded-full"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-primary-100 dark:border-primary-900"
        >
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/wE9dk3U2F7Y?si=D0Z3u5VwJ0L-R4dY"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
