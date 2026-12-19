import { OasisCard } from "@/components/oasis";
import { Applications, ContactSection, Faq, JsonLd, ProductHero, RelatedProducts } from "@/components/sections";
import { Button, Ctas, Em, Section, SectionHead, Tag, WhiteMedia } from "@/components/ui";
import {
  OASIS_CATEGORIES,
  OASIS_ENQUIRY_OPTIONS,
  OASIS_PRODUCTS,
  type OasisCategory,
} from "@/lib/oasis";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/lib/site";

const product = PRODUCTS.oasis;

export const metadata = pageMetadata({
  title: "OASIS Drinking Fountains & Bottle Fillers in India | Vions Tech",
  description:
    "OASIS Radii and VersaFiller drinking fountains and bottle filler combos, supplied and installed in India by Vions Tech, authorised OASIS distributor. Specs and tech sheets.",
  path: product.href,
  image: "/og/home.jpg",
});

const ORDER: OasisCategory[] = ["fountain", "combo"];

export default function OasisRangePage() {
  const hero = OASIS_PRODUCTS.find((p) => p.slug.startsWith("versafiller-p8sbfsly")) ?? OASIS_PRODUCTS[0];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("oasis")} />

      <ProductHero
        crumb={product.name}
        tag={<Tag tone="leaf">✓ Authorised OASIS distributor</Tag>}
        title={
          <>
            Drinking fountains <Em>&amp; bottle fillers</Em> from OASIS
          </>
        }
        lead="A drinking fountain with a bottle filler gives people two ways to get water at one point: drink on the spot or refill a reusable bottle. Vions Tech supplies, installs and services the OASIS Radii™ and VersaFiller® ranges across India, in chilled and non-chilled versions."
        ctas={
          <Ctas>
            <Button href="#models">Explore the models</Button>
            <Button href="#quote" tone="line">
              Request a quote
            </Button>
          </Ctas>
        }
        chips={["ADA & ANSI/NSF 61 compliant", "Antimicrobial surfaces", "Tech sheet for every model"]}
        media={<WhiteMedia src={hero.image} alt={hero.imageAlt} />}
      />

      <Section id="models" alt>
        <SectionHead title="Explore the OASIS models">
          Pick a model to see its full specifications and download the technical sheet.
        </SectionHead>
        <nav aria-label="Categories" className="mb-2 flex flex-wrap gap-2">
          {ORDER.map((c) => (
            <a
              key={c}
              href={`#${c}`}
              className="rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink-2 transition hover:border-brand hover:text-brand"
            >
              {OASIS_CATEGORIES[c].title} ({OASIS_PRODUCTS.filter((p) => p.category === c).length})
            </a>
          ))}
        </nav>
        {ORDER.map((c) => (
          <div key={c} id={c} className="scroll-mt-24">
            <div className="mt-[34px] mb-1.5 flex items-center gap-3 font-display text-[15px] font-semibold text-ink-2 after:h-px after:flex-1 after:bg-line after:content-['']">
              {OASIS_CATEGORIES[c].title}
            </div>
            <p className="mb-4 max-w-[740px] text-[15px] text-muted">{OASIS_CATEGORIES[c].intro}</p>
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
              {OASIS_PRODUCTS.filter((p) => p.category === c).map((p) => (
                <OasisCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        ))}
      </Section>

      <Section>
        <SectionHead title="Where they are used">
          Built for places where many people need clean drinking water through the day.
        </SectionHead>
        <Applications
          items={[
            ["Schools & colleges", "Corridors, canteens and sports grounds"],
            ["Offices", "Pantries and common areas"],
            ["Hospitals", "OPD, waiting areas and wards"],
            ["Gyms & sports complexes", "Refill points for bottles"],
            ["Airports & transit", "Terminals and concourses"],
            ["Public buildings", "Lobbies and corridors"],
            ["Parks & public spaces", "Outdoor water points"],
            ["Factories", "Shop floors and canteens"],
          ]}
        />
      </Section>

      <Section alt narrow>
        <Faq
          title="Questions buyers ask"
          items={[
            [
              "Which model should we choose?",
              "Choose a refrigerated model (the codes with an 8, such as M8CRY or P8SBFY) where people expect cold water, and a non-refrigerated one where there is no power point or cooling is not needed. Split-level models serve adults and children or wheelchair users from one unit. Tell us the site and footfall and we will recommend one.",
            ],
            [
              "Do you install and service them?",
              "Yes. Vions Tech supplies, installs and maintains OASIS units in India as an authorised distributor.",
            ],
            [
              "Can the bottle filler show water quality and bottles saved?",
              "Yes. Our Smart Water Monitoring & Display System can be added to an OASIS unit to show live TDS, litres dispensed and plastic bottles saved.",
            ],
            [
              "Where do I get the drawings for the plumber?",
              "Each product page has the OASIS technical sheet as a PDF. Its second page is the roughing-in and dimensional drawing.",
            ],
          ]}
        />
      </Section>

      <RelatedProducts items={["swms", "contactless", "smartTouch"]} />

      <ContactSection
        title="Get pricing for OASIS units"
        intro="Tell us which model, how many and where. We will send pricing and an installation plan within one working day."
        options={OASIS_ENQUIRY_OPTIONS}
      />
    </>
  );
}
