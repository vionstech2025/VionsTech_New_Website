import Image from "next/image";
import { OasisModelCard } from "@/components/oasis";
import { Applications, ContactSection, Faq, JsonLd, ProductHero, RelatedProducts } from "@/components/sections";
import {
  Button,
  CardGrid,
  Checks,
  Ctas,
  Dot,
  Em,
  FeatureCard,
  h2Class,
  Section,
  SectionHead,
  Split,
  Tag,
  cx,
} from "@/components/ui";
import { OASIS_CARDS, OASIS_ENQUIRY_OPTIONS, OASIS_PRODUCTS } from "@/lib/oasis";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/lib/site";

const product = PRODUCTS.oasis;

export const metadata = pageMetadata({
  title: "OASIS Drinking Fountains & Bottle Fillers in India | Vions Tech",
  description:
    "OASIS drinking fountains and bottle filling stations in India: Radii™ and VersaFiller® models, chilled and non-chilled, ADA and NSF 61 compliant. Supplied, installed and serviced by Vions Tech.",
  path: product.href,
  image: "/og/home.jpg",
});

export default function OasisRangePage() {
  const hero = OASIS_PRODUCTS.find((p) => p.slug.startsWith("versafiller-p8sbfsly")) ?? OASIS_PRODUCTS[0];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("oasis")} />

      <ProductHero
        crumb={product.name}
        tag={<Tag tone="leaf">✓ Authorised OASIS distributor in India</Tag>}
        title={
          <>
            Drinking fountains and bottle fillers, <Em>built for heavy public use.</Em>
          </>
        }
        lead="One wall-mounted point where people can drink on the spot or refill a reusable bottle. Vions Tech supplies, installs and services the OASIS Radii™ and VersaFiller® ranges across India, in chilled and non-chilled versions, with the technical sheet and roughing-in drawing for every model."
        ctas={
          <Ctas>
            <Button href="#range" tone="leaf">
              See the models
            </Button>
            <Button href="#quote" tone="line">
              Ask about a site
            </Button>
          </Ctas>
        }
        chips={[
          <>
            <Dot /> ADA &amp; ANSI/NSF 61 compliant
          </>,
          "6 models, two families",
          "Antimicrobial surfaces",
          "Install and service in India",
        ]}
        media={
          <figure>
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[20px] bg-white p-[18px] shadow-card">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 961px) 540px, 100vw"
                className="object-contain p-[18px]"
              />
            </div>
            <figcaption className="mt-3 text-[13px] text-muted">
              OASIS VersaFiller® P8SBFSLY: a split-level chilled fountain with a bottle filler above it.
            </figcaption>
          </figure>
        }
      />

      <Section alt>
        <SectionHead title="What the partnership means for you">
          OASIS International designs and builds these fountains for schools, hospitals, airports and public
          buildings worldwide. In India, you buy them, install them and service them through us.
        </SectionHead>
        <CardGrid>
          <FeatureCard icon="truck" title="Supply">
            We import and deliver the unit to your site, with the model, cooling and mounting chosen for the
            footfall and the wall it goes on.
          </FeatureCard>
          <FeatureCard icon="wrench" title="Installation">
            Our team checks the water, drain and power points against the roughing-in drawing, fixes the unit,
            commissions it and shows your facilities team the routine care.
          </FeatureCard>
          <FeatureCard icon="shield" title="Service and smart add-ons">
            Warranty support, filters, spares and maintenance contracts, handled locally. Add our Smart Water
            Monitoring display to show live TDS, litres and bottles saved.
          </FeatureCard>
        </CardGrid>
      </Section>

      <Section id="range">
        <SectionHead label="The range" title="Drinking fountains and bottle filling stations">
          Six models in two families. M8CRY is a split-level drinking fountain; the other five pair a fountain with
          a bottle filler, and each refill is one less plastic bottle bought on site. Models with a slash come in a
          chilled version and a non-chilled version that needs no cooling or power.
        </SectionHead>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OASIS_PRODUCTS.map((p) => (
            <OasisModelCard key={p.slug} product={p} info={OASIS_CARDS[p.slug]} />
          ))}
        </div>
      </Section>

      <Section alt>
        <SectionHead title="Choosing a model">
          Three questions settle most sites. Tell us the answers and we will recommend one.
        </SectionHead>
        <div className="grid gap-3.5 md:grid-cols-3">
          {(
            [
              [
                "Do people expect cold water?",
                "Pick a refrigerated model, the codes with an 8 such as M8CRY or P8SBFY. Where there is no power point, or cooling is not needed, pick a non-refrigerated one.",
              ],
              [
                "Who will use it?",
                "Split-level models serve adults and children or wheelchair users from one unit. A single-level combo saves wall space.",
              ],
              [
                "How much wall do you have?",
                "P8SBFY needs only 413 mm and M8WRSBFY 502 mm. The split-level combos need about a metre.",
              ],
            ] as const
          ).map(([q, a]) => (
            <div key={q} className="rounded-[14px] border border-line bg-card p-[18px]">
              <b className="mb-1 block font-display text-[15.5px]">{q}</b>
              <span className="text-[14.5px] text-ink-2">{a}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Split top>
          <div>
            <h2 className={cx(h2Class, "mb-[18px]")}>What comes with every unit</h2>
            <Checks
              items={[
                "Delivery and installation at your site",
                "Technical sheet and roughing-in drawing for your plumber",
                "Handover and care guidance for your facilities team",
                "One year warranty",
                "Filters, spares and service handled by Vions Tech in India",
                "Optional Smart Water Monitoring display: live TDS, litres and bottles saved",
              ]}
            />
          </div>
          <div>
            <h2 className={cx(h2Class, "mb-[18px]")}>Where they are used</h2>
            <Applications
              twoCol
              items={[
                ["Airports & transit", "Terminals and concourses"],
                ["Offices", "Pantries and common areas"],
                ["Schools & colleges", "Corridors, canteens, grounds"],
                ["Hospitals", "OPD, waiting areas, wards"],
                ["Gyms & sports", "Bottle refill points"],
                ["Public buildings", "Lobbies and corridors"],
                ["Parks", "Outdoor water points"],
                ["Factories", "Shop floors and canteens"],
              ]}
            />
          </div>
        </Split>
      </Section>

      <Section narrow className="pt-0!">
        <Faq
          title="Questions buyers ask"
          items={[
            [
              "Does Vions Tech manufacture these fountains?",
              "No. OASIS International designs and manufactures them. Vions Tech is an authorised OASIS distributor in India, so you deal with us for supply, installation, warranty, filters and spares. Our own manufacturing is the smart hardware you will find elsewhere on this site.",
            ],
            [
              "Why are there no prices on this page?",
              "The price depends on the model, chilled or non-chilled, quantity and the site work needed. Send an enquiry and we will price your actual configuration within one working day.",
            ],
            [
              "What does the site need before installation?",
              "A water supply line, a drain connection at the height shown on the roughing-in drawing, and for chilled models a 220–240 V power point. Each tech sheet on this page has the drawing on its second page, so your plumber and electrician can prepare the wall in advance.",
            ],
            [
              "Can it show water quality and bottles saved?",
              "Yes. Our Smart Water Monitoring & Display System can be added to an OASIS unit to show live TDS, litres dispensed and plastic bottles saved, which suits campuses and airports reporting on sustainability.",
            ],
            [
              "Can we see one before ordering?",
              "Tell us the site and expected footfall. We will recommend a model and arrange a demonstration or a visit to a reference installation.",
            ],
          ]}
        />
      </Section>

      <RelatedProducts items={["swms", "contactless", "pel"]} />

      <ContactSection
        title="Get pricing for OASIS units"
        intro="Tell us which model, how many and where. We will reply within one working day with pricing and an installation plan."
        options={OASIS_ENQUIRY_OPTIONS}
      />
    </>
  );
}
