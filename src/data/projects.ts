export interface Project {
  id: string;
  name: string;
  what: string;
  built: string;
  code: string;
  live?: string;
  /** Command-line projects show real output, because they have no screen to photograph. */
  terminal?: string;
}

const repo = (name: string) => `https://github.com/Chikothe3rd/${name}`;

export const GROUPS: { name: string; projects: Project[] }[] = [
  {
    name: "Mining and data",
    projects: [
      { id: "drillhole-explorer", name: "Drillhole Explorer", what: "Checks exploration drilling data for mistakes, draws each hole’s true path and lists its copper intercepts.", built: "JavaScript, SVG", code: repo("drillhole-explorer"), live: "https://drillhole-explorer-chikoma.vercel.app" },
      { id: "asm-safety-register", name: "ASM Safety Register", what: "Safety inspections for small-scale mines. It works with no signal and shows which site to visit first.", built: "JavaScript, offline first", code: repo("asm-safety-register"), live: "https://asm-safety-register-chikoma.vercel.app" },
      { id: "asm-mineral-transport", name: "Ore Road", what: "Small-scale miners find the nearest market, ask for transport and share a truck to cut the cost.", built: "JavaScript, SVG, offline first", code: repo("asm-mineral-transport"), live: "https://asm-mineral-transport-chikoma.vercel.app" },
      { id: "data-quality-api", name: "Data Quality API", what: "Finds missing values, repeated rows and odd numbers in a CSV file before anyone relies on it.", built: "Python, FastAPI", code: repo("data-quality-api"), live: "https://data-quality-api-chikoma.vercel.app" },
    ],
  },
  {
    name: "Business and public services",
    projects: [
      { id: "zambia-services-guide", name: "Zambia Services Guide", what: "Which office to use, what papers to carry, how to start a business and how ZRA tax works.", built: "JavaScript, offline first", code: repo("zambia-services-guide"), live: "https://zambia-services-guide-chikoma.vercel.app" },
      { id: "sme-cyber-security", name: "Lock Up", what: "Finds break-in attempts, scam messages and weak spots for small businesses, and says what to do next.", built: "JavaScript, Node.js", code: repo("sme-cyber-security"), live: "https://sme-cyber-security-chikoma.vercel.app" },
      { id: "vehicle-loan-records", name: "Vehicle Loan Records", what: "A Windows app for a lender: clients, loan approvals, payments, reports and backups. A public version of a system I built at work.", built: "C#, Windows Forms, SQLite", code: repo("vehicle-loan-records") },
      { id: "kantemba-shop-manager", name: "Kantemba", what: "Sales, stock, customer credit and profit for a small shop, from a phone with no internet.", built: "JavaScript, offline first", code: repo("kantemba-shop-manager"), live: "https://kantemba-shop-manager-chikoma.vercel.app" },
      { id: "school-management-system", name: "School Management System", what: "A daily register, marks, school fees and printable report cards.", built: "JavaScript", code: repo("school-management-system"), live: "https://school-management-system-chikoma.vercel.app" },
    ],
  },
  {
    name: "Web apps",
    projects: [
      { id: "invoice-checker", name: "Smart Invoice Validator", what: "Finds TPIN, date and VAT errors before an invoice is filed. A university team project.", built: "React, TypeScript", code: repo("ZRA-SMARTX"), live: "https://zra-smartx.vercel.app" },
      { id: "infratower", name: "Smart Tower Monitoring", what: "Power, fuel and security for telecom towers on one screen. An INFRATEL and UNZA iHub Hackathon entry.", built: "React, Node.js, PostgreSQL, Python", code: repo("InfraTowerUIP"), live: "https://infratower-chikoma.vercel.app" },
      { id: "campus-eats", name: "Campus Eats", what: "Campus food ordering with separate screens for students, vendors and runners.", built: "React, TypeScript", code: repo("Cuz-Campus-Eats"), live: "https://campus-eats-chikoma.vercel.app" },
      { id: "amani-yield", name: "AmaniYield", what: "Farm help on any phone, with no internet: water points, borehole reports and planting advice.", built: "TypeScript, React, Express", code: repo("AmaniYield-"), live: "https://amani-yield-chikoma.vercel.app" },
      { id: "exercise-book", name: "Exercise Book", what: "A small learning system with lessons, quizzes and saved progress.", built: "Vue.js", code: repo("simple-learning-system"), live: "https://exercise-book-chikoma.vercel.app" },
      { id: "hub-tracker", name: "Hub Tracker", what: "A week planner for an innovation hub that stops double bookings.", built: "React, TypeScript", code: repo("zing-hub-tracker"), live: "https://hub-tracker-chikoma.vercel.app" },
    ],
  },
  {
    name: "C and Java",
    projects: [
      { id: "library-system-c", name: "Library System", what: "Lends books, takes them back and works out late fines.", built: "C11", code: repo("library-system-c"), terminal: `$ library borrow 1 "Mary Mwale" 2026-12-01\nLoan 1. Due back on 2026-12-15.\n\n$ library return 1 2026-12-20\nReturned. The fine is K10.` },
      { id: "ussd-farm-help-c", name: "Farm Help USSD", what: "The menu side of a phone service for maize farmers.", built: "C11", code: repo("ussd-farm-help-c"), terminal: `Farm Help\n1. Fertiliser for my field\n2. Which maize to plant\n3. Report a crop problem\n\n> 1` },
      { id: "equipment-tracker-java", name: "Equipment Tracker", what: "Who has each laptop, what is in repair and what is in the store.", built: "Java 21", code: repo("equipment-tracker-java"), terminal: `$ equipment issue LAP-001 "Mary Mwale"\nLAP-001 is now with Mary Mwale.\n\n$ equipment issue LAP-001 John\nLAP-001 is with Mary Mwale,\nso that can't be done` },
    ],
  },
];
