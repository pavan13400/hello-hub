import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Send, CheckCircle2, User, Heart, AlertTriangle, Building2, Clock } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import InfoCard from "@/components/InfoCard";
import StatusBadge from "@/components/StatusBadge";
import { useEmergency } from "@/context/EmergencyContext";

const SendReportScreen = () => {
  const navigate = useNavigate();
  const { patient, report, selectedHospital, resetAll } = useEmergency();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSend = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 2000);
  };

  const handleNewEmergency = () => {
    resetAll();
    navigate("/");
  };

  if (sent) {
    return (
      <MobileLayout title="Report Sent" showBack={false}>
        <div className="p-5 flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <div className="w-20 h-20 rounded-full bg-emergency-green/20 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-emergency-green" />
            </div>
          </motion.div>

          <div>
            <h2 className="text-xl font-bold text-foreground mb-2">Emergency Report Sent!</h2>
            <p className="text-sm text-muted-foreground">
              {selectedHospital?.name} has been notified and is preparing for arrival.
            </p>
          </div>

          <InfoCard className="w-full text-left">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-emergency-blue" />
              <span className="text-foreground font-medium">ETA: {selectedHospital?.eta || "12 min"}</span>
            </div>
          </InfoCard>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleNewEmergency}
            className="w-full py-4 rounded-xl bg-secondary text-foreground font-bold text-base"
          >
            New Emergency
          </motion.button>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout title="Emergency Report">
      <div className="p-5 space-y-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Report Preview</p>

        {/* Patient Info */}
        {patient && (
          <InfoCard variant="emergency">
            <div className="flex items-center gap-2 mb-3">
              <User className="w-4 h-4 text-emergency-red" />
              <span className="text-xs font-semibold text-muted-foreground uppercase">Patient Information</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Name</p>
                <p className="font-semibold text-foreground">{patient.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Age</p>
                <p className="font-semibold text-foreground">{patient.age}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Blood Group</p>
                <p className="font-semibold text-foreground">{patient.bloodGroup}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Allergies</p>
                <p className="font-semibold text-foreground">{patient.allergies.join(", ")}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-muted-foreground">Medical History</p>
                <p className="font-semibold text-foreground">{patient.medicalHistory.join(", ")}</p>
              </div>
            </div>
          </InfoCard>
        )}

        {/* Emergency Condition */}
        {report && (
          <InfoCard>
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-emergency-amber" />
              <span className="text-xs font-semibold text-muted-foreground uppercase">Emergency Condition</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Injury</span>
                <span className="font-semibold text-foreground">{report.injuryType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Condition</span>
                <span className="font-semibold text-foreground">{report.condition}</span>
              </div>
              <div className="h-px bg-border" />
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">BP</p>
                  <p className="font-bold text-foreground mono">{report.bloodPressure}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Pulse</p>
                  <p className="font-bold text-foreground mono">{report.pulseRate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">O₂</p>
                  <p className="font-bold text-foreground mono">{report.oxygenLevel}%</p>
                </div>
              </div>
              {report.notes && (
                <>
                  <div className="h-px bg-border" />
                  <p className="text-xs text-muted-foreground">{report.notes}</p>
                </>
              )}
            </div>
          </InfoCard>
        )}

        {/* Hospital */}
        {selectedHospital && (
          <InfoCard variant="success">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-4 h-4 text-emergency-green" />
              <span className="text-xs font-semibold text-muted-foreground uppercase">Sending To</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-foreground text-sm">{selectedHospital.name}</p>
                <p className="text-xs text-muted-foreground">ETA: {selectedHospital.eta}</p>
              </div>
              <StatusBadge label="Ready" variant="green" />
            </div>
          </InfoCard>
        )}

        {/* Missing data warnings */}
        {(!patient || !report || !selectedHospital) && (
          <InfoCard>
            <p className="text-sm text-emergency-amber font-medium">⚠ Missing data:</p>
            <ul className="text-xs text-muted-foreground mt-1 space-y-1">
              {!patient && <li>• Patient QR not scanned</li>}
              {!report && <li>• Emergency report not filled</li>}
              {!selectedHospital && <li>• Hospital not selected</li>}
            </ul>
          </InfoCard>
        )}

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSend}
          disabled={sending || (!patient && !report)}
          className="w-full py-4 rounded-xl emergency-gradient text-primary-foreground font-bold text-base disabled:opacity-40 flex items-center justify-center gap-2"
        >
          {sending ? (
            <>
              <motion.div
                className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Send Emergency Report
            </>
          )}
        </motion.button>
      </div>
    </MobileLayout>
  );
};

export default SendReportScreen;
