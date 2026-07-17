import { Construction } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `Hobbies – ${siteConfig.name}`,
};

export default function HobbiesPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Hobbies
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">In Arbeit.</p>

      <div className="mt-12 flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface py-20 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Construction className="h-6 w-6" />
        </div>
        <p className="font-heading text-lg font-bold">Diese Seite wird noch gebaut</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Hier entstehen bald Beiträge zu meinen Hobbies. Schau gerne später
          wieder vorbei.
        </p>
      </div>
    </section>
  );
}
