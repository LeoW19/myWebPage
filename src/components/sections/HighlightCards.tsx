import { Code2, Palette, Zap, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

type Highlight = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
};

const highlights: Highlight[] = [
  {
    icon: Code2,
    title: "Softwareentwicklung",
    subtitle: "Python, Java",
  },
  {
    icon: Palette,
    title: "MedTech & KI",
    subtitle: "Effizienzsteigerung mit AI, Krebsklassifizierung mit CNNs, Lokale LLMs",
  },
  {
    icon: Zap,
    title: "Fullstack & DevOps",
    subtitle: "MDKU Website, Diese Website, Docker&GitHub Actions",
  },
];

export function HighlightCards() {
  return (
    <section className="mx-auto grid max-w-5xl gap-4 px-6 pb-20 sm:grid-cols-3">
      {highlights.map(({ icon: Icon, title, subtitle }) => (
        <Card key={title} className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Icon className="h-6 w-6" />
          </div>
          <p className="mt-4 font-heading text-lg font-bold">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </Card>
      ))}
    </section>
  );
}
