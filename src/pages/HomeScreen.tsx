import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { QrCode, FileText, Building2, AlertTriangle, Activity, Shield } from "lucide-react";
import EmergencyButton from "@/components/EmergencyButton";

const HomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto">
      <div className="h-2 bg-emergency-dark" />

      {/* Header */}
      <header className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl emergency-gradient flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-foreground tracking-tight">LifeLink Responder</h1>
            <p className="text-xs text-muted-foreground">Emergency Response System</p>
          </div>
        </div>
      </header>

      {/* Status bar */}
      <div className="mx-5 mb-5 rounded-xl bg-card border border-border p-3 flex items-center gap-3">
        <div className="status-dot bg-emergency-green" />
        <span className="text-sm text-foreground font-medium">System Active</span>
        <span className="text-xs text-muted-foreground ml-auto mono">Unit A-42</span>
      </div>

      {/* Main actions */}
      <div className="px-5 flex-1">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Quick Actions</p>

        <motion.div
          className="grid gap-3"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.07 } },
          }}
        >
          {[
            {
              icon: <QrCode className="w-7 h-7" />,
              label: "Scan Patient QR",
              sublabel: "Scan health QR code",
              variant: "red" as const,
              path: "/scan",
              pulse: true,
            },
            {
              icon: <FileText className="w-6 h-6" />,
              label: "Create Emergency Report",
              sublabel: "Fill injury details",
              variant: "surface" as const,
              path: "/report",
            },
            {
              icon: <Building2 className="w-6 h-6" />,
              label: "Find Hospital",
              sublabel: "AI-powered suggestions",
              variant: "surface" as const,
              path: "/hospitals",
            },
            {
              icon: <AlertTriangle className="w-6 h-6" />,
              label: "Send Emergency Alert",
              sublabel: "Notify selected hospital",
              variant: "blue" as const,
              path: "/send",
            },
          ].map((item, i) => (
            <motion.div
              key={item.path}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <EmergencyButton
                icon={item.icon}
                label={item.label}
                sublabel={item.sublabel}
                variant={item.variant}
                onClick={() => navigate(item.path)}
                pulse={item.pulse}
                className="w-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom status */}
      <div className="px-5 py-4 mt-4">
        <div className="rounded-xl bg-card border border-border p-3 flex items-center gap-3">
          <Activity className="w-4 h-4 text-emergency-blue" />
          <span className="text-xs text-muted-foreground">GPS Active • Location tracking enabled</span>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
