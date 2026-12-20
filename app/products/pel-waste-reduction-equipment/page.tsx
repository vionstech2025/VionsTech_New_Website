import Image, { type StaticImageData } from "next/image";
import { PickLink } from "@/components/pick-link";
import {
  Applications,
  ContactSection,
  Faq,
  JsonLd,
  ProductHero,
  RelatedProducts,
} from "@/components/sections";
import {
  Button,
  CardGrid,
  Checks,
  Ctas,
  cx,
  Dot,
  Em,
  FeatureCard,
  Gallery,
  h2Class,
  Media,
  Section,
  SectionHead,
  Split,
  subClass,
  Tag,
  zoomImg,
} from "@/components/ui";
import { img } from "@/lib/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { PEL_ENQUIRY_OPTIONS, PRODUCTS } from "@/lib/site";

const product = PRODUCTS.pel;

export const metadata = pageMetadata({
  title: "Smart Dustbin & Solar Compacting Bin in India | Vions Tech",
  description:
    "Solar smart dustbins with fill-level sensors (PEL BriteBin 120-360 L), bin compactors, cardboard balers and glass bottle crushers. Authorised PEL & OASIS partner in India.",
  path: product.href,
  image: "/og/pel-waste-reduction-equipment.jpg",
});

type Model = {
  image: StaticImageData;
  name: string;
  model: string;
  enquiry: string;
  text: string;
  points?: string[];
};

const BRITEBINS: Model[] = [
  {
    image: img.pelBb120,
    name: "BriteBin 120L",
    model: "Solar compacting smart bin",
    enquiry: "PEL BriteBin 120L",
    text: "Narrow footprint for walkways, platforms and tight street lines.",
  },
  {
    image: img.pelBb150,
    name: "BriteBin 150L",
    model: "Solar compacting smart bin",
    enquiry: "PEL BriteBin 150L",
    text: "More capacity in the same floor area. Available in alternative RAL colours.",
  },
  {
    image: img.pelBb240,
    name: "BriteBin 240L",
    model: "Solar compacting smart bin",
    enquiry: "PEL BriteBin 240L",
    text: "The common choice for airports, malls and busy high streets.",
  },
  {
    image: img.pelBb360,
    name: "BriteBin 360L",
    model: "Solar compacting smart bin",
    enquiry: "PEL BriteBin 360L",
    text: "Highest capacity, for event grounds, transport hubs and peak footfall.",
  },
];

const BACK_OF_HOUSE: Model[] = [
  {
    image: img.pelBaler,
    name: "Cardboard & Plastic Baler",
    model: "Model 1500A",
    enquiry: "PEL Cardboard & Plastic Baler 1500A",
    text: "A vertical baler for sites that get through a lot of packaging. Presses loose cardboard and film into tied bales that stack, store and sell on as recyclate.",
    points: [
      "Bales of roughly 130–180 kg",
      "Cuts waste volume by up to 90%",
      "Integrated bale ejection",
      "Auto-cycle and manual operation",
      "Robust build for long service life",
    ],
  },
  {
    image: img.pelCompactor,
    name: "Bin Compactor",
    model: "Model PEL 1100",
    enquiry: "PEL Bin Compactor PEL 1100",
    text: "A wheeled compactor that presses general waste down inside the bin itself. Roll it to where the waste is made instead of carrying bags across the site.",
    points: [
      "Compacts up to three bins into one, cutting collection charges by up to 66%",
      "Wheels within a small footprint",
      "Two-handed control keeps the operator’s hands clear",
      "Hard-wearing powder topcoat",
      "Solar power and integrated weighing as options",
    ],
  },
  {
    image: img.pelBb01,
    name: "Glass Bottle Crusher",
    model: "Model BB01 · compact",
    enquiry: "PEL Glass Bottle Crusher BB01",
    text: "A small crusher for bars, restaurants and pantries where empties pile up but floor space does not exist.",
    points: ["Compact body, small footprint", "Single bottle aperture feed", "Bin-full warning system", "Single-phase 13 A plug"],
  },
  {
    image: img.pelBb06,
    name: "Glass Bottle Crusher",
    model: "Model BB06 · high volume",
    enquiry: "PEL Glass Bottle Crusher BB06",
    text: "The volume-fed version: empties are tipped into a wide hopper, which suits hotels, clubs and event venues clearing crates at a time.",
    points: [
      "Wide hopper with dust extraction",
      "Crushes glass to an 8 mm cullet",
      "Discharges into a 140 litre wheeled bin",
      "Single-phase; three-phase version available",
    ],
  },
];

