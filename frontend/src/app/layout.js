import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains",
});

export const metadata = {
  title: "Sneha Acharya — QA Engineer & Full-Stack Builder",
  description:
    "Developer portfolio of Sneha Acharya, bridging automated QA rigor (Playwright, k6) with modern full-stack engineering (Next.js, NestJS).",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="bg-marshmallow font-body-md text-on-surface selection:bg-bubblegum-pink selection:text-white relative overflow-x-hidden min-h-full flex flex-col">
        {/* Floating Ambient Bubble Orbs in Background */}
        <div
          aria-hidden="true"
          className="fixed top-20 left-6 w-32 h-32 rounded-full bubble-gloss opacity-60 blur-xl pointer-events-none -z-10 animate-bubble-float"
        />
        <div
          aria-hidden="true"
          className="fixed top-1/3 right-8 w-48 h-48 rounded-full bg-secondary-container/30 blur-2xl pointer-events-none -z-10 animate-bubble-pulse"
        />
        <div
          aria-hidden="true"
          className="fixed bottom-24 left-1/4 w-60 h-60 rounded-full bg-bubblegum-light/50 blur-3xl pointer-events-none -z-10 animate-bubble-float"
        />

        <Header />

        <main className="w-full pt-16 flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
