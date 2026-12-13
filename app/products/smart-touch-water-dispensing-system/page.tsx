import { LoopVideo } from "@/components/loop-video";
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
  cardClass,
  Checks,
  Ctas,
  cx,
  Em,
  FeatureCard,
  h2Class,
  Label,
  Section,
  SectionHead,
  Split,
  subClass,
  Tag,
  VideoFrame,
  WhiteMedia,
} from "@/components/ui";
import { img, video } from "@/lib/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/lib/site";

const product = PRODUCTS.smartTouch;

export const metadata = pageMetadata({
  title: "Smart Touch Water Dispenser: Hot, Cold, Live TDS | Vions Tech",
  description:
    "Touch screen water dispenser control for hot, cold and normal water, with hot water child lock, live TDS display, filter alert and plastic bottle counter. Made in Bengaluru.",
  path: product.href,
  image: "/og/smart-touch-water-dispensing-system.jpg",
});

/*
  The original page showed a screenshot above each step. Those four images
  (st-screen-cold-run, st-screen-saved, st-screen-hot-unlocked, st-screen-caution)
  were not in the package; add them to lib/media.ts and set `image` here to show them.
*/
const SCREENS = [
  { title: "Tap to dispense", text: "Water flows, with a live countdown to auto stop." },
  { title: "Bottle counted", text: "“Stay Hydrated !” then “You Saved 1 Plastic Bottle”." },
  { title: "Unlock hot water", text: "LOCK turns green. HOT must be tapped within 7 s." },
  { title: "Caution countdown", text: "3, 2, 1, then hot water flows. It locks again after use." },
];

