import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "../lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  version: "1" | "2" | "3";
  index?: number;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  version,
  index = 0,
}: FeatureCardProps) {
  const cardStyles = {
    "1": {
      base: "bg-white border-gray-200 hover:border-blue-300",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      title: "text-gray-900",
      description: "text-gray-600",
    },
    "2": {
      base: "bg-slate-900/50 border-violet-500/20 hover:border-violet-500/50 backdrop-blur-sm",
      iconBg: "bg-violet-500/20",
      iconColor: "text-violet-400",
      title: "text-white",
      description: "text-slate-400",
    },
    "3": {
      base: "bg-purple-950/30 border-purple-800/30 hover:border-pink-500/50",
      iconBg: "bg-pink-500/20",
      iconColor: "text-pink-400",
      title: "text-white",
      description: "text-purple-200/70",
    },
  };

  const styles = cardStyles[version];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={cn(
        "relative p-6 rounded-2xl border transition-all duration-300 group",
        styles.base
      )}
    >
      <div className={cn(
        "inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-transform group-hover:scale-110",
        styles.iconBg
      )}>
        <Icon className={cn("h-6 w-6", styles.iconColor)} />
      </div>
      
      <h3 className={cn("text-lg font-semibold mb-2", styles.title)}>
        {title}
      </h3>
      
      <p className={cn("text-sm leading-relaxed", styles.description)}>
        {description}
      </p>
    </motion.div>
  );
}