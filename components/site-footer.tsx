import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { img } from "@/lib/media";
import { PRODUCTS, SITE, WATER_PRODUCTS } from "@/lib/site";
import { Container } from "./ui";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mb-3 text-[14.5px]">{title}</h4>
      <ul className="text-[14.5px] text-ink-2 [&_a:hover]:text-brand [&_li]:py-1">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-[76px] border-t border-line bg-card pt-14 pb-10">
      <Container>
        <div className="grid grid-cols-2 gap-7 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Vions Tech home">
              <Image src={img.logo} alt="Vions Tech" className="h-[34px] w-auto dark:brightness-0 dark:invert" />
            </Link>
            <p className="mt-3 text-sm text-muted">
              Smart hardware for water and facilities, designed and manufactured in Bengaluru. Authorised in India for
              PEL waste reduction equipment and OASIS drinking water solutions.
            </p>
          </div>
          <Column title="Smart water">
            {WATER_PRODUCTS.map((k) => (
              <li key={k}>
                <Link href={PRODUCTS[k].href}>{PRODUCTS[k].short}</Link>
              </li>
            ))}
            <li>
              <Link href={PRODUCTS.oasis.href}>{PRODUCTS.oasis.short}</Link>
            </li>
          </Column>
          <Column title="Facilities & waste">
            <li>
              <Link href={PRODUCTS.facility.href}>{PRODUCTS.facility.short}</Link>
            </li>
            <li>
              <Link href={PRODUCTS.pel.href}>{PRODUCTS.pel.short}</Link>
            </li>
          </Column>
          <Column title="Company">
            <li>
              <Link href="/#about">About Vions Tech</Link>
            </li>
            <li>
              <Link href="#quote">Contact</Link>
            </li>
            <li>
              <a href={SITE.youtube} rel="noopener" target="_blank">
                YouTube
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
            </li>
          </Column>
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-3 border-t border-line pt-5 text-[13.5px] text-muted">
          <span>© 2026 {SITE.legalName}. Bengaluru, India.</span>
          <span>PEL and BriteBin™ are trademarks of PEL Waste Reduction Equipment. OASIS® is a registered trademark of LVD Acquisition, LLC dba OASIS International.</span>
        </div>
      </Container>
    </footer>
  );
}