export default function SmartTouchPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("smartTouch")} />

      <ProductHero
        crumb={product.name}
        tag={<Tag tone="hot">New · Cold · Normal · Hot</Tag>}
        title={
          <>
            Smart Touch <Em>Water Dispenser</Em> with hot, cold and live TDS
          </>
        }
        lead="One 5-inch touch screen runs the Cold, Normal and Hot outlets of a water dispenser. It shows the live TDS of the water and counts every plastic bottle your users save."
        ctas={
          <Ctas>
            <Button href="#quote">Request a quote</Button>
            <Button href="#how" tone="line">
              See how it works
            </Button>
          </Ctas>
        }
        chips={["Hot water child lock", "30 s auto stop", "Live TDS", "Bottle counter", "12V DC"]}
        media={
          <VideoFrame className="aspect-[3/2]">
            <LoopVideo
              src={video.smartTouchAirport}
              label="A traveller taps COLD on the Smart Touch screen and fills a bottle"
            />
          </VideoFrame>
        }
      />

      <Section alt>
        <SectionHead title="Built for busy public spaces">
          Airports, IT parks and offices see thousands of refills a day. Every function on the screen is there to
          keep that fast, safe and easy to understand at first use.
        </SectionHead>
        <CardGrid>
          <FeatureCard icon="tap" title="One tap per water">
            Tap COLD, NORMAL or HOT and water starts. Tap the same button again to stop. The screen names the water
            that is running.
          </FeatureCard>
          <FeatureCard icon="lock" title="Hot water child lock">
            HOT stays locked. Users tap LOCK, then HOT within 7 seconds, followed by a 3-second caution countdown
            before hot water flows.
          </FeatureCard>
          <FeatureCard icon="timer" title="30-second auto stop">
            Every dispense stops on its own after 30 seconds, so a forgotten tap never wastes water.
          </FeatureCard>
          <FeatureCard icon="drop" title="Live TDS">
            A factory-calibrated probe reads the drinking water and updates the TDS on screen every minute.
          </FeatureCard>
          <FeatureCard icon="filter" title="Filter service alert">
            If TDS rises above the permissible limit for drinking water, the screen shows “Filter Service
            Required”, so the maintenance team knows before users notice.
          </FeatureCard>
          <FeatureCard icon="bottle" title="Plastic bottles saved">
            15 seconds of flow counts as one 500 ml bottle. The total stays on screen and is kept through power
            cuts.
          </FeatureCard>
        </CardGrid>
      </Section>

      <Section id="how">
        <SectionHead title="How it works">Tap to start, tap again to stop. Every fill is counted.</SectionHead>
        <div className="grid items-start gap-7 md:grid-cols-[.85fr_1.15fr]">
          <VideoFrame className="aspect-[720/896] max-md:mx-auto max-md:max-w-[460px]">
            <LoopVideo
              src={video.smartTouchCloseup}
              label="Tap COLD, the bottle fills, tap again to stop and the bottle count goes up by one"
            />
          </VideoFrame>
          <div>
            <p className={cx(subClass, "mb-4")}>The screens your users see:</p>
            <ol className="grid grid-cols-2 gap-4">
              {SCREENS.map((s, i) => (
                <li key={s.title} className={cx(cardClass, "px-[18px] pt-4 pb-5")}>
                  <b className="mb-1 flex items-center font-display text-base">
                    <span className="mr-2 inline-grid size-6 flex-none place-items-center rounded-full bg-brand text-[13px] text-white">
                      {i + 1}
                    </span>
                    {s.title}
                  </b>
                  <span className="text-[14.5px] text-ink-2">{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section alt>
        <Split>
          <WhiteMedia
            src={img.stController}
            alt="Smart Touch water dispenser controller with display, TDS probe, Cold, Normal and Hot valve and 12V connections"
          />
          <div>
            <Label>Intended use</Label>
            <h2 className={cx(h2Class, "mb-2.5")}>Electronic control for the dispenser&apos;s three outlets</h2>
            <p className={cx(subClass, "mb-[18px]")}>
              Designed for operators of shared drinking water points. The controller opens the Cold, Normal or Hot
              solenoid valve on a touch, keeps hot water locked until it is asked for, and shows water quality to the
              people drinking it. The dispenser&apos;s cooling and heating stay as they are.
            </p>
            <Checks
              items={[
                <>
                  <b>3 solenoid outputs</b>: Cold, Normal and Hot, each marked on its plug
                </>,
                <>
                  <b>Display</b>: one 4-pin cable to the 5-inch touch screen
                </>,
                <>
                  <b>TDS probe</b>: fitted in the normal water line
                </>,
                <>
                  <b>12V DC input</b>: low-voltage adapter supplied in the box
                </>,
              ]}
            />
          </div>
        </Split>
      </Section>

      <Section alt narrow className="border-t-0">
        <h2 className={cx(h2Class, "mb-[18px]")}>Specifications</h2>
          <SpecTable
            rows={[
              ["Input voltage", "12V DC"],
              ["Inputs", "2: touch display, TDS probe"],
              ["Outputs", "3 solenoid valves: Cold, Normal, Hot"],
              ["Output wattage", "60W total"],
              ["Display", "5-inch capacitive touch screen, portrait"],
              ["Dispense time", "Up to 30 s per tap, auto stop"],
              ["Hot water safety", "Child lock + 3 s caution countdown, relocks after every use"],
              [
                "TDS calibration",
                "Calibrated with a 1413 µS/cm standard plus low-range drinking water points, ±5% accuracy",
              ],
              ["Filter alert", "When TDS rises above the permissible limit for drinking water"],
              ["Data retention", "Bottle count kept through power cuts"],
              ["Made in", "Bengaluru, India, by Vions Tech Pvt Ltd"],
            ]}
          />
      </Section>

      <Section>
        <SectionHead title="Built for places where water is shared">
          Anywhere with high footfall and people who need hot, normal and cold water from one point.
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

      <Section className="pt-0!" narrow>
        <Faq
          title="Common questions"
          items={[
            [
              "Does it change the dispenser’s cooling or heating?",
              "No. The dispenser still chills and heats the water. Our controller decides which outlet opens, for how long, and when hot water is allowed.",
            ],
            [
              "How safe is the hot water outlet?",
              "HOT is locked by default. It needs LOCK, then HOT within 7 seconds, then a 3-second on-screen countdown. It locks again after every use, so a stray touch or a child pressing the screen cannot start hot water.",
            ],
            [
              "What happens in a power cut?",
              "The valves close, so no water flows. The bottle count is stored in memory and continues from the same number when power returns.",
            ],
            [
              "How accurate is the TDS reading?",
              "Every unit is calibrated before dispatch using a 1413 µS/cm conductivity standard, with additional points in the low ppm range of drinking water. Readings are accurate to within ±5%.",
            ],
            [
              "Can the screen carry our branding?",
              "Yes. Logos, colours and messages can be customised. Installed units already show the dispenser partner’s logo alongside ours.",
            ],
            [
              "Do you install it, and is there an AMC?",
              "In Bengaluru and major metros we install and commission. Elsewhere we ship with the installation guide and support your team on a video call. An AMC covers TDS recalibration, valve service and firmware updates.",
            ],
          ]}
        />
      </Section>

      <RelatedProducts items={["swms", "contactless", "facility"]} />

      <ContactSection
        title="Get a price"
        intro="Tell us how many dispensers you run and where. We will come back with pricing and a site plan, usually the same day."
        defaultOption={product.name}
      />
    </>
  );
}