export default function PelPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("pel", "Smart Dustbins & Waste Compactors (PEL)")} />

      <ProductHero
        crumb={product.name}
        tag={<Tag tone="leaf">✓ Authorised PEL &amp; OASIS partner in India</Tag>}
        title={
          <>
            Smart dustbins and waste compactors, <Em>from the kerbside to the loading bay.</Em>
          </>
        }
        lead="Vions Tech is authorised for the sale, service and resale of PEL waste reduction equipment across India: solar compacting smart dustbins that report their own fill level, and back-of-house balers, compactors and glass crushers that cut waste volume before it leaves your site."
        ctas={
          <Ctas>
            <Button href="#range" tone="leaf">
              See the equipment
            </Button>
            <Button href="#quote" tone="line">
              Ask about a site
            </Button>
          </Ctas>
        }
        chips={[
          <>
            <Dot />
            Running in Indian stations and parks
          </>,
          "8 models, four families",
          "Service and spares in India",
        ]}
        media={
          <figure>
            <Media
              src={img.pelSiteLalbagh}
              alt="PEL BriteBin solar smart dustbin at Lalbagh, Bengaluru"
              natural
              preload
            />
            <figcaption className="mt-3 text-[13px] text-muted">
              A BriteBin in service at Lalbagh, Bengaluru, wrapped with Kannada and English signage.
            </figcaption>
          </figure>
        }
      />

      <Section alt>
        <SectionHead title="What the partnership means for you">
          PEL designs and manufactures this equipment in County Mayo, Ireland, and sells it through distributors
          worldwide. In India, you buy it, install it and service it through us.
        </SectionHead>
        <CardGrid>
          <FeatureCard icon="truck" title="Supply">
            We import, clear and deliver the machine to your site, with the specification, colour and litter aperture
            chosen for where it will stand.
          </FeatureCard>
          <FeatureCard icon="wrench" title="Installation and training">
            Our engineers fix the unit, commission the sensor onto the network and train your housekeeping or
            facilities team before we leave.
          </FeatureCard>
          <FeatureCard icon="shield" title="Service and resale">
            Warranty support, spares, annual maintenance contracts and recommissioning, all handled locally. We also
            resell to facility contractors and dealers.
          </FeatureCard>
        </CardGrid>
      </Section>

      <Section>
        <SectionHead title="Already standing in Indian public spaces">
          These are BriteBins in daily use here, not studio renders. The machine is the same everywhere; the wrap,
          the signage language and the aperture change to suit the site.
        </SectionHead>
        <Gallery
          four
          items={[
            {
              src: img.pelSiteConcourse,
              alt: "BriteBin on a railway station concourse",
              caption: "Station concourse, with passenger traffic on both sides",
            },
            {
              src: img.pelSiteWall,
              alt: "BriteBin placed against a wall near the washrooms",
              caption: "Placed near the washrooms, out of the walking line",
            },
            {
              src: img.pelSiteForecourt,
              alt: "BriteBin outdoors on a station forecourt",
              caption: "Outdoors on a forecourt, where trolleys and vehicles pass",
            },
            {
              src: img.pelSiteSide,
              alt: "Side view of a fully wrapped BriteBin",
              caption: "A fully wrapped body, with Swachh Rail marks",
            },
          ]}
        />
        <p className={cx(subClass, "mt-[22px]")}>
          <b>Your wrap, your message.</b> The graphic wrap is printed to your artwork: your brand, a civic campaign,
          sponsor panels or regional-language instructions. The units above carry Swachh Bharat and Swachh Rail marks,
          Make in India, Kannada and English instructions and a QR code. Send the artwork with the order and the bins
          arrive wrapped.
        </p>
      </Section>

      <Section id="range" alt>
        <SectionHead label="The range · 1 of 2" title="BriteBin solar compacting smart bins">
          A street and public-area bin that compacts its own contents with power from a panel on its lid, then tells
          your control room how full it is. One bin holds several times the loose litter of a normal bin, so crews
          stop driving to bins that are half empty.
        </SectionHead>
        <Checks
          plain
          items={[
            "Automatic solar-powered compactor",
            "Real-time fill-level sensor",
            "IoT reporting over GSM",
            "Route optimisation from live fill data",
            "Anti-vandal flap, hands-free operation",
            "Fully customisable graphic wrap, including regional-language signage",
          ]}
        />
        <div className="mt-[22px]">
          <ModelGrid models={BRITEBINS} />
        </div>
      </Section>

      <Section>
        <SectionHead label="The range · 2 of 2" title="Balers, compactors and glass crushers">
          Back-of-house machines that shrink waste where it is made, so you pay to move material rather than air. Ask
          us which one fits your waste stream before you size it: the wrong machine in the wrong room is an expensive
          mistake.
        </SectionHead>
        <ModelGrid models={BACK_OF_HOUSE} />
      </Section>

      <Section alt>
        <Split top>
          <div>
            <h2 className={cx(h2Class, "mb-[18px]")}>What comes with every machine</h2>
            <Checks
              items={[
                "Delivery and installation at your site",
                "Operator training for your team",
                "One year warranty",
                "Two years of BriteBin platform subscription on connected bins",
                "Annual maintenance contracts from two to five years",
                "Spares and service handled by Vions Tech in India",
              ]}
            />
          </div>
          <div>
            <h2 className={cx(h2Class, "mb-[18px]")}>Where it earns its place</h2>
            <Applications
              twoCol
              items={[
                ["Airports", "Terminals, kerbside, car parks"],
                ["Municipal", "High streets, parks"],
                ["Malls & retail", "Food courts, back rooms"],
                ["Hotels & resorts", "Service corridors, bars"],
                ["Hospitals", "Utility rooms"],
                ["Campuses", "IT parks, universities"],
                ["Transport hubs", "Metro, rail, bus"],
                ["Events", "Stadiums, exhibitions"],
              ]}
            />
          </div>
        </Split>
      </Section>

      <Section narrow>
        <Faq
          title="Questions we get asked"
          items={[
            [
              "Does Vions Tech manufacture this equipment?",
              "No. PEL designs and manufactures it in Ireland. Vions Tech is authorised for its sale, service and resale in India, so you deal with us for supply, installation, training, warranty and spares. Our own manufacturing is the smart hardware you will find elsewhere on this site.",
            ],
            [
              "Why are there no prices on this page?",
              "The figure depends on the model, quantity, colour and aperture, the site, and the length of the maintenance contract. Send an enquiry and we will price the actual configuration.",
            ],
            [
              "How does a solar bin work through the monsoon?",
              "The panel charges an internal battery that runs the compactor and the sensor, so the bin keeps working through overcast days and at night. Its draw is low and it banks charge whenever there is daylight.",
            ],
            [
              "What does the fill-level data give us?",
              "Each connected bin reports how full it is to the BriteBin platform. Your team sees the whole estate on one screen and sends crews only to the bins that need emptying, which is where the saving on a collection round comes from.",
            ],
            [
              "Can we see one before committing?",
              "Tell us the site and what you are handling. We will walk the location, recommend a model and arrange a demonstration or a visit to a nearby reference installation.",
            ],
          ]}
        />
      </Section>

      <RelatedProducts items={["smartTouch", "swms", "contactless"]} />

      <ContactSection
        title="Tell us what you need to handle"
        intro="Send the site, the waste stream and rough volumes. We will reply within one working day with the model we would put there and a quotation."
        options={PEL_ENQUIRY_OPTIONS}
      />
    </>
  );
}

function ModelGrid({ models }: { models: Model[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
      {models.map((m) => (
        <div
          key={m.enquiry}
          className="group flex flex-col overflow-hidden rounded-[18px] border border-line bg-card shadow-card"
        >
          <div className="relative h-[210px] overflow-hidden bg-white">
            <Image
              src={m.image}
              alt={`PEL ${m.name} ${m.model}`}
              fill
              sizes="(min-width: 961px) 280px, (min-width: 601px) 50vw, 100vw"
              className={cx("object-contain p-4", zoomImg)}
            />
          </div>
          <div className="flex flex-1 flex-col px-[18px] pt-[18px] pb-5">
            <h3 className="mb-0.5 text-[17px] font-semibold">{m.name}</h3>
            <div className="mb-2.5 text-[13px] text-muted">{m.model}</div>
            <p className="mb-3 text-[14.5px] text-ink-2">{m.text}</p>
            {m.points && (
              <ul className="mb-3.5 list-disc pl-[18px] text-sm text-ink-2 [&_li]:my-[3px]">
                {m.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
            <PickLink product={m.enquiry} className="mt-auto self-start">
              Request details
            </PickLink>
          </div>
        </div>
      ))}
    </div>
  );
}
