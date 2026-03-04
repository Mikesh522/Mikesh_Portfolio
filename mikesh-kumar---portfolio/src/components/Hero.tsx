import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Linkedin, Mail, Github } from "lucide-react";
import resumeData from "@/data/resume.json";

export default function Hero() {
  const { basics } = resumeData;

  const handleDownload = () => {
    // In a real app, this would generate a PDF.
    // For now, we'll just print the window or show a message.
    window.print();
  };

  const scrollToExperience = () => {
    const element = document.getElementById("experience");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-[-1] bg-gradient-to-b from-transparent via-black/50 to-black pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-4 inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-mono text-cyan-400"
      >
        Available for Opportunities
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6"
      >
        {basics.name}
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-2xl md:text-3xl text-gray-400 font-light mb-8"
      >
        {basics.label}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="max-w-2xl text-lg text-gray-300 leading-relaxed mb-10"
      >
        {basics.summary}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        className="flex flex-col sm:flex-row gap-4 items-center"
      >
        <Button size="lg" className="bg-white text-black hover:bg-gray-200 transition-all font-semibold px-8 py-6 text-lg rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]" onClick={scrollToExperience}>
          View Experience <ArrowDown className="ml-2 h-5 w-5" />
        </Button>
        <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-6 text-lg rounded-full" onClick={handleDownload}>
          Download Resume <Download className="ml-2 h-5 w-5" />
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-0 right-0 flex justify-center gap-6 text-gray-400"
      >
        <a href={`mailto:${basics.email}`} className="hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
          <Mail className="h-6 w-6" />
        </a>
        {basics.profiles.find((p) => p.network === "LinkedIn") && (
          <a
            href={basics.profiles.find((p) => p.network === "LinkedIn")?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
          >
            <Linkedin className="h-6 w-6" />
          </a>
        )}
        {basics.profiles.find((p) => p.network === "GitHub") && (
          <a
            href={basics.profiles.find((p) => p.network === "GitHub")?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
          >
            <Github className="h-6 w-6" />
          </a>
        )}
      </motion.div>
    </section>
  );
}
