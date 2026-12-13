import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { icons, type IconName } from "./icons";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/* ── Layout ─────────────────────────────────────────────── */

export function Container({
  narrow,
  className,
  children,
}: {
  /** 860px reading width used for specs and FAQs */
  narrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "mx-auto w-full px-5",
        narrow ? "max-w-[860px]" : "max-w-[1180px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  alt,
  narrow,
  className,
  children,
}: {
  id?: string;
  /** White band with top/bottom rule */
  alt?: boolean;
  narrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cx(
        "py-14 sm:py-[76px]",
        alt && "border-y border-line bg-card",
        className,
      )}
    >
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}

/** Two equal columns that stack under 961px */
export function Split({
  top,
  className,
  children,
}: {
  top?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "grid gap-12 md:grid-cols-2",
        top ? "items-start" : "items-center",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ── Type ───────────────────────────────────────────────── */

export const h2Class = "text-[27px] font-semibold leading-[1.2] sm:text-[34px]";
export const subClass = "text-[17px] text-ink-2";

export function Label({
  children,
  onDark,
}: {
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <span
      className={cx(
        "mb-2 block text-[12.5px] font-semibold uppercase tracking-[.1em]",
        onDark ? "text-sky" : "text-brand",
      )}
    >
      {children}
    </span>
  );
}

export function SectionHead({
  label,
  title,
  children,
  className,
  reveal,
}: {
  label?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  reveal?: boolean;
}) {
  return (
    <div
      className={cx("mb-[34px] max-w-[740px]", className)}
      data-reveal={reveal || undefined}
    >
      {label && <Label>{label}</Label>}
      <h2 className={cx(h2Class, "mb-2.5")}>{title}</h2>
      {children && <p className={subClass}>{children}</p>}
    </div>
  );
}

export function Em({ children }: { children: ReactNode }) {
  return <em className="not-italic text-brand">{children}</em>;
}

/* ── Small parts ────────────────────────────────────────── */

const tagTones = {
  brand: "bg-brand-soft text-brand",
  leaf: "bg-leaf-soft text-leaf",
  hot: "bg-hot-soft text-hot",
  grey: "bg-grey-soft text-ink-2",
};

export function Tag({
  tone = "brand",
  children,
}: {
  tone?: keyof typeof tagTones;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-[11px] py-1 text-[12.5px] font-semibold",
        tagTones[tone],
      )}
    >
      {children}
    </span>
  );
}

const buttonTones = {
  blue: "bg-brand text-white hover:bg-brand-deep",
  line: "border-line bg-card text-ink hover:border-ink-2",
  leaf: "bg-leaf text-white hover:brightness-[.92]",
};

export const buttonClass = (
  tone: keyof typeof buttonTones = "blue",
  small = false,
) =>
  cx(
    "inline-flex cursor-pointer items-center gap-2 rounded-full border border-transparent font-semibold leading-[1.2] transition duration-200",
    small ? "px-4 py-[9px] text-sm" : "px-[22px] py-3 text-[15px]",
    buttonTones[tone],
  );

export function Button({
  href,
  tone = "blue",
  small,
  className,
  children,
}: {
  href: string;
  tone?: keyof typeof buttonTones;
  small?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={cx(buttonClass(tone, small), className)}>
      {children}
    </Link>
  );
}

