import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, MapPin, Bed, Stethoscope, Star, Clock, Phone, Send } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import InfoCard from "@/components/InfoCard";
import StatusBadge from "@/components/StatusBadge";
import { useEmergency } from "@/context/EmergencyContext";
import { mockHospitals } from "@/data/mockData";

const HospitalSuggestionScreen = () => {
  const navigate = useNavigate();
  const { selectedHospital, setSelectedHospital } = useEmergency();

  const handleSelect = (hospital: typeof mockHospitals[0]) => {
    setSelectedHospital(hospital);
  };

  return (
    <MobileLayout title="Recommended Hospitals">
      <div className="p-5 space-y-4">
        <div className="flex items-center gap-2">
          <div className="status-dot bg-emergency-blue" />
          <span className="text-sm font-medium text-foreground">AI-Ranked by suitability</span>
        </div>

        <motion.div
          className="space-y-3"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {mockHospitals.map((h, i) => (
            <motion.div
              key={h.id}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            >
              <InfoCard
                variant={selectedHospital?.id === h.id ? "success" : "default"}
                className={selectedHospital?.id === h.id ? "ring-2 ring-emergency-green" : ""}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-sm font-bold text-foreground">
                        #{i + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground text-sm">{h.name}</h3>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Star className="w-3 h-3 text-emergency-amber fill-emergency-amber" />
                          <span className="text-xs text-muted-foreground">{h.rating}</span>
                        </div>
                      </div>
                    </div>
                    <StatusBadge label={h.beds.includes("Available") ? "Available" : "Full"} variant={h.beds.includes("Available") ? "green" : "red"} />
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" /> {h.distance}
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" /> ETA: {h.eta}
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Bed className="w-3.5 h-3.5" /> {h.beds}
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Stethoscope className="w-3.5 h-3.5" /> {h.specialization}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={`tel:${h.phone}`}
                      className="flex-1 py-2.5 rounded-lg bg-secondary text-foreground text-xs font-semibold flex items-center justify-center gap-1.5 active:brightness-90"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call
                    </a>
                    <button
                      onClick={() => handleSelect(h)}
                      className={`flex-1 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 active:brightness-90 ${
                        selectedHospital?.id === h.id
                          ? "bg-emergency-green text-primary-foreground"
                          : "emergency-gradient text-primary-foreground"
                      }`}
                    >
                      {selectedHospital?.id === h.id ? "Selected ✓" : "Select"}
                    </button>
                  </div>
                </div>
              </InfoCard>
            </motion.div>
          ))}
        </motion.div>

        {selectedHospital && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/send")}
            className="w-full py-4 rounded-xl emergency-gradient-blue text-accent-foreground font-bold text-base flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Send Emergency Report
          </motion.button>
        )}
      </div>
    </MobileLayout>
  );
};

export default HospitalSuggestionScreen;
