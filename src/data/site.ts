export const ME = {
  name: "Chikoma Sakala",
  email: "sakalajrchikoma@gmail.com",
  phone: "+260 974 039 280",
  url: "https://chikoma-portfolio.vercel.app",
  cv: "/Chikoma_Sakala_CV.pdf",
  github: "https://github.com/Chikothe3rd",
  linkedin: "https://www.linkedin.com/in/chikoma-sakala-8ab64429b/",
  behance: "https://www.behance.net/zambianscout/projects",
};

export const PAGES = [
  { href: "/", name: "Home" },
  { href: "/projects", name: "Projects" },
  { href: "/experience", name: "Experience" },
  { href: "/about", name: "Skills" },
  { href: "/contact", name: "Contact" },
];

export const ROLES = [
  { name: "Software Engineer", proof: "I build web apps, APIs and command-line tools. Seventeen are public, most with a live version you can try.", link: "See my projects", href: "/projects",
    code: ["while (!perfect) {", "  build();", "  test();", "}"], output: "Still running. Perfect keeps moving." },
  { name: "IT Support", proof: "I gave Tier 1–2 support at Quest Financial Services: hardware, networks, user accounts, patching and backups.", link: "See my experience", href: "/experience",
    code: ["if (computer.isBroken) {", "  turnOff(computer);", "  turnOn(computer);", "}"], output: "Fixed. Please act surprised." },
  { name: "AI Enthusiast", proof: "I earned an A in Artificial Intelligence. I build with an AI assistant and use tests to check the work.", link: "See my skills", href: "/about",
    code: ["const bug = await ai.ask(", "  \"Who broke my code?\"", ");", "print(bug.author);"], output: "You did. On Tuesday." },
  { name: "Digital Specialist", proof: "I tested the digital system for small-scale mining with UNDP and the Ministry of Mines, and helped launch a learning system.", link: "See my experience", href: "/experience",
    code: ["while (user.isConfused) {", "  jargon--;", "  pictures++;", "}"], output: "Even my grandmother can log in now." },
];
