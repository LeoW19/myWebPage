import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `Datenschutz – ${siteConfig.name}`,
};

const sections = [
  {
    title: "1. Verantwortlicher",
    text: `[Platzhalter] ${siteConfig.name}, [Platzhalter Anschrift], E-Mail: ${siteConfig.email}`,
  },
  {
    title: "2. Erhebung und Speicherung personenbezogener Daten",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "3. Ihre Rechte",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    title: "4. Hosting",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Datenschutzerklärung
      </h1>

      <div className="mt-10 space-y-8 text-sm text-muted-foreground">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="font-heading text-lg font-bold text-foreground">
              {s.title}
            </h2>
            <p className="mt-2">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
