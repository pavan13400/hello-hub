import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  label: string;
  variant?: "red" | "blue" | "green" | "amber";
}

const variants = {
  red: "bg-emergency-red/15 text-emergency-red",
  blue: "bg-emergency-blue/15 text-emergency-blue",
  green: "bg-emergency-green/15 text-emergency-green",
  amber: "bg-emergency-amber/15 text-emergency-amber",
};

const StatusBadge = ({ label, variant = "red" }: StatusBadgeProps) => (
  <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold", variants[variant])}>{label}</span>
);

export default StatusBadge;
