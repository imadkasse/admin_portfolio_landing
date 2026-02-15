import { motion } from "framer-motion";
import { Check, Zap, Sparkles, Crown } from "lucide-react";
import { cn } from "../lib/utils";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  version: "1" | "2" | "3";
  icon: "developer" | "creator" | "professional";
}

export function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted = false,
  version,
  icon,
}: PricingCardProps) {
  const IconComponent = {
    developer: Zap,
    creator: Sparkles,
    professional: Crown,
  }[icon];

  const cardStyles = {
    "1": {
      base: "bg-white border-gray-200",
      highlighted: "bg-blue-50 border-blue-500 ring-2 ring-blue-500",
      button: highlighted
        ? "bg-blue-600 text-white hover:bg-blue-700"
        : "bg-gray-900 text-white hover:bg-gray-800",
      check: "text-blue-600",
      iconBg: highlighted ? "bg-blue-100" : "bg-gray-100",
      iconColor: highlighted ? "text-blue-600" : "text-gray-600",
    },
    "2": {
      base: "bg-slate-900/50 border-violet-500/20 backdrop-blur-sm",
      highlighted: "bg-gradient-to-b from-violet-950/50 to-slate-900/50 border-violet-500/50 ring-2 ring-violet-500/50",
      button: highlighted
        ? "bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:from-violet-500 hover:to-cyan-500"
        : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700",
      check: "text-violet-400",
      iconBg: highlighted ? "bg-violet-500/20" : "bg-slate-800",
      iconColor: highlighted ? "text-violet-400" : "text-slate-400",
    },
    "3": {
      base: "bg-purple-950/50 border-purple-800/50",
      highlighted: "bg-gradient-to-b from-pink-950/50 to-purple-950/50 border-pink-500/50 ring-2 ring-pink-500/50",
      button: highlighted
        ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-400 hover:to-purple-400"
        : "bg-purple-900/50 text-white hover:bg-purple-800/50",
      check: "text-pink-400",
      iconBg: highlighted ? "bg-pink-500/20" : "bg-purple-900/50",
      iconColor: highlighted ? "text-pink-400" : "text-purple-300",
    },
  };

  const textStyles = {
    "1": {
      name: "text-gray-900",
      price: "text-gray-900",
      period: "text-gray-500",
      description: "text-gray-600",
      feature: "text-gray-600",
    },
    "2": {
      name: "text-white",
      price: "text-white",
      period: "text-slate-400",
      description: "text-slate-400",
      feature: "text-slate-400",
    },
    "3": {
      name: "text-white",
      price: "text-white",
      period: "text-purple-300",
      description: "text-purple-200/70",
      feature: "text-purple-200/70",
    },
  };

  const styles = cardStyles[version];
  const textStyle = textStyles[version];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className={cn(
        "relative rounded-2xl border p-8 transition-all duration-300",
        styles.base,
        highlighted && styles.highlighted
      )}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className={cn(
            "px-4 py-1 rounded-full text-xs font-semibold",
            version === "1" ? "bg-blue-600 text-white" :
            version === "2" ? "bg-gradient-to-r from-violet-500 to-cyan-500 text-white" :
            "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
          )}>
            Most Popular
          </span>
        </div>
      )}

      <div className="flex items-center space-x-3 mb-6">
        <div className={cn("p-3 rounded-xl", styles.iconBg)}>
          <IconComponent className={cn("h-6 w-6", styles.iconColor)} />
        </div>
        <h3 className={cn("text-xl font-bold", textStyle.name)}>
          {name}
        </h3>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline">
          <span className={cn("text-4xl font-bold", textStyle.price)}>
            {price}
          </span>
          <span className={cn("ml-2", textStyle.period)}>
            {period}
          </span>
        </div>
        <p className={cn("mt-2 text-sm", textStyle.description)}>
          {description}
        </p>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <Check className={cn("h-5 w-5 mt-0.5 flex-shrink-0", styles.check)} />
            <span className={cn("text-sm", textStyle.feature)}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <button
        className={cn(
          "w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200",
          styles.button
        )}
      >
        Get Started
      </button>
    </motion.div>
  );
}