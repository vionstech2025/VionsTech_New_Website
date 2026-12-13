import Link from "next/link";
import { PortraitVideoStage } from "@/components/loop-video";
import {
  Applications,
  ContactSection,
  Faq,
  JsonLd,
  ProductHero,
  RelatedProducts,
  SpecTable,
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
  h2Class,
  Label,
  Media,
  Section,
  SectionHead,
  Split,
  StepCard,
  subClass,
  Tag,
} from "@/components/ui";
import { WaterCalculator } from "@/components/water-calculator";
import { img, video } from "@/lib/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/lib/site";

const product = PRODUCTS.swms;

export const metadata = pageMetadata({
  title: "Water Dispenser TDS Display & Bottle Counter | Vions Tech",
  description:
    "Retrofit TDS display for water dispensers, coolers and bottle fillers: live water quality, litres dispensed and plastic bottles saved. Fits in under 1 hour. Made in Bengaluru.",
  path: product.href,
  image: "/og/smart-water-monitoring-display-system.jpg",
});

export default function SmartWaterMonitoringPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("swms")} />

      <ProductHero
        crumb={product.name}
        tag={<Tag>Flagship · Retrofit · Monitor · Conserve</Tag>}
        title={
          <>
            Water dispenser TDS display. <Em>Your dispenser has a story; now it can tell it.</Em>
          </>
        }
        lead="The Smart Water Monitoring & Display System fits onto the dispenser, cooler or bottle filler you already own. It shows everyone who uses it how pure the water is (live TDS), how much has been poured, and how many plastic bottles that replaced. No new machine. No plumbing rework."
        ctas={
          <Ctas>
            <Button href="#quote">Request a quote</Button>
          </Ctas>
        }
        chips={[
          <>
            <Dot />
            Running at Bengaluru airport, Terminal 1
          </>,
          "Under 1 hour to fit",
          "12V DC plug and play",
          "4.3\" / 5\" touch display",
        ]}
        media={
          <PortraitVideoStage
            src={video.swmsAirport}
            label="The monitoring display on a drinking fountain at Bengaluru airport"
          />
        }
      />

      <Section alt>
        <SectionHead title="What the display shows">
          Is the filter still good? How much water went through this month? How many bottles did we actually save,
          rather than the number someone guessed for the ESG slide? The display answers those three questions on the
          machine itself.
        </SectionHead>
        <CardGrid>
          <FeatureCard icon="drop" stat="118" statUnit="ppm TDS" title="Live water quality">
            A TDS probe samples the water continuously. When TDS crosses your limit (500 ppm by default), the screen
            switches to a filter-service notice, so your maintenance team knows first.
          </FeatureCard>
          <FeatureCard icon="waves" stat="1,284" statUnit="litres" title="Water dispensed">
            A flow sensor counts every pour. The running total survives power cuts, giving true lifetime consumption
            per dispenser for filter scheduling and footfall insight.
          </FeatureCard>
          <FeatureCard icon="bottle" stat="2,568" statUnit="bottles" title="Plastic bottles saved">
            Every 500 ml poured is one single-use bottle not bought. The counter turns your water point into a
            visible sustainability number for ESG reports.
          </FeatureCard>
        </CardGrid>
        <p className="mt-3 text-[13px] text-muted">
          Example readings. Your display shows the measured values for your own dispenser.
        </p>
      </Section>

      <Section>
        <Split>
          <Media
            src={img.swmsDisplayFountain}
            alt="Smart water monitoring display fitted above an airport drinking fountain"
            natural
          />
          <div>
            <Label>Intended use</Label>
            <h2 className={cx(h2Class, "mb-2.5")}>Upgrade the dispenser you already have</h2>
            <p className={cx(subClass, "mb-[18px]")}>
              Replacing a working dispenser with a “smart” one costs lakhs and creates e-waste. The Vions unit fits
              the existing machine: a flow sensor inline on the outlet, a TDS probe in the water path, and the display
              where people can see it. The dispenser keeps doing what it does; it just starts reporting.
            </p>
            <Checks
              items={[
                "Works with fountains, bottle fillers, coolers and RO dispensers",
                "One flow sensor can cover a bottle filler plus the bubblers beside it",
                "Pairs with the Vions contactless module for a touch-free, monitored water point",
                <>
                  Need Cold, Normal and Hot on touch? See the{" "}
                  <Link className="font-semibold text-brand" href={PRODUCTS.smartTouch.href}>
                    Smart Touch Water Dispensing System
                  </Link>
                </>,
              ]}
            />
          </div>
        </Split>
      </Section>

      <Section alt>
        <SectionHead title="Live in under an hour">
          Every lead is pre-wired with keyed connectors. No soldering or programming on site.
        </SectionHead>
        <CardGrid>
          <StepCard step={1} title="Survey the dispenser">
            Share a photo and the model. We confirm where the display mounts and where the sensors go. Most units
            need nothing beyond an inline fitting.
          </StepCard>
          <StepCard step={2} title="Fit in under an hour">
            Our technician, or your facility team with the supplied guide, fits the flow sensor, TDS probe,
            controller and display, then plugs in 12V DC.
          </StepCard>
          <StepCard step={3} title="It starts counting">
            The display goes live straight away. TDS is factory calibrated, and lifetime totals start from zero on
            your site.
          </StepCard>
        </CardGrid>
      </Section>

      <Section>
        <SectionHead title="See what one dispenser adds up to">
          Move the slider to your daily usage. These are the numbers your display will be reporting a year from now.
        </SectionHead>
        <WaterCalculator />
        <p className="mt-3 text-[13px] text-muted">
          Assumes 500 ml per bottle and 12 g of PET per bottle. Your own display shows measured totals, not
          estimates.
        </p>
      </Section>

      <Section alt>
        <SectionHead title="Built for places where water is shared">
          Anywhere with high footfall, a sustainability target and a maintenance team that would rather be told than
          find out.
        </SectionHead>
        <Applications
          items={[
            ["Airports", "Terminals, lounges, gates"],
            ["Railway & metro", "Platforms and concourses"],
            ["Corporate campuses", "Pantries and floors"],
            ["Hospitals", "OPD and waiting areas"],
            ["Schools & colleges", "Hostels and corridors"],
            ["Malls & stadiums", "Food courts and stands"],
            ["Government buildings", "Public service halls"],
            ["Factories", "Shop floors and canteens"],
          ]}
        />
      </Section>

      <Section>
        <h2 className={cx(h2Class, "mb-[18px]")}>Specifications</h2>
        <SpecTable
          rows={[
            ["What it measures", "TDS (ppm), volume dispensed (litres), bottles saved (500 ml basis)"],
            ["Display", "4.3-inch or 5-inch colour touch display in a steel-mountable housing"],
            ["Controller", "Compact sealed unit, 10.3 × 7.3 × 3.0 cm, mounts inside or behind the dispenser"],
            [
              "Sensors",
              "Inline hall-effect flow sensor; TDS probe with factory calibration (1413 µS/cm standard)",
            ],
            ["Operating voltage", "12V DC"],
            ["Power rating", "36W; runs from a standard 12V / 3A adapter or the dispenser’s existing supply"],
            ["Connection", "Plug and play: pre-wired sensor, display and power leads with keyed connectors"],
            ["Data retention", "Lifetime litres and bottle totals in non-volatile memory; unaffected by power cuts"],
            ["Alerts", "“Filter service” message when TDS exceeds the set limit (default 500 ppm)"],
            ["Compatibility", "Most water coolers, fountains, bottle fillers and RO dispensers"],
            [
              "Options",
              "Contactless (IR) dispensing; Smart Touch Cold/Normal/Hot dispensing; custom screen branding; cloud reporting on request",
            ],
            ["Made in", "Bengaluru, India, by Vions Tech Pvt Ltd"],
          ]}
        />
      </Section>

      <Section alt narrow>
        <Faq
          title="Common questions"
          items={[
            [
              "Does it change how the dispenser works?",
              "No. The monitoring unit only measures flow and water quality and displays them. Dispensing works exactly as before. For touch-free operation, add the Vions contactless module.",
            ],
            [
              "How accurate is the TDS reading?",
              "Each unit is calibrated using a 1413 µS/cm conductivity standard before dispatch. Readings refresh every minute. It is a monitoring aid for filter maintenance, not a certified laboratory instrument.",
            ],
            [
              "What happens during a power cut?",
              "Nothing is lost. Litres and bottle totals are kept in non-volatile memory and continue from where they left off.",
            ],
            [
              "Can we put our own branding on the screen?",
              "Yes. Layout, logo and messages can be customised, and the bottle counter can be shown on external signage on request.",
            ],
            [
              "Do you install it?",
              "In Bengaluru and major metros, yes. Elsewhere we ship with a fitting guide and support your team over a video call. Bulk deployments include on-site commissioning.",
            ],
            [
              "Is there an annual maintenance option?",
              "Yes. An AMC covers yearly TDS recalibration, sensor replacement and firmware updates.",
            ],
          ]}
        />
      </Section>

      <RelatedProducts items={["smartTouch", "contactless", "facility"]} />

      <ContactSection
        title="Get a price"
        intro="Tell us how many dispensers you run and where. We will come back with pricing and a site plan, usually the same day."
        defaultOption={product.name}
      />
    </>
  );
}