export function Ctas({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-3">{children}</div>;
}

export function Dot() {
  return (
    <span className="size-2 flex-none rounded-full bg-leaf shadow-[0_0_0_4px_var(--color-leaf-soft)]" />
  );
}

export function Chips({ items }: { items: ReactNode[] }) {
  return (
    <div className="mt-[26px] flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-[13.5px] text-ink-2"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function Checks({
  items,
  plain,
  className,
}: {
  items: ReactNode[];
  plain?: boolean;
  className?: string;
}) {
  return (
    <ul className={cx("mb-[22px]", className)}>
      {items.map((item, i) => (
        <li
          key={i}
          className={cx(
            "relative pl-[30px] text-ink-2 [&_b]:text-ink",
            "before:absolute before:left-[3px] before:h-[7px] before:w-[13px] before:-rotate-45 before:border-b-[2.5px] before:border-l-[2.5px] before:border-leaf before:content-['']",
            plain
              ? "py-1 before:top-3"
              : "border-b border-line py-[7px] before:top-[15px] last:border-b-0",
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ── Cards ──────────────────────────────────────────────── */

export const cardClass =
  "rounded-[18px] border border-line bg-card p-6 shadow-card";

export function IconBox({ name }: { name: IconName }) {
  return (
    <div className="grid size-[42px] place-items-center rounded-xl bg-brand-soft text-brand [&_svg]:size-[22px]">
      {icons[name]}
    </div>
  );
}

export function FeatureCard({
  icon,
  title,
  stat,
  statUnit,
  children,
  reveal,
}: {
  icon: IconName;
  title: string;
  stat?: string;
  statUnit?: string;
  children: ReactNode;
  reveal?: boolean;
}) {
  return (
    <div className={cardClass} data-reveal={reveal || undefined}>
      <IconBox name={icon} />
      {stat && (
        <div className="mt-2.5 font-display text-[34px] font-bold">
          {stat}
          <small className="ml-1.5 text-sm font-medium text-muted">
            {statUnit}
          </small>
        </div>
      )}
      <h3 className="mt-3 mb-1.5 text-lg font-semibold">{title}</h3>
      <p className="text-[15px] text-ink-2">{children}</p>
    </div>
  );
}

export function StepCard({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={cardClass}>
      <span className="text-[12.5px] font-semibold uppercase tracking-[.1em] text-brand">
        Step {step}
      </span>
      <h3 className="mt-3 mb-1.5 text-lg font-semibold">{title}</h3>
      <p className="text-[15px] text-ink-2">{children}</p>
    </div>
  );
}

const gridCols = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 md:grid-cols-3",
  4: "sm:grid-cols-2 md:grid-cols-4",
};

export function CardGrid({
  cols = 3,
  children,
}: {
  cols?: keyof typeof gridCols;
  children: ReactNode;
}) {
  return (
    <div className={cx("grid gap-[18px]", gridCols[cols])}>{children}</div>
  );
}

/* ── Media ──────────────────────────────────────────────── */

/**
 * Hover zoom: `group` goes on the hovered element, `overflow-hidden` on the box that crops the
 * picture, and `zoomImg` on the image. Skipped for visitors who ask for reduced motion.
 */
export const zoomImg =
  "transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.06]";

/**
 * Shows the whole picture inside a frame of a different shape (portrait photo in a wide card, etc.):
 * the picture is fitted in full and a soft blurred copy fills the space around it.
 * The parent needs `group relative overflow-hidden` and a size.
 */
export function WholeImage({
  src,
  alt,
  sizes,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
}) {
  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes={sizes}
        className="scale-110 object-cover opacity-60 blur-2xl"
      />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        placeholder="blur"
        className={cx("object-contain", zoomImg)}
      />
    </>
  );
}

export function Media({
  src,
  alt,
  natural,
  className,
  imgClassName,
  sizes = "(min-width: 961px) 560px, 100vw",
  preload,
  children,
}: {
  src: StaticImageData;
  alt: string;
  /**
   * Show the whole picture at its own shape, scaled to the column width on every screen size.
   * Without it the picture fills a frame sized by `className` (e.g. aspect-[3/4]) and may be cropped.
   */
  natural?: boolean;
  /** Sizing for the frame, usually an aspect-[…] class */
  className?: string;
  imgClassName?: string;
  sizes?: string;
  preload?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx(
        "group relative overflow-hidden rounded-[20px] bg-media shadow-card",
        className,
      )}
    >
      {natural ? (
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          preload={preload}
          placeholder="blur"
          className={cx("block h-auto w-full", zoomImg, imgClassName)}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          placeholder="blur"
          className={cx("object-cover", zoomImg, imgClassName)}
        />
      )}
      {children}
    </div>
  );
}

/** Product shot on a white card, shown at its natural proportions */
export function WhiteMedia({
  src,
  alt,
  sizes = "(min-width: 961px) 560px, 100vw",
}: {
  src: StaticImageData;
  alt: string;
  sizes?: string;
}) {
  return (
    <div className="group overflow-hidden rounded-[20px] bg-white p-[18px] shadow-card">
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        className={cx("h-auto w-full object-contain", zoomImg)}
      />
    </div>
  );
}

export function VideoFrame({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "relative overflow-hidden rounded-[20px] bg-media shadow-card [&_video]:size-full [&_video]:object-cover",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Gallery({
  items,
  four,
  reveal,
}: {
  /**
   * Tiles are 3:4, the shape of the site photos, so those show in full.
   * `contain`: show the whole picture on white (diagrams, product shots).
   * `whole`: a photo of another shape, shown in full over a blurred copy of itself.
   */
  items: {
    src: StaticImageData;
    alt: string;
    caption: string;
    contain?: boolean;
    whole?: boolean;
  }[];
  four?: boolean;
  reveal?: boolean;
}) {
  return (
    <div
      className={cx(
        "grid gap-4",
        four ? "sm:grid-cols-2 md:grid-cols-4" : "sm:grid-cols-3",
      )}
    >
      {items.map((item) => {
        const sizes = four
          ? "(min-width: 961px) 280px, (min-width: 601px) 50vw, 100vw"
          : "(min-width: 601px) 33vw, 100vw";
        return (
          <figure key={item.caption} data-reveal={reveal || undefined}>
            {item.whole ? (
              <div className="group relative aspect-[3/4] overflow-hidden rounded-[20px] bg-media shadow-card">
                <WholeImage src={item.src} alt={item.alt} sizes={sizes} />
              </div>
            ) : (
              <Media
                src={item.src}
                alt={item.alt}
                className={cx("aspect-[3/4]", item.contain && "bg-white!")}
                imgClassName={item.contain ? "object-contain! p-3" : undefined}
                sizes={sizes}
              />
            )}
            <figcaption className="mt-2 text-[13.5px] text-muted">
              {item.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
