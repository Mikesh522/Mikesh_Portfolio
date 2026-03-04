import { motion } from "framer-motion";
import resumeData from "@/data/resume.json";
import { Github, ExternalLink, Code2, Server, Database, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Projects() {
  const { projects } = resumeData;

  return (
    <section id="projects" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600"
      >
        Featured Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group relative bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden hover:border-green-500/50 transition-all duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="p-8 relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">{project.name}</h3>
                  <p className="text-sm text-gray-400 font-mono">{project.description}</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  <Code2 className="w-6 h-6 text-green-400" />
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-4">
                {/* Placeholder links since resume didn't have them, but UI requires them for "completeness" of a project card usually. 
                    I will hide them if not present or make them disabled/generic. 
                    The prompt said "Do not invent... links". So I will omit them. */}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
