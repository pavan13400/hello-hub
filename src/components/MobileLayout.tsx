import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ReactNode } from "react";

interface MobileLayoutProps {
  children: ReactNode;
  title: string;
  showBack?: boolean;
  rightAction?: ReactNode;
}

const MobileLayout = ({ children, title, showBack = true, rightAction }: MobileLayoutProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto">
      {/* Status bar area */}
      <div className="h-2 bg-emergency-dark" />
      
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
        <div className="flex items-center gap-3">
          {showBack && (
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-lg active:bg-secondary transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
          )}
          <h1 className="text-lg font-bold text-foreground truncate">{title}</h1>
        </div>
        {rightAction && <div>{rightAction}</div>}
      </header>

      {/* Content */}
      <motion.main
        className="flex-1 overflow-y-auto"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.main>
    </div>
  );
};

export default MobileLayout;
