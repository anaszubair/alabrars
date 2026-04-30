"use client";

import { useState, useEffect } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { LogOut, Upload, Clock, User, Mic } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const ALLOWED_EMAIL = "anas1996zubair@gmail.com";

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("bayan");

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user && user.email === ALLOWED_EMAIL) {
        setUser(user);
      } else if (user) {
        // If logged in but not allowed email, sign out automatically
        auth.signOut();
        alert("Access denied. Only authorized administrators can log in.");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      if (auth.app.options.authDomain === "mock-domain") {
        alert("Firebase Configuration is missing! Please create a .env.local file with your Firebase credentials as mentioned in the setup instructions.");
        return;
      }
      setLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user.email !== ALLOWED_EMAIL) {
        await auth.signOut();
        alert("Access denied. Only authorized administrators can log in.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Failed to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await auth.signOut();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black p-4">
        <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-primary-100 dark:border-primary-900 p-8 text-center">
          <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="w-10 h-10 text-primary-600 dark:text-primary-400" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Admin Portal</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8">Please sign in with authorized account to access the dashboard.</p>
          <button
            onClick={handleLogin}
            className="w-full flex justify-center items-center gap-3 bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-foreground font-medium py-3 px-4 rounded-xl transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.78 15.72 17.56V20.31H19.28C21.36 18.39 22.56 15.58 22.56 12.25Z" fill="#4285F4" />
              <path d="M12 23C14.97 23 17.46 22.02 19.28 20.31L15.72 17.56C14.73 18.23 13.48 18.63 12 18.63C9.13999 18.63 6.70999 16.7 5.83999 14.12H2.16998V16.97C3.97998 20.57 7.69999 23 12 23Z" fill="#34A853" />
              <path d="M5.84 14.12C5.62 13.46 5.49 12.74 5.49 12C5.49 11.26 5.62 10.54 5.84 9.88V7.03H2.17C1.42 8.52 1 10.21 1 12C1 13.79 1.42 15.48 2.17 16.97L5.84 14.12Z" fill="#FBBC05" />
              <path d="M12 5.38C13.62 5.38 15.06 5.93 16.2 7.02L19.36 3.86C17.45 2.08 14.97 1 12 1C7.7 1 3.98 3.43 2.17 7.03L5.84 9.88C6.71 7.3 9.14 5.38 12 5.38Z" fill="#EA4335" />
            </svg>
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black pt-20">
      {/* Admin Header */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-sm sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-serif font-bold text-primary-700 dark:text-primary-400">Admin Dashboard</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-zinc-500 hidden sm:block">{user.email}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-red-600 hover:text-red-800 font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-64 shrink-0">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
              <button
                onClick={() => setActiveTab("bayan")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium transition-colors ${activeTab === "bayan"
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                  }`}
              >
                <Mic className="w-5 h-5" />
                Upload Bayan
              </button>
              <button
                onClick={() => setActiveTab("event")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium transition-colors ${activeTab === "event"
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                  }`}
              >
                <Upload className="w-5 h-5" />
                Event Audio
              </button>
              <button
                onClick={() => setActiveTab("timing")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium transition-colors ${activeTab === "timing"
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                  }`}
              >
                <Clock className="w-5 h-5" />
                Jamaat Timings
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6 md:p-8"
            >
              {activeTab === "bayan" && <UploadBayanForm />}
              {activeTab === "event" && <UploadEventForm />}
              {activeTab === "timing" && <JamaatTimingForm />}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UploadBayanForm() {
  const { t, isUrdu } = useLanguage();
  const [topic, setTopic] = useState("");
  const [topicUrdu, setTopicUrdu] = useState("");
  const [date, setDate] = useState("");
  const [day, setDay] = useState("None");
  const [scholar, setScholar] = useState("Mufti Rizwan Sahab");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      alert("Please select a file.");
      return;
    }
    
    setUploading(true);
    try {
      // 1. Upload file to Next.js API route
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", topic);
      formData.append("type", "bayan");

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) throw new Error("Failed to upload file to server");
      
      const uploadData = await uploadRes.json();
      const fileUrl = uploadData.url;

      // 2. Save record to Firestore
      const { collection, addDoc, serverTimestamp } = await import("firebase/firestore");
      const { db } = await import("@/lib/firebase");

      await addDoc(collection(db, "bayans"), {
        title: topic,
        titleUrdu: topicUrdu,
        date,
        day,
        scholar,
        category: scholar, // Map scholar to category for filter
        subCategory: day,  // Map day to subCategory for filter
        url: fileUrl,
        createdAt: serverTimestamp(),
      });

      alert("Bayan uploaded and saved successfully!");
      
      // Reset form
      setTopic("");
      setTopicUrdu("");
      setDate("");
      setDay("None");
      setScholar("Mufti Rizwan Sahab");
      setFile(null);
      (e.target as HTMLFormElement).reset();

    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload bayan. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-serif font-bold mb-6 text-foreground">{t.admin.uploadBayan}</h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t.admin.topic}</label>
            <input 
              type="text" 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none" 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2 font-urdu" dir="rtl">{t.admin.topicUrdu}</label>
            <input 
              type="text" 
              value={topicUrdu}
              onChange={(e) => setTopicUrdu(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none font-urdu" 
              dir="rtl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t.admin.date}</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none" 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t.admin.day}</label>
            <select 
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none"
            >
              <option value="None">None</option>
              <option value="Friday">Friday</option>
              <option value="Sunday">Sunday</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">{t.admin.scholar}</label>
          <select 
            value={scholar}
            onChange={(e) => setScholar(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none"
          >
            <option value="Mufti Rizwan Sahab">Mufti Rizwan Sahab</option>
            <option value="Abrar Sahab">Abrar Sahab</option>
            <option value="Khulafa">Khulafa</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">{t.admin.uploadAudio}</label>
          <input 
            type="file" 
            accept="audio/*" 
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" 
            required 
          />
        </div>

        <button 
          type="submit" 
          disabled={uploading}
          className="w-full flex justify-center items-center bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-medium py-3 rounded-xl transition-colors"
        >
          {uploading ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            t.admin.submitUpload
          )}
        </button>
      </form>
    </div>
  );
}

function UploadEventForm() {
  return (
    <div>
      <h2 className="text-2xl font-serif font-bold mb-6 text-foreground">Upload Event-Based Audio</h2>
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Event Title</label>
          <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none" required />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Category</label>
          <select className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none">
            <option value="Ramazan">Ramazan (Taraweeh, Khatm-e-Quran)</option>
            <option value="Special Majlis">Special Majlis</option>
            <option value="Azan/Aqamah">Azan / Aqamah</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Date</label>
          <input type="date" className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none" required />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Upload Audio File</label>
          <input type="file" accept="audio/*" className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" required />
        </div>

        <button type="button" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 rounded-xl transition-colors">
          Upload Event Audio
        </button>
      </form>
    </div>
  );
}

function JamaatTimingForm() {
  const [timings, setTimings] = useState({
    Fajr: "06:15",
    Dhuhr: "13:30",
    Asr: "17:00",
    Maghrib: "18:25",
    Isha: "20:00",
    Jummah: "14:00"
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchTimings() {
      try {
        const { doc, getDoc } = await import("firebase/firestore");
        const { db } = await import("@/lib/firebase");
        const docRef = doc(db, "settings", "jamaatTimings");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setTimings(docSnap.data() as typeof timings);
        }
      } catch (error) {
        console.error("Error fetching timings:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchTimings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    debugger;
    e.preventDefault();
    setSaving(true);
    try {
      const { doc, setDoc } = await import("firebase/firestore");
      const { db } = await import("@/lib/firebase");
      await setDoc(doc(db, "settings", "jamaatTimings"), timings);
      alert("Timings saved successfully!");
    } catch (error) {
      console.error("Error saving timings:", error);
      alert("Failed to save timings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (prayer: string, value: string) => {
    setTimings(prev => ({ ...prev, [prayer]: value }));
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-serif font-bold mb-6 text-foreground">Update Jamaat Timings</h2>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">These timings will be displayed on the website homepage.</p>

      <form className="space-y-4" onSubmit={handleSave}>
        {Object.entries(timings).map(([prayer, time]) => (
          <div key={prayer} className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <label className="w-24 font-medium text-foreground">{prayer}</label>
            <input
              type="time"
              value={time}
              onChange={(e) => handleChange(prayer, e.target.value)}
              className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none"
              required
            />
          </div>
        ))}

        <div className="pt-4">
          <button
            type="submit"
            disabled={saving}
            className="w-full flex justify-center items-center bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-medium py-3 rounded-xl transition-colors"
          >
            {saving ? "Saving..." : "Save Timings"}
          </button>
        </div>
      </form>
    </div>
  );
}
