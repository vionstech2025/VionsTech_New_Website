import type { Metadata } from "next";
import { Button, Ctas, h2Class, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found | Vions Tech",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Section narrow>
      <span className="mb-2 block text-[12.5px] font-semibold uppercase tracking-[.1em] text-brand">404</span>
      <h1 className={`${h2Class} mb-3`}>We couldn’t find that page</h1>
      <p className="mb-7 text-[17px] text-ink-2">
        The link may be old or mistyped. Our products are all one click from the home page.
      </p>
      <Ctas>
        <Button href="/">Go to the home page</Button>
        <Button href="/#products" tone="line">
          See the products
        </Button>
      </Ctas>
    </Section>
  );
}
