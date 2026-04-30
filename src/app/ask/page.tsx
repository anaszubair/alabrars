"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

type FormData = {
  name: string;
  email: string;
  question: string;
};

export default function AskHazratPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (data: FormData) => {
    try {
      setErrorMsg("");
      await addDoc(collection(db, "questions"), {
        ...data,
        createdAt: serverTimestamp(),
        status: "pending"
      });
      setIsSuccess(true);
      reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error: any) {
      console.error("Error submitting question:", error);
      setErrorMsg("Failed to submit your question. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-800 dark:text-primary-300">
            Ask Hazrat
          </h1>
          <div className="mt-4 w-24 h-1 bg-gold-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400">
            Have a question regarding Deen? Submit your query here and Hazrat Mufti Rizwan Ul Haq Kalyanvi will guide you according to the Shariah.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-primary-100 dark:border-primary-900 p-8 md:p-10"
        >
          {isSuccess ? (
            <div className="text-center py-10">
              <CheckCircle2 className="w-20 h-20 text-primary-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-foreground mb-2">Question Submitted Successfully!</h3>
              <p className="text-zinc-600 dark:text-zinc-400">JazakAllah Khair. We have received your query and will get back to you soon.</p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="mt-8 px-6 py-2.5 bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300 font-medium rounded-lg hover:bg-primary-200 transition-colors"
              >
                Ask Another Question
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {errorMsg && (
                <div className="p-4 bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 rounded-lg text-sm font-medium">
                  {errorMsg}
                </div>
              )}
              
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                  placeholder="e.g. Abdullah"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email", { 
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  })}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                  placeholder="e.g. abdullah@example.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="question" className="block text-sm font-medium text-foreground mb-2">
                  Your Question
                </label>
                <textarea
                  id="question"
                  rows={6}
                  {...register("question", { required: "Please enter your question" })}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors resize-y"
                  placeholder="Type your detailed question here..."
                ></textarea>
                {errors.question && <p className="mt-1 text-sm text-red-500">{errors.question.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    Submit Question
                    <Send className="w-5 h-5 ml-2" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
