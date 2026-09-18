"use client";

import { company } from "@/data/company";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { Navbar } from "@/components/navbar/navbar";

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50">
      <div className="border-b border-primary/20 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] sm:px-6 lg:px-8">
          <p className="truncate">Complimentary shipping on orders over ${FREE_SHIPPING_THRESHOLD}</p>
          <a
            href={`mailto:${company.email}`}
            className="hidden shrink-0 transition-opacity hover:opacity-80 sm:inline"
          >
            {company.email}
          </a>
        </div>
      </div>
      <Navbar />
    </div>
  );
}
