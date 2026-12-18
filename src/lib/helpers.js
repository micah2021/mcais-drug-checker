export const C = {
  navy: "#0A1628", blue: "#1A56DB", lBlue: "#EFF6FF", white: "#FFFFFF",
  gray: "#F8FAFC", border: "#E2E8F0", text: "#0F172A", muted: "#64748B",
  green: "#059669", amber: "#D97706", red: "#DC2626",
};

export function sevColor(severity) {
  if (severity === "Severe") return { bg: "#FEF2F2", border: C.red, text: "#7F1D1D", badge: C.red };
  if (severity === "Moderate") return { bg: "#FFFBEB", border: C.amber, text: "#78350F", badge: C.amber };
  if (severity === "Low") return { bg: "#F0FDF4", border: C.green, text: "#14532D", badge: C.green };
  return { bg: C.lBlue, border: C.blue, text: "#1E3A8A", badge: C.blue };
}

export function sevIcon(severity) {
  if (severity === "Severe") return "🔴";
  if (severity === "Moderate") return "🟠";
  if (severity === "Low") return "🟢";
  return "✅";
}

export function waUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function ts() {
  return new Date().toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });
}
