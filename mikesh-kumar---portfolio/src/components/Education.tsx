import { motion } from "framer-motion";
import resumeData from "@/data/resume.json";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
  const { education } = resumeData;

  return (
    <section id="education" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 text-center"
      >
        Education
      </motion.h2>

      <div className="flex flex-col items-center gap-8">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative p-8 rounded-3xl bg-white/5 border border-white/10 w-full max-w-3xl hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
              <div className="p-4 rounded-full bg-cyan-500/20 text-cyan-400">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{edu.institution}</h3>
                <p className="text-lg text-cyan-300 font-medium mb-1">{edu.studyType}</p>
                <p className="text-gray-400 mb-4">{edu.area}</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 border border-white/5 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>{edu.startDate} - {edu.endDate}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
