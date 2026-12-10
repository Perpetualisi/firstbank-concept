export const BRAND = { name: "FirstBank" };

// Change this to the bank's official website address you want "Sign in" to open
export const OFFICIAL_URL = "https://www.firstbanknigeria.com";

export const naira = (n) => "₦" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const nav = [
  ["Personal", "#story"],
  ["Business", "#business"],
  ["Tools", "#tools"],
  ["Branches", "#branches"],
  ["Help", "#faq"],
];

// Sample data for the concept. The bank's official list would replace this.
export const branches = [
  { name: "Ikeja", area: "Lagos", type: "Branch" },
  { name: "Victoria Island", area: "Lagos", type: "ATM" },
  { name: "Lekki", area: "Lagos", type: "Branch" },
  { name: "Wuse II", area: "Abuja", type: "Branch" },
  { name: "Garki", area: "Abuja", type: "ATM" },
  { name: "GRA", area: "Port Harcourt", type: "Branch" },
  { name: "Bompai", area: "Kano", type: "Branch" },
  { name: "Ring Road", area: "Benin City", type: "ATM" },
  { name: "Bodija", area: "Ibadan", type: "Branch" },
  { name: "Independence Layout", area: "Enugu", type: "ATM" },
];

export const faqs = [
  ["How do I open an account?", "Start online or visit a branch with valid identification. The bank confirms the exact requirements."],
  ["Is mobile banking secure?", "Use only the official app and website, turn on biometrics where available, and never share your PIN, password or OTP with anyone."],
  ["How are loan repayments calculated?", "The calculator on this page gives an estimate from the amount, tenor and an example rate. Real rates and approval are set by the bank."],
  ["How do I find a branch or ATM?", "Use the finder on this page to search by city or area."],
  ["What should I do if I lose my card?", "Block it immediately through the official app or the bank's official support line, then visit a branch to request a replacement."],
];