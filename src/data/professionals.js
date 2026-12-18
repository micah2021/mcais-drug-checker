const demoProfessionals = [
  {
    id: 1,
    name: "Demo Pharmacist",
    role: "pharmacist",
    specialty: "General pharmacy · Drug interactions · Prescription review",
    location: "Lagos, Nigeria",
    whatsapp: "",
    available: true,
    verified: true,
    plan: "pro",
    rating: 4.9,
    reviews: 47,
    avatar: "P",
    color: "#059669",
  },
];

let configuredProfessionals = demoProfessionals;

if (process.env.REACT_APP_PROFESSIONALS) {
  try {
    configuredProfessionals = JSON.parse(process.env.REACT_APP_PROFESSIONALS);
  } catch {
    configuredProfessionals = demoProfessionals;
  }
}

export const PROFESSIONALS = configuredProfessionals;
