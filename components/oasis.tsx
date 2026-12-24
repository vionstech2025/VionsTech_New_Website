/* Building blocks for the OASIS drinking water pages */
import Image from "next/image";
import Link from "next/link";
import { OASIS_CATEGORIES, oasisHref, oasisName, type OasisCardInfo, type OasisProduct } from "@/lib/oasis";
import { PickLink } from "./pick-link";
import { icons, type IconName } from "./icons";
import { cx, Tag, zoomImg } from "./ui";

/** Chilled, ambient, or a choice of both, from the spec table's cooling row */
function waterType(p: OasisProduct) {
  const vals = p.specs.find(([k]) => k === "Cooling performance")?.[1] ?? [];
  const chilled = vals.some((v) => v.startsWith("60"));
  const ambient = vals.some((v) => v === "Non-refrigerated");
  return chilled && ambient ? "Chilled or ambient" : chilled ? "Chilled" : "Ambient";
}

/** Grid card on the range page and in "Other models": photo, name, type, key facts, link */
export function OasisCard({ product }: { product: OasisProduct }) {
  const refrigerated = waterType(product) !== "Ambient";
  return (
    <Link
      href={oasisHref(product)}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-card shadow-card transition duration-200 hover:-translate-y-[3px] hover:border-[#b9c6d8]"
    >
      <div className="relative h-[260px] overflow-hidden bg-white">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          placeholder="blur"
          sizes="(min-width: 961px) 380px, (min-width: 601px) 50vw, 100vw"
          className={cx("object-contain p-5", zoomImg)}
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-line px-[22px] pt-5 pb-6">
        <span className="text-[12px] font-semibold uppercase tracking-[.08em] text-muted">
          {OASIS_CATEGORIES[product.category].short}
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          <Tag tone="grey">{product.series}</Tag>
          {refrigerated && <Tag>Chilled water</Tag>}
        </div>
        <h3 className="mt-3 text-xl font-semibold">{oasisName(product)}</h3>
        <p className="mb-1 text-[14.5px] font-medium text-brand">{product.type}</p>
        <p className="mb-4 text-[15px] text-ink-2">{product.cardNote}</p>
        <dl className="mb-5 grid grid-cols-2 gap-2 text-[13px]">
          {(
            [
              ["Size (H×W×D, mm)", product.keyFacts.dimensions.replace(" mm", "")],
              ["Water", waterType(product)],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-paper px-2.5 py-1.5">
              <dt className="text-muted">{k}</dt>
              <dd className="text-ink-2">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-auto font-semibold text-brand group-hover:underline">View product →</span>
      </div>
    </Link>
  );
}

/** Icon tiles with the main figures, like the "Technical specifications" strip on product pages */
export function OasisKeyFacts({ product }: { product: OasisProduct }) {
  const facts: [IconName, string, string][] = [
    ["waves", "Dimensions (H × W × D)", product.keyFacts.dimensions],
    ["drop", "Cooling", product.keyFacts.cooling],
    ["tap", "Activation", product.keyFacts.activation],
    ["truck", "Net weight", product.keyFacts.weight],
  ];
  return (
    <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-4">
      {facts.map(([icon, label, value]) => (
        <div key={label} className="flex items-start gap-3.5 rounded-[16px] border border-line bg-card p-[18px]">
          <div className="grid size-[42px] flex-none place-items-center rounded-xl bg-brand-soft text-brand [&_svg]:size-[22px]">
            {icons[icon]}
          </div>
          <div>
            <b className="block font-display text-[14.5px]">{label}</b>
            <span className="text-[14.5px] text-ink-2">{value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Full spec table; with two models it gets one column per model */
export function OasisSpecTable({ product }: { product: OasisProduct }) {
  const multi = product.models.length > 1;
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-card shadow-card">
      <table className="w-full min-w-[560px] border-collapse text-[15px]">
        <thead>
          <tr className="border-b border-line bg-paper">
            <th scope="col" className="w-[30%] px-[18px] py-[13px] text-left font-semibold">
              Model code
            </th>
            {product.models.map((m) => (
              <th key={m.code} scope="col" className="px-[18px] py-[13px] text-left font-semibold">
                {m.code}
                {m.partNo && <span className="ml-1.5 font-normal text-muted">{m.partNo}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {product.specs.map(([label, values]) => (
            <tr key={label} className="border-b border-line last:border-b-0">
              <th scope="row" className="px-[18px] py-[13px] text-left align-top font-medium text-muted">
                {label}
              </th>
              {values.length === 1 ? (
                <td colSpan={multi ? product.models.length : 1} className="px-[18px] py-[13px] align-top">
                  {values[0]}
                </td>
              ) : (
                values.map((v, i) => (
                  <td key={i} className="px-[18px] py-[13px] align-top">
                    {v}
                  </td>
                ))
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const pdfIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M12 12v6M9 15l3 3 3-3" />
  </svg>
);

/** Download row for the tech sheet PDF */
export function OasisDownload({ product }: { product: OasisProduct }) {
  return (
    <a
      href={product.techSheet}
      target="_blank"
      rel="noopener"
      className="flex items-center justify-between gap-4 rounded-[14px] border border-line bg-card px-5 py-4 transition hover:border-brand"
    >
      <span className="flex items-center gap-3.5">
        <span className="grid size-[42px] flex-none place-items-center rounded-xl bg-brand-soft text-brand [&_svg]:size-[22px]">
          {pdfIcon}
        </span>
        <span>
          <b className="block font-display text-[15.5px]">Technical sheet: {oasisName(product)}</b>
          <span className="text-[13.5px] text-muted">PDF · specifications and roughing-in drawing</span>
        </span>
      </span>
      <span className="font-semibold whitespace-nowrap text-brand">Download ↓</span>
    </a>
  );
}

/** Model card on the range page: photo, tags, bullets, fold-out specs, enquiry and tech sheet */
export function OasisModelCard({ product, info }: { product: OasisProduct; info: OasisCardInfo }) {
  const name = oasisName(product);
  return (
    <div
      id={product.models[0].code.toLowerCase()}
      className="flex scroll-mt-24 flex-col overflow-hidden rounded-[18px] border border-line bg-card shadow-card"
    >
      <Link href={oasisHref(product)} className="group relative block h-[260px] overflow-hidden bg-white">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          placeholder="blur"
          sizes="(min-width: 961px) 380px, (min-width: 601px) 50vw, 100vw"
          className={cx("object-contain p-4", zoomImg)}
        />
      </Link>
      <div className="flex flex-1 flex-col px-[18px] pt-[18px] pb-5">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          <Tag tone="grey">{product.series}</Tag>
          <Tag tone={info.water.tone}>{info.water.label}</Tag>
        </div>
        <h3 className="text-[17px] font-semibold">
          <Link href={oasisHref(product)} className="hover:text-brand">
            {name}
          </Link>
        </h3>
        <div className="mb-2.5 text-[13px] text-muted">{info.tagline}</div>
        <p className="mb-3 text-[14.5px] text-ink-2">{info.blurb}</p>
        <ul className="mb-3.5 list-disc pl-[18px] text-sm text-ink-2 [&_li]:my-[3px]">
          {info.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <details className="group mb-4 border-t border-line">
          <summary className="cursor-pointer list-none pt-2.5 pb-1.5 text-sm font-semibold text-brand after:content-['_+'] group-open:after:content-['_–'] [&::-webkit-details-marker]:hidden">
            Full specifications
          </summary>
          <table className="w-full overflow-hidden rounded-[10px] border border-line text-[13px]">
            <tbody>
              {info.specs.map(([k, v]) => (
                <tr key={k} className="border-b border-line last:border-b-0">
                  <td className="w-[38%] px-2.5 py-[7px] align-top font-medium text-muted">{k}</td>
                  <td className="px-2.5 py-[7px] align-top">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
        <div className="mt-auto flex flex-wrap items-center gap-4">
          <PickLink product={`OASIS ${name}`}>Request details</PickLink>
          <a href={product.techSheet} download className="text-sm font-semibold text-brand hover:underline">
            Tech sheet (PDF) ↓
          </a>
        </div>
      </div>
    </div>
  );
}
