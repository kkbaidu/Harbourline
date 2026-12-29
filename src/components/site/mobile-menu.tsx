"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { hero, nav, site } from "@/content/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="-mr-2 min-h-11 px-2 font-medium md:hidden">Menu</SheetTrigger>
      <SheetContent
        showCloseButton={false}
        className="overflow-y-auto overscroll-contain pb-[max(1.5rem,env(safe-area-inset-bottom))] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-none"
      >
        <div className="px-gutter flex h-18 shrink-0 items-center justify-between border-b">
          <SheetTitle className="text-2xl">{site.name}</SheetTitle>
          <SheetClose className="-mr-2 min-h-11 px-2 text-base font-medium">Close</SheetClose>
        </div>
        <nav aria-label="Main" className="px-gutter">
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b">
                <Link href={item.href} onClick={close} className="font-heading block py-4 text-4xl">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="px-gutter mt-auto">
          <Link href={hero.action.href} onClick={close} className="btn-primary w-full text-base">
            {hero.action.label}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
