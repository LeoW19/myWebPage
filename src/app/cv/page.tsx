import { Download } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `Lebenslauf – ${siteConfig.name}`,
};

export default function CvPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Lebenslauf
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Hier findest
        du meinen aktuellen Lebenslauf als PDF.
      </p>

      <ButtonLink
        href={siteConfig.cvPath}
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        className="mt-8"
      >
        Lebenslauf herunterladen <Download className="h-4 w-4" />
      </ButtonLink>

      <div className="mt-12 aspect-[1/1.414] w-full overflow-hidden rounded-2xl border border-border">
        <iframe
          src={siteConfig.cvPath}
          title="Lebenslauf Vorschau"
          className="h-full w-full"
        />
      </div>
    </section>
  );
}
