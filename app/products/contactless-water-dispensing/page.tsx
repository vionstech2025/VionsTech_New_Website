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
  Em,
  h2Class,
  Label,
  Media,
  Section,
  SectionHead,
  Split,
  StepCard,
  subClass,
  Tag,
  WhiteMedia,
} from "@/components/ui";
import { img, video } from "@/lib/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/lib/site";

const product = PRODUCTS.contactless;

export const metadata = pageMetadata({
  title: "Touchless Water Dispenser: Sensor Tap Retrofit | Vions Tech",
  description:
    "Make any water cooler, fountain or bottle filler touchless. IR sensor tap with false-trigger protection, no water wastage and plug-and-play fitting. Made in Bengaluru.",
  path: product.href,
  image: "/og/contactless-water-dispensing.jpg",
});

export default function ContactlessPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("contactless")} />

      <ProductHero
        crumb={product.name}
        tag={<Tag tone="grey">Most deployed · Touch-free retrofit</Tag>}
        title={
          <>
            Touchless water dispenser, <Em>using the dispenser you already own.</Em>
          </>
        }
        lead="A retrofit sensor tap module that turns a water cooler, fountain or bottle filler into a touchless water dispenser. An infrared sensor sees a hand or a bottle, the valve opens, the water flows, and it stops the moment you move away. Nobody touches anything. Nothing gets wasted."
        ctas={
          <Ctas>
            <Button href="#quote">Request a quote</Button>
            <Button href="#how" tone="line">
              How it works
            </Button>
          </Ctas>
        }
        chips={["Zero physical contact", "No false triggering", "Fitted at airports, hospitals, offices"]}
        media={
          <PortraitVideoStage
            src={video.contactlessBottleFiller}
            label="An infrared sensor fills a bottle with no button to touch"
          />
        }
      />

      <Section alt>
        <Split>
          <div>
            <Label>The problem</Label>
            <h2 className={cx(h2Class, "mb-2.5")}>Hygiene stopped being optional</h2>
            <p className={subClass}>
              What began as a pandemic necessity is now the standard people expect. Yet most public water points
              still need a push-button or a lever, touched by hundreds of hands a day, and many of them waste water
              while people fumble for the tap.
            </p>
          </div>
          <div>
            <Label>The Vions answer</Label>
            <Checks
              items={[
                "Zero physical contact for the user",
                "Higher hygiene and safety in high-footfall spaces",
                "Minimal water wastage: flow only while a hand or bottle is present",
                "Protection from false triggering by passers-by, sunlight or reflections",
                "Keeps the original dispenser; no capital replacement",
              ]}
            />
          </div>
        </Split>
      </Section>

      <Section id="how">
        <SectionHead title="How it works">Three things happen in under a second.</SectionHead>
        <CardGrid>
          <StepCard step={1} title="Sense">
            A high-precision infrared sensor mounted at the tap detects a hand or bottle in the dispensing zone, and
            ignores everything outside it.
          </StepCard>
          <StepCard step={2} title="Open">
            The sealed Vions controller drives a solenoid valve fitted inline on the dispenser’s water line. Water
            flows instantly.
          </StepCard>
          <StepCard step={3} title="Stop">
            Move away and the valve closes. A built-in maximum run time protects against anything left in front of
            the sensor.
          </StepCard>
        </CardGrid>
      </Section>

      <Section alt>
        <Split>
          <WhiteMedia
            src={img.contactlessController}
            alt="Contactless water dispenser controller with sensor, solenoid and 12V connections"
          />
          <div>
            <Label>The kit</Label>
            <h2 className={cx(h2Class, "mb-2.5")}>One controller, three plugs</h2>
            <p className={cx(subClass, "mb-[18px]")}>
              The sealed controller has a lead for the IR sensor, one for the solenoid valve and one for the 12V
              supply, each with a different keyed connector so they cannot be swapped.
            </p>
            <Checks
              items={[
                <>
                  <b>Sensor output</b>: to the infrared sensor at the tap
                </>,
                <>
                  <b>Solenoid output</b>: to the valve in the water line
                </>,
                <>
                  <b>12V input</b>: low-voltage DC supply
                </>,
                "Available as a single-outlet unit or a triple-outlet unit for multi-tap fountains",
              ]}
            />
          </div>
        </Split>
      </Section>

      <Section>
        <Split>
          <div>
            <Label>Add-on</Label>
            <h2 className={cx(h2Class, "mb-2.5")}>Add monitoring to the same water point</h2>
            <p className={cx(subClass, "mb-[18px]")}>
              The contactless module shares its 12V supply and controller family with the Smart Water Monitoring
              &amp; Display System. Fit both and you get a water point that is touch-free and shows live TDS, litres
              dispensed and bottles saved.
            </p>
            <Button href={PRODUCTS.swms.href} tone="line">
              See Smart Water Monitoring →
            </Button>
          </div>
          <Media
            src={img.swmsDisplayFountain}
            alt="Touch-free drinking fountains with the Vions monitoring display"
            natural
          />
        </Split>
      </Section>

      <Section alt>
        <SectionHead title="Already fitted where hygiene matters most">
          The module has been integrated with a wide range of existing dispensers across public and private spaces,
          helping clients modernise without replacing their machines.
        </SectionHead>
        <Applications
          items={[
            ["Airports", "Terminals and lounges"],
            ["Corporate offices", "Pantries and floors"],
            ["Hospitals", "OPD and wards"],
            ["Schools & colleges", "Corridors and hostels"],
            ["Parks & public spaces", "Municipal fountains"],
            ["Malls", "Food courts"],
            ["Railway & metro", "Platforms and concourses"],
            ["Factories", "Canteens and shop floors"],
          ]}
        />
      </Section>

      <Section narrow>
        <h2 className={cx(h2Class, "mb-[18px]")}>Specifications</h2>
        <SpecTable
          rows={[
            [
              "Sensing",
              "High-precision infrared proximity sensor, tuned for hands and bottles, with false-trigger rejection",
            ],
            [
              "Output",
              "Solenoid valve drive for the dispenser’s water line; triple-outlet version for multi-tap fountains",
            ],
            ["Controller", "Compact sealed controller with keyed sensor, solenoid and power connectors"],
            ["Operating voltage", "12V DC"],
            ["Output wattage", "36W"],
            ["Connection", "Plug and play: pre-wired, keyed leads; no soldering or programming on site"],
            [
              "Compatibility",
              "Water coolers, drinking fountains, bottle fillers and RO dispensers; can sit alongside existing push-buttons",
            ],
            ["Options", "Smart Water Monitoring & Display add-on; Smart Touch Cold/Normal/Hot dispensing"],
            ["Made in", "Bengaluru, India, by Vions Tech Pvt Ltd"],
          ]}
        />
      </Section>

      <Section alt narrow>
        <Faq
          title="Questions operators ask"
          items={[
            [
              "Will it trigger when someone just walks past?",
              "No. The sensor’s detection zone is short and aimed at the tap, and the firmware filters out brief or distant reflections. It responds to a hand or bottle placed where the water falls.",
            ],
            [
              "Does it change the water pressure or flow?",
              "No. The valve is fully open when dispensing, so the flow matches what the dispenser delivered before.",
            ],
            [
              "What if the power fails?",
              "The valve closes by default, so the dispenser cannot leak. If you need a manual fallback, the original push-button can be kept in parallel.",
            ],
            [
              "Can we fit it ourselves?",
              "Yes. The kit is plug and play with a fitting guide. We install in Bengaluru and major metros, and support other sites over a video call.",
            ],
          ]}
        />
      </Section>

      <RelatedProducts items={["smartTouch", "swms", "facility"]} />

      <ContactSection
        title="Make your water points touch-free"
        intro="Tell us how many dispensers and where. We will send pricing and a fitting assessment within one working day."
        defaultOption={product.name}
      />
    </>
  );
}
