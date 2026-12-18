export const LANGUAGES = [
  { code: "en", label: "English", short: "EN" },
  { code: "ha", label: "Hausa", short: "HA" },
  { code: "ig", label: "Igbo", short: "IG" },
  { code: "yo", label: "Yoruba", short: "YO" },
  { code: "pcm", label: "Pidgin", short: "PCM" },
];

const translations = {
  en: {
    signIn: "Sign in", signInSubscribe: "Sign in / Subscribe", getStarted: "Get Started Free",
    trusted: "TRUSTED BY NIGERIAN HEALTHCARE WORKERS", heroTitle: "Nigeria's first", aiPowered: "AI-powered",
    heroEnd: "drug safety platform", heroCopy: "Check drug interactions with Nigerian clinical context. Send drug photos to verified pharmacists on WhatsApp. Built for 220 million Nigerians.",
    startFree: "Start for free", seeProfessionals: "See professionals", why: "WHY NIGERIA DRUG CHECKER",
    builtFor: "Built for Nigerian healthcare", pricing: "PRICING", simplePricing: "Simple Nigerian pricing",
    protectTitle: "Start protecting Nigerian patients today", protectCopy: "Free to use. Works on any phone. Connects you to verified Nigerian professionals on WhatsApp in seconds.",
    getStartedFree: "Get started free", free: "Free", pro: "Pro", professional: "Professional",
    footerDisclaimer: "Not a substitute for professional medical advice.", footerConsult: "Always consult your pharmacist or doctor.",
    checker: "Drug Check", aiHealth: "AI Health", professionals: "Professionals", photo: "Photo", review: "Review",
    disclaimerTitle: "Medical disclaimer:", disclaimer: "this checker provides general information only, covers a limited database, and is not a diagnosis or substitute for professional advice. 'Not found' does not mean safe. Do not start or stop a medicine because of this result.",
    checkInteraction: "Check drug interaction", drug1: "Drug 1", drug2: "Drug 2", condition: "Patient condition (optional)", conditionPlaceholder: "e.g. malaria, TB, pregnant", yourName: "Your name (optional)", checkButton: "Check interaction", notFound: "Not in database", quickReference: "Quick reference - common Nigerian drug combinations",
    email: "Email address", createAccount: "Create account", fullName: "Full name", phone: "Phone number", choosePlan: "Choose plan", continuePayment: "Continue to payment", freeAccount: "Create free account",
  },
  ha: {
    signIn: "Shiga", signInSubscribe: "Shiga / Yi rijista", getStarted: "Fara Kyauta",
    trusted: "AMINCEWA MASU KULA DA LAFIYA NA NAJERIYA", heroTitle: "Na farko a Najeriya", aiPowered: "da AI",
    heroEnd: "dandalin aminci na magunguna", heroCopy: "Duba hulɗar magunguna da yanayin asibitin Najeriya. Aika hoton magani ga ƙwararrun masu aikin lafiya a WhatsApp.",
    startFree: "Fara kyauta", seeProfessionals: "Duba ƙwararru", why: "ME YA SA MAGANIN NAJERIYA",
    builtFor: "An gina don kula da lafiyar Najeriya", pricing: "FARASHI", simplePricing: "Farashi mai sauƙi na Najeriya",
    protectTitle: "Fara kare marasa lafiya a Najeriya", protectCopy: "Kyauta ne. Yana aiki a kowane waya. Ya haɗa ku kai tsaye da ƙwararrun Najeriya a WhatsApp.",
    getStartedFree: "Fara kyauta", free: "Kyauta", pro: "Pro", professional: "Kwararre",
    footerDisclaimer: "Ba madadin shawarar likita ko mai aikin pharmacy ba.", footerConsult: "Kullum ku tuntuɓi likita ko pharmacist.",
    checker: "Bincika Magani", aiHealth: "AI Lafiya", professionals: "Kwararru", photo: "Hoto", review: "Ra'ayi",
    disclaimerTitle: "Sanarwar likita:", disclaimer: "wannan dandalin ya ba da masaniya ne kawai kuma ƙayyadadden bayani ne. 'Ba a samo ba' ba yana nufin lafiya ba. Kada ka fara ko tsayar da magani saboda sakamakon nan.",
    checkInteraction: "Bincika hulɗar magunguna", drug1: "Magani na 1", drug2: "Magani na 2", condition: "Yanayin majinyaci (na zaɓi)", conditionPlaceholder: "misali: zazzabi, tarin fuka, ciki", yourName: "Sunan ku (na zaɓi)", checkButton: "Bincika hulɗa", notFound: "Ba a samu a bayanai ba", quickReference: "Saurin nazari - haɗin magunguna na Najeriya",
    email: "Adireshin imel", createAccount: "Ƙirƙiri asusu", fullName: "Cikakken suna", phone: "Lambar waya", choosePlan: "Zaɓi shirin", continuePayment: "Ci gaba zuwa biyan kuɗi", freeAccount: "Ƙirƙiri asusu kyauta",
  },
  ig: {
    signIn: "Banye", signInSubscribe: "Banye / Debanye aha", getStarted: "Malite n'efu",
    trusted: "NDI ỌRỤ AHỤIKE NIGERIA DERE NLEREANYA", heroTitle: "Nke mbụ na Naịjirịa", aiPowered: "n'iji AI",
    heroEnd: "nyocha nchekwa ọgwụ", heroCopy: "Lelee etinyere ọgwụ n'otu. Ziga foto ọgwụ ka ndị ọkachamara Nigeria nyochaa ya na WhatsApp.",
    startFree: "Malite n'efu", seeProfessionals: "Lee ndị ọkachamara", why: "IHE NWEERE MMA GỊ MAKÀ AKWỤKWỌ ỌGWỤ",
    builtFor: "E wuru maka ahụike Nigeria", pricing: "ỌNỤ ỌGỤGỤ", simplePricing: "Ọnụ ahịa dị mfe",
    protectTitle: "Malite ichebe ndị ọrịa Naịjirịa", protectCopy: "Enweghị ego. Ọ na-arụ ọrụ n'ekwentị ọ bụla. Ọ na-ejikọta gị na ndị ọkachamara Naịjirịa na WhatsApp.",
    getStartedFree: "Malite n'efu", free: "N'efu", pro: "Pro", professional: "Ọkachamara",
    footerDisclaimer: "Ọ bụghị ihe ga-anọchi ndụmọdụ onye ọkachamara.", footerConsult: "Kpọtụrụ pharmacist ma ọ bụ dọkịta mgbe niile.",
    checker: "Nyocha Ọgwụ", aiHealth: "AI Ahụike", professionals: "Ndị Ọkachamara", photo: "Foto", review: "Nlebanya",
    disclaimerTitle: "Ihe ịdọ aka ná ntị ahụike:", disclaimer: "ngwa a na-enye naanị ozi izugbe, nwee data dị oke. 'Ọnweghị n'ime databasse' apụtaghị na ọ dị mma. Egbula ịmalite ma ọ bụ kwụsị ọgwụ n'ihi nsonaazụ a.",
    checkInteraction: "Lelee nkwonkwo ọgwụ", drug1: "Ọgwụ 1", drug2: "Ọgwụ 2", condition: "Ọnọdụ onye ọrịa (nhọrọ)", conditionPlaceholder: "ọmụmaatụ: iba, ụkwara nta, ime", yourName: "Aha gị (nhọrọ)", checkButton: "Lelee nkwonkwo", notFound: "Ọnweghị n'ime database", quickReference: "Ntụaka ngwa ngwa - nkwonkwo ọgwụ Naịjirịa",
    email: "Adreesị email", createAccount: "Mepụta akaụntụ", fullName: "Aha zuru oke", phone: "Nọmba ekwentị", choosePlan: "Họrọ atụmatụ", continuePayment: "Gaa n'ihu na ịkwụ ụgwọ", freeAccount: "Mepụta akaụntụ n'efu",
  },
  yo: {
    signIn: "Wọlé", signInSubscribe: "Wọlé / Forukọsilẹ", getStarted: "Bẹrẹ Lọ́fẹ̀ẹ́",
    trusted: "Àwọn Òṣìṣẹ́ Ìlera Ní Nàìjíríà", heroTitle: "Àkọ́kọ́ ní Nàìjíríà", aiPowered: "pẹlu AI",
    heroEnd: "pẹpẹ ààbò oogun", heroCopy: "Ṣàyẹ̀wò ìdàpọ̀ oogun ní àyíká ìlera Nàìjíríà. Fi fọ́tọ̀ oogun ránṣẹ́ sí àwọn onímọ̀ ọjọ́gbà ní WhatsApp.",
    startFree: "Bẹrẹ lọ́fẹ̀ẹ́", seeProfessionals: "Wo àwọn onímọ̀", why: "KÍ NI Ó MÚ ÀWA ṢÁÁYẸ̀WÒ",
    builtFor: "A kọ́ fún ìlera àwọn ará Nàìjíríà", pricing: "IYE OWÓ", simplePricing: "Iye owó rọrùn",
    protectTitle: "Bẹ̀rẹ̀ sí í dáàbò bo àwọn alaisan Nàìjíríà", protectCopy: "Kò sanwo. Ó ṣiṣẹ́ lórí fóònù gbogbo. Ó so ọ pẹ̀lú àwọn onímọ̀ ní WhatsApp.",
    getStartedFree: "Bẹrẹ lọ́fẹ̀ẹ́", free: "Lọ́fẹ̀ẹ́", pro: "Pro", professional: "Onímọ̀",
    footerDisclaimer: "Kì í ṣe àfikún ìtọ́sọ́nà onímọ̀ nípa ìlera.", footerConsult: "Máa kan sí faramọ́máṣe tàbí dókítà nígbà gbogbo.",
    checker: "Ṣàyẹ̀wò Oogun", aiHealth: "AI Ìlera", professionals: "Àwọn Onímọ̀", photo: "Fọ́tọ̀", review: "Àtúnyẹ̀wò",
    disclaimerTitle: "Ìkìlọ̀ ìlera:", disclaimer: "ẹ̀rọ yìí fún ìròyìn gbogbogbo nikan, kò ní gbogbo àkọsílẹ̀, àti pé kì í ṣe ìṣàyẹ̀wò àmó. 'Kò sí ní ìpamọ́' kò túmọ̀ sí pé ó dára. Má ṣe bẹ̀rẹ̀ tàbí dákun duro oogun nitori abajade yii.",
    checkInteraction: "Ṣàyẹ̀wò ìdàpọ̀ oogun", drug1: "Oogun 1", drug2: "Oogun 2", condition: "Ìpò alaisan (ìyàn)", conditionPlaceholder: "àpẹẹrẹ: iba, ikọfẹ, oyún", yourName: "Orúkọ rẹ (ìyàn)", checkButton: "Ṣàyẹ̀wò ìdàpọ̀", notFound: "Kò sí nínú ìpamọ́", quickReference: "Ìtọ́ka kíákíá - àkójọpọ̀ oogun Nàìjíríà",
    email: "Adirẹsi imeeli", createAccount: "Ṣẹ̀dá àkọọ́lẹ̀", fullName: "Orúkọ kíkún", phone: "Nọ́mba fóònù", choosePlan: "Yan ètò", continuePayment: "Tẹ̀síwájú sí ìsanwo", freeAccount: "Ṣẹ̀dá àkọọ́lẹ̀ lọ́fẹ̀ẹ́",
  },
  pcm: {
    signIn: "Sign in", signInSubscribe: "Sign in / Subscribe", getStarted: "Start for Free",
    trusted: "TRUSTED BY NIGERIAN HEALTHCARE WORKERS", heroTitle: "Naija first", aiPowered: "with AI",
    heroEnd: "drug safety platform", heroCopy: "Check drug interaction for Nigerian people. Send drug picture to verified pharmacist or doctor on WhatsApp.",
    startFree: "Start for free", seeProfessionals: "See professionals", why: "WHY NIGERIA DRUG CHECKER",
    builtFor: "We build am for Nigerian healthcare", pricing: "PRICING", simplePricing: "Simple Nigerian pricing",
    protectTitle: "Start to protect Nigerian patients today", protectCopy: "Free to use. E dey work for any phone. E go connect you with verified Nigerian professionals on WhatsApp quickly.",
    getStartedFree: "Start for free", free: "Free", pro: "Pro", professional: "Professional",
    footerDisclaimer: "E no replace advice from pharmacist or doctor.", footerConsult: "Always ask your pharmacist or doctor.",
    checker: "Check Drug", aiHealth: "AI Health", professionals: "Professionals", photo: "Photo", review: "Review",
    disclaimerTitle: "Medical warning:", disclaimer: "this checker dey provide general information only and e no dey cover every drug. 'Not found' no mean safe. No start or stop medicine because of this result.",
    checkInteraction: "Check drug interaction", drug1: "Drug 1", drug2: "Drug 2", condition: "Patient condition (optional)", conditionPlaceholder: "example: malaria, TB, pregnant", yourName: "Your name (optional)", checkButton: "Check interaction", notFound: "No dey database", quickReference: "Quick reference - common Nigerian drug combinations",
    email: "Email address", createAccount: "Create account", fullName: "Full name", phone: "Phone number", choosePlan: "Choose plan", continuePayment: "Continue to payment", freeAccount: "Create free account",
  },
};

export function getTranslation(language, key) {
  return translations[language]?.[key] || translations.en[key] || key;
}

export function LanguageSwitcher({ language, onChange, dark = false }) {
  return (
    <select
      aria-label="Select language"
      value={language}
      onChange={event => onChange(event.target.value)}
      style={{
        border: `1px solid ${dark ? "rgba(255,255,255,0.45)" : "#E2E8F0"}`,
        borderRadius: 8,
        background: dark ? "rgba(10,22,40,0.15)" : "#FFFFFF",
        color: dark ? "#FFFFFF" : "#0F172A",
        padding: "8px 28px 8px 10px",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {LANGUAGES.map(item => (
        <option key={item.code} value={item.code}>{item.label}</option>
      ))}
    </select>
  );
}
