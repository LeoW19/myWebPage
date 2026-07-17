import { ArrowRight, ChevronDown } from "lucide-react";
import { AvatarPlaceholder } from "@/components/ui/AvatarPlaceholder";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center sm:py-28">
      <AvatarPlaceholder initials="LW" />
      <h1 className="mt-8 font-heading text-4xl font-extrabold sm:text-5xl">
        Hallo, ich bin Leo 👋
      </h1>
      <p className="mt-6 text-lg text-muted-foreground">
        Softwareentwickler mit Blick fürs große Ganze – vom Embedded-C über
        Spring-Boot-Backends bis zu KI-Modellen für die Medizintechnik. Ich
        denke nicht in Schichten, sondern in Systemen.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <ButtonLink href="/about" variant="primary">
          Mehr über mich <ChevronDown className="h-4 w-4" />
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Kontakt aufnehmen <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </div>
    </section>
  );
}
