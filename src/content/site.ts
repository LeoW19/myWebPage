export const siteConfig = {
  name: "Leo Wawrzyniak",
  role: "Softwareentwickler",
  location: "Leipzig, Deutschland",
  email: "leo.wawr@gmail.com",
  githubUrl: "https://github.com/your-handle", // TODO: durch echten GitHub-Handle ersetzen
  linkedinUrl: "https://www.linkedin.com/in/leo-wawrzyniak-lw/",
  cvPath: "/cv/Lebenslauf-Leo-Wawrzyniak.pdf",
  nav: [
    { href: "/about", label: "Über mich" },
    { href: "/projects", label: "Projekte" },
    { href: "/cv", label: "Lebenslauf" },
    { href: "/hobbies", label: "Hobbies" },
    { href: "/contact", label: "Kontakt" },
  ],
  legalNav: [
    { href: "/imprint", label: "Impressum" },
    { href: "/privacy", label: "Datenschutz" },
    { href: "/disclaimer", label: "Haftungsausschluss" },
  ],
} as const;
