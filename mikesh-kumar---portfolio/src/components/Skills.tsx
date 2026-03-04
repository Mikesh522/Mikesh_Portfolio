import { motion } from "framer-motion";
import resumeData from "@/data/resume.json";
import { Code, Database, Server, Cloud, Terminal, Shield, Cpu, Box } from "lucide-react";

const iconMap: Record<string, any> = {
  "Programming Languages": Code,
  "Frameworks": Box,
  "Databases & ORM": Database,
  "Messaging & APIs": Server,
  "DevOps & Cloud": Cloud,
  "Testing & Quality": Shield,
  "API Documentation": Terminal,
  "Concepts": Cpu,
};

export default function Skills() {
  const { skills } = resumeData;

  return (
    <section id="skills" className="py-20 px-4 md:px-8 max-w-7xl mx-auto bg-black/20">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-rose-600 text-center"
      >
        Technical Arsenal
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skillGroup, index) => {
          const Icon = iconMap[skillGroup.name] || Code;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/50 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-200">{skillGroup.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillGroup.keywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-medium text-gray-300 bg-black/40 rounded-full border border-white/5 hover:border-pink-500/30 hover:text-pink-300 transition-colors cursor-default"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
