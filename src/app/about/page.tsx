import { Briefcase, FileText, Heart, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `Über mich – ${siteConfig.name}`,
};

const facts = [
  { icon: MapPin, text: siteConfig.location },
  { icon: Briefcase, text: "Lorem ipsum dolor sit amet (aktuelle Position)" },
  { icon: Heart, text: "Lorem ipsum dolor sit amet (Leidenschaft/Fokus)" },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Über mich
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="mt-12 grid gap-10 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <ul className="space-y-4">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm">
                <Icon className="h-5 w-5 shrink-0 text-accent" />
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-4 text-muted-foreground">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          </div>
        </div>

        <Card className="h-fit">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-accent" />
            <p className="font-heading font-bold">Mein Lebenslauf</p>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mehr zu
            Erfahrung und Qualifikationen im Lebenslauf.
          </p>
          <ButtonLink href="/cv" variant="secondary" className="mt-4 w-full justify-center">
            Lebenslauf ansehen
          </ButtonLink>
        </Card>
      </div>
    </section>
  );
}
