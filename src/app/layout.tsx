import type { Metadata } from "next";
import { Inter, Amiri } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const amiri = Amiri({
  weight: ["400", "700"],
  variable: "--font-amiri",
  subsets: ["latin", "arabic"],
});

const urduFont = localFont({
  src: "../../public/fonts/jameel-noori.ttf",
  variable: "--font-urdu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hazrat Mufti Rizwan Ul Haq Kalyanvi DB",
  description: "Khalifa Majaz of Hazrat Moulana Abrar Ul Haq Kalyanvi (R.T). Imam & Khateeb – Jamia Masjid Quba.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${amiri.variable} ${urduFont.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}>
        <LanguageProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
