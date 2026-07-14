import { Mail } from "lucide-react";
import type { Metadata } from "next";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `Kontakt – ${siteConfig.name}`,
};

export default function ContactPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Kontakt
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Melde dich
        gerne bei mir.
      </p>

      <ButtonLink href={`mailto:${siteConfig.email}`} variant="primary" className="mt-8">
        <Mail className="h-4 w-4" /> {siteConfig.email}
      </ButtonLink>

      <Card className="mt-10 flex w-full items-center justify-center gap-4">
        <a
          href={siteConfig.githubUrl}
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <GithubIcon className="h-5 w-5" /> GitHub
        </a>
        <a
          href={siteConfig.linkedinUrl}
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <LinkedinIcon className="h-5 w-5" /> LinkedIn
        </a>
      </Card>
    </section>
  );
}
