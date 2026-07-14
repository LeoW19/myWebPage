import { Menu } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-heading text-lg font-bold">
          {siteConfig.name}
        </Link>
        <div className="hidden items-center gap-6 text-sm font-medium text-muted-foreground sm:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <details className="relative sm:hidden">
            <summary className="flex h-9 w-9 list-none items-center justify-center rounded-full text-muted-foreground hover:bg-surface hover:text-foreground">
              <Menu className="h-5 w-5" />
            </summary>
            <div className="absolute right-0 mt-2 flex w-44 flex-col gap-1 rounded-2xl border border-border bg-surface p-2 shadow-lg">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-background hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
