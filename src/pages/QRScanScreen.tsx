import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { QrCode, Camera, User, Droplets, AlertCircle, Phone, Heart } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import InfoCard from "@/components/InfoCard";
import StatusBadge from "@/components/StatusBadge";
import { useEmergency } from "@/context/EmergencyContext";
import { sampleQRData } from "@/data/mockData";

const QRScanScreen = () => {
  const navigate = useNavigate();
  const { patient, setPatient } = useEmergency();
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setPatient(sampleQRData);
      setScanning(false);
    }, 1500);
  };

  return (
    <MobileLayout title="Scan Patient QR">
      <div className="p-5 space-y-4">
        {!patient ? (
          <>
            {/* Scanner area */}
            <motion.div
              className="aspect-square rounded-2xl bg-emergency-dark border-2 border-dashed border-border flex flex-col items-center justify-center gap-4 relative overflow-hidden"
              animate={scanning ? { borderColor: "hsl(0, 84%, 60%)" } : {}}
            >
              {scanning ? (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-48 h-48 border-2 border-emergency-red rounded-xl relative">
                    <motion.div
                      className="absolute left-0 right-0 h-0.5 bg-emergency-red"
                      animate={{ top: ["0%", "100%", "0%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                  <p className="absolute bottom-8 text-sm text-muted-foreground">Scanning...</p>
                </motion.div>
              ) : (
                <>
                  <Camera className="w-16 h-16 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground text-center px-8">
                    Position the Health QR code within the camera frame
                  </p>
                </>
              )}
            </motion.div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleScan}
              disabled={scanning}
              className="w-full py-4 rounded-xl emergency-gradient text-primary-foreground font-bold text-base disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <QrCode className="w-5 h-5" />
              {scanning ? "Scanning..." : "Simulate QR Scan"}
            </motion.button>
          </>
        ) : (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="status-dot bg-emergency-green" />
              <span className="text-sm font-semibold text-emergency-green">Patient Data Retrieved</span>
            </div>

            <InfoCard variant="emergency">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground">{patient.name}</h2>
                    <p className="text-sm text-muted-foreground">Age: {patient.age}</p>
                  </div>
                  <StatusBadge label={patient.bloodGroup} variant="red" />
                </div>

                <div className="h-px bg-border" />

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-start gap-2">
                    <Droplets className="w-4 h-4 text-emergency-red mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground">Blood Group</p>
                      <p className="text-sm font-semibold text-foreground">{patient.bloodGroup}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-emergency-amber mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground">Allergies</p>
                      <p className="text-sm font-semibold text-foreground">{patient.allergies.join(", ")}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Heart className="w-4 h-4 text-emergency-blue mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground">Medical History</p>
                      <p className="text-sm font-semibold text-foreground">{patient.medicalHistory.join(", ")}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Phone className="w-4 h-4 text-emergency-green mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground">Emergency Contact</p>
                      <p className="text-sm font-semibold text-foreground mono">{patient.emergencyContact}</p>
                    </div>
                  </div>
                </div>
              </div>
            </InfoCard>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/report")}
              className="w-full py-4 rounded-xl emergency-gradient text-primary-foreground font-bold text-base flex items-center justify-center gap-2"
            >
              Generate Emergency Report
            </motion.button>
          </motion.div>
        )}
      </div>
    </MobileLayout>
  );
};

export default QRScanScreen;
