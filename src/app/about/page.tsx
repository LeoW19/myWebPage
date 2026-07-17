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
  { icon: Briefcase, text: "avasis Solutions GmbH - Software Engineer" },
  { icon: Heart, text: "Die Geschichte der Zahlen erzählen - Data Analyst" },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Über mich
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Breites technisches Fundament, ein klarer Fokus: verlässliche
        Software für anspruchsvolle Umgebungen.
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
              Ich verbinde vier Jahre Softwareentwicklung mit einem
              ungewöhnlich breiten technischen Fundament – von Embedded C über Java/Spring-Boot-Backends
              bis zu Python und Deep Learning. Diese Bandbreite kommt nicht von ungefähr: Ich habe in
              sicherheitskritischer Medizintechnik, in der
              Fullstack-Webentwicklung und zuletzt im Aufbau eines
              technischen Support-Teams gearbeitet.
            </p>
            <p>
              Was sich durch alle Stationen zieht, bestätigen auch meine
              Arbeitszeugnisse: eine schnelle Auffassungsgabe, ein
              methodisches Vorgehen bei komplexen Problemen und hohe
              Zuverlässigkeit auch unter Zeitdruck. Besonders am Herzen liegt
              mir der Schnittpunkt aus Softwareentwicklung und Medizintechnik
              – meine Masterthesis zur Krebsklassifizierung hyperspektraler
              Mikroskopiedaten mit TensorFlow war dafür der Ausgangspunkt.
            </p>
          </div>
        </div>

        <Card className="h-fit">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-accent" />
            <p className="font-heading font-bold">Mein Lebenslauf</p>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Mehr zu Erfahrung und Qualifikationen im Lebenslauf.
          </p>
          <ButtonLink href="/cv" variant="secondary" className="mt-4 w-full justify-center">
            Lebenslauf ansehen
          </ButtonLink>
        </Card>
      </div>
    </section>
  );
}
