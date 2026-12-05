import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MotionProvider } from "@/context/MotionContext";
import ParallaxLayer from "@/components/ui/ParallaxLayer";
import MotionToggle from "@/components/ui/MotionToggle";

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
  title: "Sneha Acharya — Full-Stack Developer",
  description:
    "Developer portfolio of Sneha Acharya — building reliable, thoughtful web applications with React, Next.js, NestJS, PostgreSQL, and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="bg-marshmallow font-body-md text-on-surface selection:bg-bubblegum-pink selection:text-white relative overflow-x-hidden min-h-full flex flex-col">
        <MotionProvider>
          {/* Floating Ambient Bubble Orbs with Layered Pointer Parallax */}
          <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none -z-10 overflow-hidden"
          >
            <ParallaxLayer depth={18} className="absolute top-20 left-6">
              <div className="w-32 h-32 rounded-full bubble-gloss opacity-60 blur-xl animate-bubble-float" />
            </ParallaxLayer>

            <ParallaxLayer depth={-24} className="absolute top-1/3 right-8">
              <div className="w-48 h-48 rounded-full bg-secondary-container/30 blur-2xl animate-bubble-pulse" />
            </ParallaxLayer>

            <ParallaxLayer depth={14} className="absolute bottom-24 left-1/4">
              <div className="w-60 h-60 rounded-full bg-bubblegum-light/50 blur-3xl animate-bubble-float" />
            </ParallaxLayer>
          </div>

          <Header />

          <main className="w-full pt-16 flex-1">{children}</main>

          <Footer />

          <MotionToggle />
        </MotionProvider>
      </body>
    </html>
  );
}
