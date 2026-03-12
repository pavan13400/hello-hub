import { Hospital } from "@/context/EmergencyContext";

export const mockHospitals: Hospital[] = [
  {
    id: "1",
    name: "Apollo Emergency Hospital",
    distance: "3.2 km",
    beds: "Available (4)",
    specialization: "Trauma Care",
    rating: 4.8,
    eta: "8 min",
    phone: "+91-9876543210",
  },
  {
    id: "2",
    name: "City General Hospital",
    distance: "5.1 km",
    beds: "Available (2)",
    specialization: "Multi-Specialty",
    rating: 4.5,
    eta: "12 min",
    phone: "+91-9876543211",
  },
  {
    id: "3",
    name: "St. Mary's Trauma Center",
    distance: "7.8 km",
    beds: "Available (8)",
    specialization: "Neuro & Trauma",
    rating: 4.9,
    eta: "18 min",
    phone: "+91-9876543212",
  },
];

export const sampleQRData = {
  name: "John Doe",
  age: 35,
  bloodGroup: "O+",
  allergies: ["Penicillin"],
  medicalHistory: ["Diabetes"],
  emergencyContact: "9876543210",
};
