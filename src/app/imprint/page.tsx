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
            Diese private Website benötigt kein Impressum
          </h2>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold text-foreground">
            Kontakt
          </h2>
          <p className="mt-2">
            E-Mail: {siteConfig.email}
          </p>
        </div>
      </div>
    </section>
  );
}
