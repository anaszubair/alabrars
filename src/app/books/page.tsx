"use client";

import { motion } from "framer-motion";
import { BookOpen, Download, Eye } from "lucide-react";

export default function BooksPage() {
  const books = [
    {
      id: 1,
      title: "Tarbiyat-e-Aulad",
      author: "Hazrat Mufti Rizwan Ul Haq Kalyanvi",
      description: "A comprehensive guide on raising children according to Islamic principles.",
      coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
      pdfUrl: "#",
    },
    {
      id: 2,
      title: "Ahmiyat-e-Ramazan",
      author: "Hazrat Mufti Rizwan Ul Haq Kalyanvi",
      description: "Understanding the true essence and importance of the holy month of Ramazan.",
      coverUrl: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=1000&auto=format&fit=crop",
      pdfUrl: "#",
    },
    {
      id: 3,
      title: "Majalis-e-Zikr",
      author: "Hazrat Moulana Abrar Ul Haq Kalyanvi",
      description: "Collection of spiritual gatherings and advices from Hazrat Moulana Abrar Ul Haq.",
      coverUrl: "https://images.unsplash.com/photo-1608501078713-8e445a709b39?q=80&w=1000&auto=format&fit=crop",
      pdfUrl: "#",
    }
  ];

  return (
    <div className="min-h-screen bg-primary-50 dark:bg-black pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-800 dark:text-primary-300 flex justify-center items-center gap-3">
            <BookOpen className="w-10 h-10" />
            Islamic Books
          </h1>
          <div className="mt-4 w-24 h-1 bg-gold-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Explore a collection of valuable Islamic literature, available for free reading and downloading to enrich your spiritual knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {books.map((book, idx) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow border border-primary-100 dark:border-primary-900"
            >
              <div className="relative h-64 overflow-hidden bg-primary-100 dark:bg-zinc-800">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${book.coverUrl})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <h3 className="text-2xl font-serif font-bold mb-1 drop-shadow-md">{book.title}</h3>
                  <p className="text-sm text-gold-300 font-medium drop-shadow-md">{book.author}</p>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 line-clamp-3">
                  {book.description}
                </p>
                
                <div className="flex gap-3">
                  <a 
                    href={book.pdfUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 flex justify-center items-center gap-2 py-2.5 px-4 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg font-medium hover:bg-primary-100 dark:hover:bg-primary-800/50 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    Preview
                  </a>
                  <a 
                    href={book.pdfUrl} 
                    download
                    className="flex-1 flex justify-center items-center gap-2 py-2.5 px-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
