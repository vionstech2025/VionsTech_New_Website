import Link from "next/link";
import { notFound } from "next/navigation";
import { OasisCard, OasisDownload, OasisKeyFacts, OasisSpecTable } from "@/components/oasis";
import { ContactSection, JsonLd } from "@/components/sections";
import { Button, Checks, Container, Ctas, cx, h2Class, Label, Section, Tag, WhiteMedia } from "@/components/ui";
import {
  OASIS_CATEGORIES,
  OASIS_ENQUIRY_OPTIONS,
  OASIS_HREF,
  OASIS_PRODUCTS,
  getOasisProduct,
  oasisHref,
  oasisName,
} from "@/lib/oasis";
import { pageMetadata } from "@/lib/seo";
import { PRODUCTS, absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return OASIS_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/oasis-drinking-water-solutions/[slug]">) {
  const p = getOasisProduct((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: `OASIS ${oasisName(p)} ${p.type} | Vions Tech`,
    description: `${p.series} ${oasisName(p)}: ${p.cardNote.toLowerCase()}. Specifications and tech sheet. Supplied and installed in India by Vions Tech, authorised OASIS distributor.`,
    path: oasisHref(p),
    image: "/og/home.jpg",
  });
}

export default async function OasisProductPage({ params }: PageProps<"/products/oasis-drinking-water-solutions/[slug]">) {
  const p = getOasisProduct((await params).slug);
  if (!p) notFound();
  const name = oasisName(p);
  const others = OASIS_PRODUCTS.filter((o) => o.slug !== p.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: PRODUCTS.oasis.name, item: absoluteUrl(OASIS_HREF) },
      { "@type": "ListItem", position: 3, name: `OASIS ${name}`, item: absoluteUrl(oasisHref(p)) },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pt-14 pb-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[13.5px] text-muted [&_a:hover]:text-brand">
            <Link href="/">Home</Link> / <Link href={OASIS_HREF}>OASIS</Link> /{" "}
            <Link href={`${OASIS_HREF}#${p.category}`}>{OASIS_CATEGORIES[p.category].title}</Link> / {name}
          </nav>
          <div className="grid items-start gap-[52px] md:grid-cols-[.9fr_1.1fr]">
            <WhiteMedia src={p.image} alt={p.imageAlt} />
            <div>
              <Label>{OASIS_CATEGORIES[p.category].title}</Label>
              <div className="flex flex-wrap gap-2">
                <Tag tone="grey">{p.series}</Tag>
                <Tag tone="leaf">✓ Authorised distributor</Tag>
              </div>
              <h1 className="mt-3.5 mb-1.5 text-[32px] leading-[1.08] font-bold sm:text-[38px] md:text-[46px]">{name}</h1>
              <p className="mb-5 text-lg font-medium text-brand">{p.type}</p>
              {p.models.length > 1 && (
                <ul className="mb-5 flex flex-wrap gap-2">
                  {p.models.map((m) => (
                    <li key={m.code} className="rounded-lg border border-line bg-card px-3 py-1.5 text-[13.5px] text-ink-2">
                      <b className="text-ink">{m.code}</b>: {m.note}
                    </li>
                  ))}
                </ul>
              )}
              {p.description.map((d, i) => (
                <p key={i} className="mb-3.5 text-[16.5px] text-ink-2">
                  {d}
                </p>
              ))}
              <h2 className="mt-6 mb-2 text-lg font-semibold">Standard features</h2>
              <Checks items={p.features} plain />
              <Ctas>
                <Button href="#quote">Get a quote</Button>
                <a href={p.techSheet} target="_blank" rel="noopener" className={cx("inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-card px-[22px] py-3 text-[15px] font-semibold leading-[1.2] text-ink transition duration-200 hover:border-ink-2")}>
                  Tech sheet (PDF) ↓
                </a>
              </Ctas>
            </div>
          </div>
        </Container>
      </section>

      <Section alt>
        <h2 className={cx(h2Class, "mb-[18px]")}>Technical specifications</h2>
        <OasisKeyFacts product={p} />
        <div className="mt-6">
          <OasisSpecTable product={p} />
        </div>
      </Section>

      <Section narrow>
        <h2 className={cx(h2Class, "mb-[18px]")}>Downloads</h2>
        <OasisDownload product={p} />
      </Section>

      <Section alt>
        <div className="mb-[18px] flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-semibold leading-[1.2]">Other OASIS models</h2>
          <Link href={`${OASIS_HREF}#models`} className="font-semibold text-brand hover:underline">
            See all models →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {others.map((o) => (
            <OasisCard key={o.slug} product={o} />
          ))}
        </div>
      </Section>

      <ContactSection
        title={`Get pricing for the ${name}`}
        intro="Tell us how many units and where. We will send pricing and an installation plan within one working day."
        options={OASIS_ENQUIRY_OPTIONS}
        defaultOption={`OASIS ${name}`}
      />
    </>
  );
}
