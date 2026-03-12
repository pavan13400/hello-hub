import React, { createContext, useContext, useState, ReactNode } from "react";

export interface PatientData {
  name: string;
  age: number;
  bloodGroup: string;
  allergies: string[];
  medicalHistory: string[];
  emergencyContact: string;
}

export interface EmergencyReport {
  injuryType: string;
  condition: string;
  bloodPressure: string;
  pulseRate: string;
  oxygenLevel: string;
  notes: string;
}

export interface Hospital {
  id: string;
  name: string;
  distance: string;
  beds: string;
  specialization: string;
  rating: number;
  eta: string;
  phone: string;
}

interface EmergencyContextType {
  patient: PatientData | null;
  setPatient: (p: PatientData | null) => void;
  report: EmergencyReport | null;
  setReport: (r: EmergencyReport | null) => void;
  selectedHospital: Hospital | null;
  setSelectedHospital: (h: Hospital | null) => void;
  resetAll: () => void;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export const EmergencyProvider = ({ children }: { children: ReactNode }) => {
  const [patient, setPatient] = useState<PatientData | null>(null);
  const [report, setReport] = useState<EmergencyReport | null>(null);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);

  const resetAll = () => {
    setPatient(null);
    setReport(null);
    setSelectedHospital(null);
  };

  return (
    <EmergencyContext.Provider value={{ patient, setPatient, report, setReport, selectedHospital, setSelectedHospital, resetAll }}>
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => {
  const ctx = useContext(EmergencyContext);
  if (!ctx) throw new Error("useEmergency must be inside EmergencyProvider");
  return ctx;
};
