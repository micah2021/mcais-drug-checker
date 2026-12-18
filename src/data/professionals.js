const demoProfessionals = [
  {
    id: 1,
    name: "Pharm. Rikum Bamaiyi",
    role: "pharmacist",
    specialty: "General pharmacy · Drug interactions · Prescription review",
    location: "Pala-Dan, Zaria, Kaduna State",
    whatsapp: "2348119389385",
    available: true,
    verified: true,
    plan: "pro",
    rating: 4.9,
    reviews: 47,
    avatar: "RB",
    color: "#059669",
  },
  {
    id: 2,
    name: "KaManasseh Munang",
    role: "doctor",
    specialty: "General medicine · Malaria · Diabetes · Hypertension",
    location: "Military Hospital, Daura, Katsina State",
    whatsapp: "2349064815363",
    available: true,
    verified: true,
    plan: "pro",
    rating: 4.8,
    reviews: 31,
    avatar: "KM",
    color: "#1A56DB",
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
