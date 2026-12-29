import Link from "next/link";
import { MobileMenu } from "@/components/site/mobile-menu";
import { nav, site } from "@/content/site";

export function Header() {
  return (
    <header className="px-gutter flex h-18 items-center justify-between border-b">
      <Link href="/" translate="no" className="font-heading flex min-h-11 items-center text-2xl font-medium">
        {site.name}
      </Link>
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex gap-7 text-[0.9375rem]">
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
      <MobileMenu />
    </header>
  );
}
