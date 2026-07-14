import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `Impressum – ${siteConfig.name}`,
};

export default function ImprintPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Impressum
      </h1>

      <div className="mt-10 space-y-8 text-sm text-muted-foreground">
        <div>
          <h2 className="font-heading text-lg font-bold text-foreground">
            Angaben gemäß § 5 TMG
          </h2>
          <p className="mt-2">
            [Platzhalter] {siteConfig.name}
            <br />
            [Platzhalter Straße und Hausnummer]
            <br />
            [Platzhalter PLZ und Ort]
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold text-foreground">
            Kontakt
          </h2>
          <p className="mt-2">
            E-Mail: {siteConfig.email}
            <br />
            [Platzhalter Telefonnummer]
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold text-foreground">
            Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
          </h2>
          <p className="mt-2">
            [Platzhalter] {siteConfig.name}, Anschrift wie oben.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold text-foreground">
            Haftung für Inhalte
          </h2>
          <p className="mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>
    </section>
  );
}
