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
import { img } from "@/lib/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/lib/site";

const product = PRODUCTS.facility;

export const metadata = pageMetadata({
  title: "Smart Washroom & Facility Monitoring System | Vions Tech",
  description:
    "Smart washroom monitoring: air quality, odour, dustbin fill level and occupancy on a display and cloud dashboard, so housekeeping goes where it is needed. Made in Bengaluru.",
  path: product.href,
  image: "/og/smart-facility-monitoring.jpg",
});

export default function FacilityMonitoringPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("facility")} />

      <ProductHero
        crumb={product.name}
        tag={<Tag tone="grey">Washrooms · Bins · Occupancy</Tag>}
        title={
          <>
            Smart washroom monitoring. <Em>Clean when it&apos;s needed, not when the roster says.</Em>
          </>
        }
        lead="Housekeeping teams walk fixed rounds whether a washroom needs attention or not, and still miss the bin that overflowed at lunch. The Vions system measures air quality, dustbin fill levels and occupancy, and shows them on a display on site and a dashboard for the facility team."
        ctas={
          <Ctas>
            <Button href="#quote">Request a quote</Button>
            <Button href="#measures" tone="line">
              What it measures
            </Button>
          </Ctas>
        }
        chips={["Indoor air quality", "Dustbin fill level", "Occupancy count", "Cloud dashboard"]}
        media={
          <Media
            src={img.facilityOffice}
            alt="Smart Facility Monitoring display showing air quality, dustbin levels and occupancy"
            natural
            preload
          />
        }
      />

      <Section id="measures" alt>
        <SectionHead title="What it measures">One sensor node per washroom or zone, configured for the space.</SectionHead>
        <CardGrid>
          <FeatureCard icon="air" title="Indoor air quality">
            An air quality index with ammonia, hydrogen sulphide, methane and CO₂ readings, plus temperature and
            humidity. Odour problems show up as numbers before they show up as complaints.
          </FeatureCard>
          <FeatureCard icon="bin" title="Dustbin fill level">
            Each bin reports how full it is. Staff empty the bins that need it, grouped by zone, instead of walking
            every bin on a fixed round.
          </FeatureCard>
          <FeatureCard icon="people" title="Occupancy">
            A live count of people in the space, so cleaning is scheduled around real use and peak hours are visible.
          </FeatureCard>
        </CardGrid>
      </Section>

      <Section>
        <Split>
          <Media
            src={img.dustbinDashboard}
            alt="Smart dustbin monitoring dashboard with bins by zone"
            natural
          />
          <div>
            <Label>Dashboard</Label>
            <h2 className={cx(h2Class, "mb-2.5")}>Every zone on one screen</h2>
            <p className={cx(subClass, "mb-[18px]")}>
              Bins are grouped by zone, such as the entrance or the cafeteria, with fill level shown in colour. The
              facility manager sees the total number of bins, the average fill level and where each one is on the
              deployment map.
            </p>
            <Checks
              items={[
                "Fill level per bin, colour-coded by how urgent it is",
                "Zone view and deployment map",
                "Air quality and occupancy history per washroom",
                "On-site display for visitors and staff",
              ]}
            />
          </div>
        </Split>
      </Section>

      <Section alt>
        <SectionHead title="How it works" />
        <CardGrid>
          <StepCard step={1} title="Sense">
            Sensor nodes in each washroom and on each bin measure air quality, fill level and occupancy.
          </StepCard>
          <StepCard step={2} title="Show">
            Readings appear on the on-site display and go to the cloud dashboard for the facility team.
          </StepCard>
          <StepCard step={3} title="Act">
            Housekeeping is sent where it is needed: a full bin, a washroom with poor air quality, or a space at peak
            use.
          </StepCard>
        </CardGrid>
      </Section>

      <Section>
        <Split>
          <div>
            <Label>Waste equipment</Label>
            <h2 className={cx(h2Class, "mb-2.5")}>Need the bins themselves?</h2>
            <p className={cx(subClass, "mb-[18px]")}>
              For public areas and back-of-house waste, Vions Tech is the authorised Indian partner for PEL: BriteBin
              solar compacting smart bins that report their own fill level, plus balers, bin compactors and glass
              crushers.
            </p>
            <Button href={PRODUCTS.pel.href} tone="leaf">
              See the PEL range →
            </Button>
          </div>
          <Media
            src={img.pelSiteWall}
            alt="PEL BriteBin solar smart bin on a station concourse"
            natural
          />
        </Split>
      </Section>

      <Section alt>
        <SectionHead title="Where it is used" />
        <Applications
          items={[
            ["Corporate offices & IT parks", "Washrooms and pantries"],
            ["Airports & stations", "Public washrooms, concourses"],
            ["Malls", "Food courts and washrooms"],
            ["Hospitals", "Wards and public areas"],
            ["Campuses", "Hostels and academic blocks"],
            ["Hotels", "Back-of-house and public areas"],
            ["Government buildings", "Public service halls"],
            ["Factories", "Canteens and shop floors"],
          ]}
        />
      </Section>

      <Section narrow>
        <Faq
          title="Common questions"
          items={[
            [
              "Do we need new dustbins?",
              "Usually not. The fill-level sensor fits on the lid or rim of the bins you already use. For public areas that need a compacting bin, see the PEL BriteBin.",
            ],
            [
              "Which gases does the air quality sensor measure?",
              "The standard washroom node reports ammonia, hydrogen sulphide, methane and CO₂, combined into an air quality index, along with temperature and humidity.",
            ],
            [
              "Does the occupancy count use cameras?",
              "Tell us your privacy requirement and we will propose the sensing method for the space. The display shows a count, not images.",
            ],
            [
              "Can it work with our existing helpdesk or BMS?",
              "Yes, on request. Alerts and readings can be shared with your existing systems.",
            ],
          ]}
        />
      </Section>

      <RelatedProducts items={["smartTouch", "swms", "contactless"]} />

      <ContactSection
        title="Tell us about your facility"
        intro="How many washrooms, bins or zones, and where. We will come back with a sensor plan and pricing within one working day."
        defaultOption={product.name}
      />
    </>
  );
}
