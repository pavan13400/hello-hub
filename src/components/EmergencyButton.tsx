import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmergencyButtonProps {
  icon: ReactNode;
  label: string;
  sublabel?: string;
  onClick: () => void;
  variant?: "red" | "blue" | "green" | "amber" | "surface";
  size?: "lg" | "md";
  className?: string;
  pulse?: boolean;
}

const variantStyles = {
  red: "emergency-gradient text-primary-foreground shadow-[var(--shadow-glow-red)]",
  blue: "emergency-gradient-blue text-accent-foreground shadow-[var(--shadow-glow-blue)]",
  green: "bg-emergency-green text-primary-foreground",
  amber: "bg-emergency-amber text-primary-foreground",
  surface: "bg-card border border-border text-foreground hover:bg-emergency-surface-hover",
};

const EmergencyButton = ({
  icon,
  label,
  sublabel,
  onClick,
  variant = "surface",
  size = "lg",
  className,
  pulse = false,
}: EmergencyButtonProps) => {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "rounded-xl flex items-center gap-4 transition-all active:brightness-90",
        size === "lg" ? "p-5" : "p-4",
        variantStyles[variant],
        pulse && "pulse-emergency",
        className
      )}
    >
      <div className="flex-shrink-0">{icon}</div>
      <div className="text-left">
        <div className={cn("font-bold", size === "lg" ? "text-base" : "text-sm")}>{label}</div>
        {sublabel && <div className="text-xs opacity-75 mt-0.5">{sublabel}</div>}
      </div>
    </motion.button>
  );
};

export default EmergencyButton;
