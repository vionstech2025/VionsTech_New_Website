import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProductReel } from "@/components/product-reel";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { ContactSection, JsonLd } from "@/components/sections";
import {
  Button,
  Checks,
  Container,
  Ctas,
  Dot,
  Em,
  FeatureCard,
  Gallery,
  h2Class,
  Label,
  Section,
  SectionHead,
  Split,
  subClass,
  Tag,
  cx,
  WholeImage,
  zoomImg,
} from "@/components/ui";
import { img } from "@/lib/media";
import { OASIS_HREF, OASIS_PRODUCTS, oasisHref, oasisName } from "@/lib/oasis";
import { pageMetadata } from "@/lib/seo";
import { PRODUCTS, SITE, absoluteUrl } from "@/lib/site";

const description =
  "Smart water dispensers with live TDS display, touchless sensor taps and solar smart dustbins for airports, offices and public spaces. Made in Bengaluru by Vions Tech.";

export const metadata = pageMetadata({
  title: "Smart Water Dispensers & Smart Dustbins in India | Vions Tech",
  description,
  path: "/",
  image: "/og/home.jpg",
});

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": absoluteUrl("/#org"),
      name: SITE.name,
      url: absoluteUrl("/"),
      logo: absoluteUrl(SITE.logoPath),
      email: SITE.email,
      telephone: SITE.phoneSchema,
      description,
      areaServed: "IN",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    { "@type": "WebSite", name: SITE.name, url: absoluteUrl("/") },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={orgJsonLd} />
      <RevealOnScroll />

      {/* Hero */}
      <section className="pt-14 pb-16">
        <Container className="grid items-center gap-[52px] md:grid-cols-[1.05fr_.95fr]">
          <div>
            <Label>Vions Tech · Bengaluru</Label>
            <h1 className="mb-5 text-[32px] leading-[1.08] font-bold sm:text-[38px] md:text-[50px]">
              Smart water dispensers and smart dustbins.{" "}
              <Em>The equipment you own, made smart.</Em>
            </h1>
            <p className="mb-7 max-w-[580px] text-lg text-ink-2">
              We design and manufacture compact hardware that makes water
              dispensers and facilities touch-free, measurable and connected. We
              are also the authorised Indian partner for PEL waste reduction
              equipment.
            </p>
            <Ctas>
              <Button href="#products">See the products</Button>
              <Button href="#quote" tone="line">
                Talk to us
              </Button>
            </Ctas>
            <div className="mt-[34px] grid grid-cols-3 gap-x-[22px] gap-y-[18px] sm:flex sm:flex-wrap sm:gap-9">
              {[
                ["<1 hr", "typical install"],
                ["12 V", "plug and play"],
                ["OASIS & PEL", "authorised in India"],
              ].map(([value, label]) => (
                <div key={label}>
                  <b className="block font-display text-[26px]">{value}</b>
                  <span className="text-[13.5px] text-muted">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <ProductReel />
        </Container>
      </section>

      {/* Trust bar */}
      <div className="border-y border-line bg-card">
        <Container className="grid gap-4 py-[18px] text-sm text-ink-2 sm:grid-cols-2 md:grid-cols-[repeat(4,auto)] md:justify-between">
          <div className="flex items-center gap-2.5">
            <Dot />
            Running at Bengaluru airport, Terminal 1
          </div>
          <div>Technology partner to Oasis WFS</div>
          <div>Authorised PEL &amp; OASIS partner in India</div>
          <div>Designed &amp; manufactured in Bengaluru</div>
        </Container>
      </div>

      {/* Products */}
      <Section id="products">
        <SectionHead title="What we build" reveal>
          Every Vions product starts from the same idea: the machine already
          works, it just can’t sense, count or talk. We add the part that can.
        </SectionHead>

        <Category>Smart water</Category>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          <ProductCard
            href={PRODUCTS.smartTouch.href}
            image={img.smartTouchDispenser}
            alt="Smart touch water dispenser with Cold, Normal and Hot buttons on a 5-inch screen"
            tag={<Tag tone="hot">New</Tag>}
            title="Smart Touch Water Dispensing System"
            minis={["Cold · Normal · Hot", "Hot water lock", "30 s auto stop"]}
            more="Explore Smart Touch"
          >
            One 5-inch touch screen runs the Cold, Normal and Hot outlets of a
            dispenser, with a hot water child lock, live TDS and a plastic
            bottle counter.
          </ProductCard>
          <ProductCard
            href={PRODUCTS.swms.href}
            image={img.swmsDisplayFountain}
            alt="Water dispenser TDS display showing litres and plastic bottles saved"
            tag={<Tag>Flagship</Tag>}
            title="Smart Water Monitoring & Display System"
            minis={["Live TDS", "Litres dispensed", "Under 1 hr to fit"]}
          >
            A touch display and sealed controller that fit onto a dispenser you
            already own. Shows live TDS, litres poured and plastic bottles
            saved.
          </ProductCard>
          <ProductCard
            href={PRODUCTS.contactless.href}
            image={img.contactlessBottleFiller}
            alt="Touchless bottle filler with an infrared sensor tap"
            whole
            tag={<Tag tone="grey">Most deployed</Tag>}
            title="Contactless Water Dispensing System"
            minis={["IR sensor", "Single & triple outlet", "Retrofit"]}
          >
            An IR-sensor module that makes coolers, fountains and bottle fillers
            touch-free, with false-trigger protection and minimal water wastage.
          </ProductCard>
        </div>

        <Category>Drinking water, facilities &amp; waste</Category>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          <ProductCard
            href={PRODUCTS.oasis.href}
            image={OASIS_PRODUCTS[4].image}
            alt={OASIS_PRODUCTS[4].imageAlt}
            imgClassName="object-contain! bg-white p-4"
            tag={<Tag tone="leaf">Authorised distributor</Tag>}
            title="OASIS Drinking Fountains & Bottle Fillers"
            minis={[`${OASIS_PRODUCTS.length} models`, "Chilled & ambient", "Tech sheets"]}
            more="See the OASIS range"
          >
            Radii™ and VersaFiller® drinking fountains and fountain + bottle
            filler combos, supplied, installed and serviced in India by Vions
            Tech.
          </ProductCard>
          <ProductCard
            href={PRODUCTS.facility.href}
            image={img.facilityOffice}
            alt="Smart Facility Monitoring display in an office"
            whole
            tag={<Tag tone="grey">Facilities</Tag>}
            title="Smart Facility Monitoring System"
            minis={["Air quality", "Bin fill level", "Occupancy"]}
          >
            Washroom air quality, dustbin fill levels and occupancy on one
            display and one dashboard, so housekeeping goes where it is needed.
          </ProductCard>
          <ProductCard
            href={PRODUCTS.pel.href}
            image={img.pelSiteLalbagh}
            alt="PEL BriteBin solar smart dustbin at Lalbagh, Bengaluru"
            whole
            tag={<Tag tone="leaf">Authorised partner</Tag>}
            title="PEL Waste Reduction Equipment"
            minis={["8 models", "Solar smart bins", "Install & AMC"]}
            more="See the PEL range"
          >
            BriteBin solar compacting smart bins, balers, bin compactors and
            glass crushers, supplied, installed and serviced in India by Vions
            Tech.
          </ProductCard>
        </div>
      </Section>

      {/* OASIS */}
      <Section id="oasis" alt>
        <Split>
          <div>
            <Tag tone="leaf">✓ Authorised OASIS distributor in India</Tag>
            <h2 className={cx(h2Class, "mt-3.5 mb-2.5")}>
              Drinking fountains and bottle fillers from OASIS
            </h2>
            <p className={cx(subClass, "mb-[18px]")}>
              One wall-mounted point where people drink on the spot or refill a
              reusable bottle. OASIS International builds the Radii™ and
              VersaFiller® ranges; Vions Tech supplies, installs and services
              them across India.
            </p>
            <Checks
              items={[
                "Six models, chilled and non-chilled",
                "ADA, ANSI/NSF 61 and CE compliant, antimicrobial surfaces",
                "Tech sheet and roughing-in drawing for every model",
                "Add our Smart Water Monitoring display for live TDS and bottles saved",
              ]}
            />
            <Ctas>
              <Button href={OASIS_HREF} tone="leaf">
                See the OASIS range
              </Button>
              <Button href="#quote" tone="line">
                Ask about a site
              </Button>
            </Ctas>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {OASIS_PRODUCTS.map((p, i) => (
              <PelItem
                key={p.slug}
                href={oasisHref(p)}
                image={p.image}
                alt={p.imageAlt}
                title={`OASIS ${oasisName(p)}`}
              >
                {OASIS_HOME_NOTES[i]}
              </PelItem>
            ))}
          </div>
        </Split>
      </Section>

      {/* PEL */}
      <Section id="pel" alt>
        <Split>
          <div>
            <Tag tone="leaf">✓ Authorised PEL &amp; OASIS partner in India</Tag>
            <h2 className={cx(h2Class, "mt-3.5 mb-2.5")}>
              Waste reduction equipment from PEL
            </h2>
            <p className={cx(subClass, "mb-[18px]")}>
              For waste, you want the machine itself rather than a sensor added
              to something older. Vions Tech is authorised for the sale, service
              and resale of PEL equipment across India. PEL manufactures in
              Ireland; we supply, install, train and service it here.
            </p>
            <Checks
              items={[
                "Site installation and operator training",
                "One year warranty, with AMC from two to five years",
                "Spares and service handled locally by Vions Tech",
              ]}
            />
            <Ctas>
              <Button href={PRODUCTS.pel.href} tone="leaf">
                See the PEL range
              </Button>
              <Button href="#quote" tone="line">
                Ask about a site
              </Button>
            </Ctas>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <PelItem
              image={img.pelBb120}
              alt="PEL BriteBin solar smart bin"
              title="BriteBin solar smart bins"
            >
              120, 150, 240 and 360 litre
            </PelItem>
            <PelItem
              image={img.pelBaler}
              alt="PEL cardboard and plastic baler"
              title="Cardboard & plastic baler"
            >
              Model 1500A
            </PelItem>
            <PelItem
              image={img.pelCompactor}
              alt="PEL bin compactor"
              title="Bin compactor"
            >
              Model PEL 1100
            </PelItem>
            <PelItem
              image={img.pelBb06}
              alt="PEL glass bottle crusher"
              title="Glass bottle crushers"
            >
              Models BB01 and BB06
            </PelItem>
          </div>
        </Split>
      </Section>

      {/* Retrofit + where it runs */}
      <Section>
        <Split top>
          <div>
            <h2 className={cx(h2Class, "mb-2.5")}>
              Why retrofit instead of replace
            </h2>
            <Checks
              items={[
                "A fraction of the capital cost of new equipment, with the same outcome",
                "No e-waste, no plumbing rework, almost no downtime",
                "Plug-and-play hardware your facility team can fit with a guide",
                "Designed, built and supported from Bengaluru, with spares and calibration on call",
              ]}
            />
          </div>
          <div>
            <h2 className={cx(h2Class, "mb-2.5")}>Where it&apos;s running</h2>
            <p className={subClass}>
              Airport terminals, corporate campuses, hospitals, parks, malls and
              schools. Our contactless module has been fitted to a wide range of
              existing dispensers, our monitoring display runs at Bengaluru
              airport&apos;s Terminal 1 through our partner Oasis WFS, and PEL
              BriteBins stand on Indian station concourses and in Lalbagh,
              Bengaluru.
            </p>
          </div>
        </Split>
        <div className="mt-[34px]">
          <Gallery
            reveal
            items={[
              {
                src: img.swmsDisplayFountain,
                alt: "Airport drinking fountain with the Vions display",
                caption: "Bengaluru airport T1",
                whole: true,
              },
              {
                src: img.pelSiteLalbagh,
                alt: "PEL BriteBin at Lalbagh, Bengaluru",
                caption: "PEL BriteBin at Lalbagh, Bengaluru",
              },
              {
                src: img.stController,
                alt: "Smart Touch water dispenser controller",
                caption: "Smart Touch controller, ready to fit",
                contain: true,
              },
            ]}
          />
        </div>
      </Section>

      {/* About */}
      <Section id="about" alt>
        <Split>
          <div>
            <Label>About us</Label>
            <h2 className={cx(h2Class, "mb-2.5")}>
              Engineering the next vision in technology
            </h2>
            <p className={cx(subClass, "mb-3")}>
              Vions Tech is a hardware-first company. We do our own sensor
              selection, circuit design, firmware, enclosures and manufacturing.
              That is why our products are small, quick to fit and keep working
              in public spaces used by thousands of people a day.
            </p>
            <p className={subClass}>
              Every water unit is calibrated and bench-tested before it leaves
              Bengaluru.
            </p>
          </div>
          <div className="grid gap-[18px] sm:grid-cols-2">
            <FeatureCard icon="plug" title="Hardware" reveal>
              Sensors, PCBs and enclosures
            </FeatureCard>
            <FeatureCard icon="chart" title="Firmware" reveal>
              Field-proven control logic
            </FeatureCard>
            <FeatureCard icon="wrench" title="Manufacturing" reveal>
              Built and tested in Bengaluru
            </FeatureCard>
            <FeatureCard icon="shield" title="Service" reveal>
              Installation, AMC and spares
            </FeatureCard>
          </div>
        </Split>
      </Section>

      <ContactSection
        title="Tell us what you want to make smart"
        intro="Send a photo of the equipment and where it is, or ask about PEL equipment for your site. We reply within one working day with a fit assessment and pricing."
        withUnitsAndSite={false}
      />
    </>
  );
}

function Category({ children }: { children: ReactNode }) {
  return (
    <div className="mt-[34px] mb-4 flex items-center gap-3 font-display text-[15px] font-semibold text-ink-2 after:h-px after:flex-1 after:bg-line after:content-['']">
      {children}
    </div>
  );
}

function ProductCard({
  href,
  image,
  alt,
  imgClassName,
  tag,
  title,
  minis,
  more = "Explore the product",
  wide,
  whole,
  children,
}: {
  href: string;
  image: StaticImageData;
  alt: string;
  imgClassName?: string;
  tag: ReactNode;
  title: string;
  minis: string[];
  more?: string;
  wide?: boolean;
  /** Portrait photo: show it in full over a blurred copy instead of cropping it */
  whole?: boolean;
  children: ReactNode;
}) {
  const sizes = wide
    ? "(min-width: 601px) 50vw, 100vw"
    : "(min-width: 961px) 380px, (min-width: 601px) 50vw, 100vw";
  return (
    <Link
      href={href}
      data-reveal
      className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-card shadow-card transition duration-200 hover:-translate-y-[3px] hover:border-[#b9c6d8]"
    >
      <div className="relative h-[220px] overflow-hidden bg-media">
        {whole ? (
          <WholeImage src={image} alt={alt} sizes={sizes} />
        ) : (
          <Image
            src={image}
            alt={alt}
            fill
            placeholder="blur"
            sizes={sizes}
            className={cx("object-cover", zoomImg, imgClassName)}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col px-[22px] pt-[22px] pb-6">
        <div>{tag}</div>
        <h3 className="mt-3 mb-2 text-xl font-semibold">{title}</h3>
        <p className="mb-4 text-[15px] text-ink-2">{children}</p>
        <ul className="mb-[18px] flex flex-wrap gap-2">
          {minis.map((m) => (
            <li
              key={m}
              className="rounded-lg border border-line bg-paper px-2.5 py-[3px] text-[13px] text-ink-2"
            >
              {m}
            </li>
          ))}
        </ul>
        <span className="mt-auto text-[15px] font-semibold text-brand">
          {more} →
        </span>
      </div>
    </Link>
  );
}

// Short lines under each OASIS model on the home page, in OASIS_PRODUCTS order
const OASIS_HOME_NOTES = [
  "Split-level drinking fountain",
  "Split-level fountain + bottle filler",
  "Touch-free IR bottle filler",
  "Split-level, no power needed",
  "VersaFiller bi-level combo",
  "VersaFiller, 413 mm wide",
];

function PelItem({
  image,
  alt,
  title,
  href,
  children,
}: {
  image: StaticImageData;
  alt: string;
  title: string;
  href?: string;
  children: ReactNode;
}) {
  const Box = href ? Link : "div";
  return (
    <Box
      href={href as string}
      data-reveal
      className={cx(
        "group flex items-center gap-3.5 rounded-2xl border border-line bg-paper p-3.5",
        href && "transition-colors hover:border-brand",
      )}
    >
      <div className="h-[92px] w-[72px] flex-none overflow-hidden rounded-[10px] bg-white">
        <Image
          src={image}
          alt={alt}
          width={72}
          height={92}
          className={cx("size-full object-contain p-1", zoomImg)}
        />
      </div>
      <div>
        <b className="block font-display text-[15px] font-semibold">{title}</b>
        <span className="text-[13.5px] text-muted">{children}</span>
      </div>
    </Box>
  );
}
