import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import PrintResume from "@/components/PrintResume";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <PrintResume />
      <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden print:hidden">
        <AnimatePresence mode="wait">
          {loading && <SplashScreen key="splash" onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        {!loading && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <AnimatedBackground />
            <Navbar />
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24 pb-24 pt-20">
              <Hero />
              <Achievements />
              <Experience />
              <Projects />
              <Skills />
              <Education />
              
              <footer className="text-center text-gray-500 text-sm py-12 border-t border-white/10 mt-24">
                <p>&copy; {new Date().getFullYear()} Mikesh Kumar. All rights reserved.</p>
                <p className="mt-2">Built with React, Tailwind, and Framer Motion.</p>
              </footer>
            </div>
          </motion.main>
        )}
      </div>
    </>
  );
}
