/* Building blocks shared by several pages */
import Link from "next/link";
import type { ReactNode } from "react";
import { ENQUIRY_OPTIONS, PRODUCTS, SITE, type ProductKey } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";
import { Chips, Container, cx, h2Class, Section } from "./ui";

/* ── Product page hero ─────────────────────────────────── */

export function ProductHero({
  crumb,
  tag,
  title,
  lead,
  ctas,
  chips,
  media,
}: {
  crumb: string;
  tag: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  ctas: ReactNode;
  chips: ReactNode[];
  media: ReactNode;
}) {
  return (
    <section className="pt-14 pb-16">
      <Container className="grid items-center gap-[52px] md:grid-cols-[1.05fr_.95fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-4 text-[13.5px] text-muted [&_a:hover]:text-brand">
            <Link href="/">Home</Link> / <Link href="/#products">Products</Link> / {crumb}
          </nav>
          {tag}
          <h1 className="mt-3.5 mb-5 text-[32px] leading-[1.08] font-bold sm:text-[38px] md:text-[50px]">{title}</h1>
          <p className="mb-7 max-w-[580px] text-lg text-ink-2">{lead}</p>
          {ctas}
          <Chips items={chips} />
        </div>
        {media}
      </Container>
    </section>
  );
}


/* ── Applications grid ("Built for places where …") ───── */

export function Applications({ items, twoCol }: { items: [string, string][]; twoCol?: boolean }) {
  return (
    <div className={cx("grid grid-cols-2 gap-3.5", !twoCol && "md:grid-cols-4")}>
      {items.map(([title, note]) => (
        <div key={title} className="rounded-[14px] border border-line bg-card px-[18px] py-4">
          <b className="block font-display text-[15px]">{title}</b>
          <span className="text-sm text-muted">{note}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Spec table ────────────────────────────────────────── */

export function SpecTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-card">
      <table className="w-full border-collapse text-[15px]">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-line last:border-b-0">
              <th scope="row" className="w-[34%] px-[18px] py-[13px] text-left align-top font-medium text-muted">
                {k}
              </th>
              <td className="px-[18px] py-[13px] align-top">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── FAQ ───────────────────────────────────────────────── */

export function Faq({ title, items }: { title: string; items: [string, ReactNode][] }) {
  return (
    <>
      <h2 className={cx(h2Class, "mb-[18px]")}>{title}</h2>
      {items.map(([q, a]) => (
        <details key={q} className="group mb-2.5 rounded-[14px] border border-line bg-card px-5 py-0.5">
          <summary className="flex cursor-pointer list-none justify-between gap-4 py-[15px] font-semibold after:text-xl after:leading-none after:text-brand after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
            {q}
          </summary>
          <p className="mb-4 text-ink-2">{a}</p>
        </details>
      ))}
    </>
  );
}

/* ── Other products ────────────────────────────────────── */

export function RelatedProducts({ items }: { items: ProductKey[] }) {
  return (
    <Section className="pb-10!">
      <div className="mb-[18px]">
        <h2 className="text-2xl font-semibold leading-[1.2]">Other Vions products</h2>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3">
        {items.map((k) => (
          <Link
            key={k}
            href={PRODUCTS[k].href}
            className="block rounded-[14px] border border-line bg-card px-[18px] py-4 transition duration-200 hover:border-brand"
          >
            <b className="block font-display text-[15.5px]">{PRODUCTS[k].short} →</b>
            <span className="text-[13.5px] text-muted">{PRODUCTS[k].relatedNote}</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

/* ── Contact / enquiry band ────────────────────────────── */

export function ContactSection({
  title,
  intro,
  options = ENQUIRY_OPTIONS,
  defaultOption,
  withUnitsAndSite = true,
}: {
  title: string;
  intro: string;
  options?: string[];
  defaultOption?: string;
  withUnitsAndSite?: boolean;
}) {
  return (
    <section id="quote" className="pt-5 pb-14 sm:pb-[76px]">
      <Container>
        <div className="grid gap-10 rounded-[26px] bg-navy p-7 text-white sm:p-[46px] md:grid-cols-[.9fr_1.1fr] dark:border dark:border-line [&>*]:min-w-0">
          <div className="[&_a]:text-white [&_a]:underline [&_p]:mb-3.5 [&_p]:text-mist">
            <h2 className="mb-3.5 text-[32px] font-semibold leading-[1.2]">{title}</h2>
            <p>{intro}</p>
            <p>
              Prefer to talk? Call <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a> or write to{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. You&apos;ll get one of us, not a call centre.
            </p>
          </div>
          <EnquiryForm options={options} defaultOption={defaultOption} withUnitsAndSite={withUnitsAndSite} />
        </div>
      </Container>
    </section>
  );
}

/* ── JSON-LD ───────────────────────────────────────────── */

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

