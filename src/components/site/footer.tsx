import Link from "next/link";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="px-gutter bg-foreground pt-14 pb-[max(3.5rem,env(safe-area-inset-bottom))] text-background [--ring:#f7f5f0]">
      <div className="flex flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <p className="font-heading text-3xl">{site.name}</p>
          <p className="mt-2 text-sm">{site.location}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 md:flex md:gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center underline-offset-8 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-10 border-t border-background/20 pt-6 text-sm">
        Concept project by {site.owner}
      </p>
    </footer>
  );
}
