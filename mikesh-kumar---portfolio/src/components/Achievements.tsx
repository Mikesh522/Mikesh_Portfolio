import { motion } from "framer-motion";
import resumeData from "@/data/resume.json";
import { Trophy, TrendingUp, ShieldCheck, Zap, Code, Bug } from "lucide-react";
import { useEffect, useState } from "react";

const icons: Record<string, any> = {
  "Reduced Inter-service Latency": Zap,
  "Improved Deployment Speed": TrendingUp,
  "Reduced Unauthorized Access": ShieldCheck,
  "Reduced Technical Debt": Code,
  "Reduced System Crashes": Bug,
  "Test Coverage": ShieldCheck,
  "Reduced Post-production Bugs": Bug,
  "Improved Developer Onboarding": Code,
  "Boosted Revenue": TrendingUp,
  "Reduced API Response Times": Zap,
  "Improved Communication Speed": Zap,
};

function Counter({ value }: { value: string }) {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/\d/g, "");

  useEffect(() => {
    let start = 0;
    const end = numericValue;
    if (start === end) return;

    const duration = 2000;
    const incrementTime = (duration / end) * 1.5;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [numericValue]);

  return (
    <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
      {count}{suffix}
    </span>
  );
}

export default function Achievements() {
  const { achievements } = resumeData;

  // Top 3 Impact (Hardcoded based on resume priority or just first 3)
  const topImpact = achievements.slice(0, 3);
  const otherAchievements = achievements.slice(3);

  return (
    <section id="achievements" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-600"
      >
        Key Achievements
      </motion.h2>

      {/* Top 3 Impact Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {topImpact.map((achievement, index) => {
          const Icon = icons[achievement.title] || Trophy;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative p-6 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 backdrop-blur-sm hover:border-yellow-500/50 transition-all duration-300 group"
            >
              <div className="absolute top-4 right-4 p-2 rounded-full bg-yellow-500/20 text-yellow-400 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-200 mb-2">{achievement.title}</h3>
              <div className="mb-2">
                <Counter value={achievement.metric} />
              </div>
              <p className="text-sm text-gray-400">{achievement.context}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Grid for the rest */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {otherAchievements.map((achievement, index) => {
          const Icon = icons[achievement.title] || Trophy;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-gray-300">{achievement.title}</h4>
                <Icon className="w-4 h-4 text-gray-500" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{achievement.metric}</div>
              <p className="text-xs text-gray-500 line-clamp-2">{achievement.context}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
