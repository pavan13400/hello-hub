import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InfoCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "emergency" | "success";
}

const variantStyles = {
  default: "bg-card border-border",
  emergency: "bg-card border-emergency-red/30",
  success: "bg-card border-emergency-green/30",
};

const InfoCard = ({ children, className, variant = "default" }: InfoCardProps) => {
  return (
    <div className={cn("rounded-xl border p-4 shadow-[var(--shadow-card)]", variantStyles[variant], className)}>
      {children}
    </div>
  );
};

export default InfoCard;
