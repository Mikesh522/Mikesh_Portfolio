import { motion } from "framer-motion";
import { useState } from "react";
import resumeData from "@/data/resume.json";
import { ChevronDown, Calendar, MapPin, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Experience() {
  const { work } = resumeData;
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-20 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
      >
        Experience
      </motion.h2>

      <div className="space-y-8 relative">
        {/* Vertical Line for Desktop */}
        <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 to-purple-500/50" />

        {work.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-0 md:pl-20 group"
          >
            {/* Timeline Dot */}
            <div className="hidden md:flex absolute left-[29px] top-6 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] z-10 border-2 border-black group-hover:scale-125 transition-transform duration-300" />

            <div
              className={cn(
                "bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-blue-500/30 hover:bg-white/10",
                expandedIndex === index ? "shadow-[0_0_30px_rgba(59,130,246,0.15)]" : ""
              )}
            >
              <div
                className="p-6 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                    {job.position}
                    <span className="text-blue-400 text-sm font-normal px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                      {job.name}
                    </span>
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400 mt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> {job.startDate} - {job.endDate}
                    </span>
                    {/* Location could be added if present in JSON */}
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-6 h-6 text-gray-500" />
                </motion.div>
              </div>

              <motion.div
                initial={false}
                animate={{ height: expandedIndex === index ? "auto" : 0, opacity: expandedIndex === index ? 1 : 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="p-6 pt-0 border-t border-white/5">
                  <ul className="space-y-3 mt-4">
                    {job.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                        <span>
                          {highlight.split(/(\d+%|\d+k\+)/).map((part, idx) => 
                            /(\d+%|\d+k\+)/.test(part) ? 
                              <span key={idx} className="text-cyan-300 font-bold drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">{part}</span> : 
                              part
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
