import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, AlertTriangle } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import InfoCard from "@/components/InfoCard";
import { useEmergency } from "@/context/EmergencyContext";

const EmergencyReportScreen = () => {
  const navigate = useNavigate();
  const { patient, setReport } = useEmergency();

  const [form, setForm] = useState({
    injuryType: "",
    condition: "",
    bloodPressure: "",
    pulseRate: "",
    oxygenLevel: "",
    notes: "",
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isValid = form.injuryType && form.condition && form.bloodPressure && form.pulseRate && form.oxygenLevel;

  const handleSubmit = () => {
    setReport(form);
    navigate("/hospitals");
  };

  const fields = [
    { key: "injuryType", label: "Injury Type", placeholder: "e.g., Head Trauma, Fracture" },
    { key: "condition", label: "Patient Condition", placeholder: "e.g., Unconscious, Stable" },
    { key: "bloodPressure", label: "Blood Pressure", placeholder: "e.g., 90/60" },
    { key: "pulseRate", label: "Pulse Rate (BPM)", placeholder: "e.g., 110" },
    { key: "oxygenLevel", label: "Oxygen Level (%)", placeholder: "e.g., 88" },
    { key: "notes", label: "Additional Notes", placeholder: "Any other observations...", multiline: true },
  ];

  return (
    <MobileLayout title="Emergency Report">
      <div className="p-5 space-y-4">
        {patient && (
          <InfoCard>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-emergency-amber" />
              <span className="text-sm font-semibold text-foreground">Patient: {patient.name}</span>
              <span className="text-xs text-muted-foreground ml-auto">{patient.bloodGroup}</span>
            </div>
          </InfoCard>
        )}

        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Injury Details</p>

        <div className="space-y-3">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{f.label}</label>
              {(f as any).multiline ? (
                <textarea
                  value={(form as any)[f.key]}
                  onChange={(e) => updateField(f.key, e.target.value)}
                  placeholder={f.placeholder}
                  rows={3}
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              ) : (
                <input
                  type="text"
                  value={(form as any)[f.key]}
                  onChange={(e) => updateField(f.key, e.target.value)}
                  placeholder={f.placeholder}
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              )}
            </div>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          disabled={!isValid}
          className="w-full py-4 rounded-xl emergency-gradient text-primary-foreground font-bold text-base disabled:opacity-40 flex items-center justify-center gap-2 mt-2"
        >
          <FileText className="w-5 h-5" />
          Find Best Hospital
        </motion.button>
      </div>
    </MobileLayout>
  );
};

export default EmergencyReportScreen;
