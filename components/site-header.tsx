"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { img } from "@/lib/media";
import { ALL_PRODUCTS, PRODUCTS, WATER_PRODUCTS } from "@/lib/site";
import { buttonClass, cx } from "./ui";

const linkClass =
  "relative inline-flex h-12 cursor-pointer items-center rounded-full px-[18px] font-medium transition-colors hover:bg-brand-soft hover:font-semibold hover:text-brand focus-visible:bg-brand-soft focus-visible:text-brand after:absolute after:bottom-[7px] after:left-1/2 after:h-0.5 after:w-[42px] after:-translate-x-1/2 after:rounded-full after:bg-brand after:opacity-0 after:transition-opacity after:content-[''] hover:after:opacity-100 focus-visible:after:opacity-100";
const activeLinkClass =
  "bg-brand-soft font-semibold text-brand after:opacity-100";
const mobileLinkClass =
  "flex min-h-11 items-center rounded-full px-4 font-medium transition-colors hover:bg-brand-soft hover:text-brand focus-visible:bg-brand-soft focus-visible:text-brand";

export function SiteHeader() {
  // Pages are served with a trailing "/"; product hrefs are written without one.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  // The menu is "open for" one path; navigating anywhere closes it without an effect.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !menuRef.current?.contains(e.target as Node)) {
        setOpenFor(null);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  // "Smart water" dropdown: same idea, open for one path, so a route change closes it.
  // It opens on mouse hover, tap/click or keyboard focus, and closes when a link is picked,
  // the pointer leaves, focus moves away, Escape is pressed or the user clicks elsewhere.
  const [dropFor, setDropFor] = useState<string | null>(null);
  const dropOpen = dropFor === pathname;
  const dropRef = useRef<HTMLLIElement>(null);
  // Which pointer pressed the button: a mouse has already opened the menu by hovering,
  // so its click keeps it open; a tap or a keyboard press toggles it.
  const pressedWith = useRef<string | null>(null);
  const openDrop = () => setDropFor(pathname);
  const closeDrop = () => setDropFor(null);

  useEffect(() => {
    if (!dropOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDropFor(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDropFor(null);
      if (dropRef.current?.contains(document.activeElement)) dropRef.current.querySelector("button")?.focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropOpen]);

  const waterActive = WATER_PRODUCTS.some((k) => PRODUCTS[k].href === pathname);
  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur-[10px]">
      <div className="relative mx-auto flex h-[68px] w-full max-w-[1180px] items-center justify-between gap-5 px-5">
        <Link href="/" aria-label="Vions Tech home">
          <Image src={img.logo} alt="Vions Tech" preload className="h-[34px] w-auto dark:brightness-0 dark:invert" />
        </Link>

        <nav aria-label="Main" className="max-lg:hidden">
          <ul className="flex items-center gap-1 text-[14.5px] text-ink-2">
            <li>
              <Link
                href="/"
                onClick={() => setActiveHash("")}
                className={cx(linkClass, isActive("/") && !activeHash && activeLinkClass)}
              >
                Home
              </Link>
            </li>
            <li
              ref={dropRef}
              className="relative"
              onPointerEnter={(e) => e.pointerType === "mouse" && openDrop()}
              onPointerLeave={(e) => e.pointerType === "mouse" && closeDrop()}
              // Keyboard focus opens it; a mouse or tap focus is handled by hover / click instead
              onFocus={(e) => {
                if ((e.target as HTMLElement).matches(":focus-visible")) openDrop();
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeDrop();
              }}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={dropOpen}
                aria-controls="water-menu"
                onPointerDown={(e) => {
                  pressedWith.current = e.pointerType;
                }}
                onClick={() => {
                  const byMouse = pressedWith.current === "mouse";
                  pressedWith.current = null;
                  if (byMouse || !dropOpen) openDrop();
                  else closeDrop();
                }}
                className={cx(linkClass, (dropOpen || waterActive) && activeLinkClass)}
              >
                Smart water ▾
              </button>
              <ul
                id="water-menu"
                className={cx(
                  "absolute top-full left-0 min-w-[280px] rounded-[14px] border border-line bg-card p-2 shadow-pop",
                  dropOpen ? "block" : "hidden",
                )}
              >
                {WATER_PRODUCTS.map((k) => (
                  <li key={k}>
                    <Link
                      href={PRODUCTS[k].href}
                      onClick={(e) => {
                        closeDrop();
                        e.currentTarget.blur();
                      }}
                      className={cx(
                        "block rounded-[9px] px-3 py-[9px] hover:bg-brand-soft hover:text-brand focus-visible:bg-brand-soft focus-visible:text-brand",
                        isActive(PRODUCTS[k].href) && "bg-brand-soft text-brand",
                      )}
                    >
                      {PRODUCTS[k].short}
                      <small className="block text-[12.5px] text-muted">{PRODUCTS[k].navNote}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link
                href={PRODUCTS.oasis.href}
                className={cx(linkClass, pathname.startsWith(PRODUCTS.oasis.href) && activeLinkClass)}
              >
                OASIS fountains
              </Link>
            </li>
            <li>
              <Link href={PRODUCTS.facility.href} className={cx(linkClass, isActive(PRODUCTS.facility.href) && activeLinkClass)}>
                Facility monitoring
              </Link>
            </li>
            <li>
              <Link href={PRODUCTS.pel.href} className={cx(linkClass, isActive(PRODUCTS.pel.href) && activeLinkClass)}>
                PEL equipment
              </Link>
            </li>
            <li>
              <Link
                href="/#about"
                onClick={() => setActiveHash("#about")}
                className={cx(linkClass, isActive("/") && activeHash === "#about" && activeLinkClass)}
              >
                About
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="#quote"
            className={cx(
              buttonClass("blue"),
              "shadow-[0_3px_8px_rgba(15,35,64,.18)] max-sm:hidden",
            )}
          >
            Request a quote
          </Link>

          <div ref={menuRef} className="lg:hidden">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenFor(open ? null : pathname)}
              className="cursor-pointer rounded-[10px] border border-line px-2.5 py-2 text-sm font-semibold"
            >
              Menu
            </button>
            {open && (
              <ul
                id="mobile-menu"
                className="absolute top-[62px] right-5 flex min-w-[260px] flex-col gap-1 rounded-[18px] border border-line bg-card p-2 shadow-[0_12px_32px_rgba(15,35,64,.15)]"
              >
                <MobileLink
                  href="/"
                  active={isActive("/") && !activeHash}
                  onNavigate={() => setOpenFor(null)}
                >
                  Home
                </MobileLink>
                {ALL_PRODUCTS.map((k) => (
                  <MobileLink
                    key={k}
                    href={PRODUCTS[k].href}
                    active={k === "oasis" ? pathname.startsWith(PRODUCTS[k].href) : isActive(PRODUCTS[k].href)}
                    onNavigate={() => setOpenFor(null)}
                  >
                    {PRODUCTS[k].name}
                  </MobileLink>
                ))}
                <MobileLink href="#quote" cta onNavigate={() => setOpenFor(null)}>
                  Contact
                </MobileLink>
              </ul>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileLink({
  href,
  active,
  cta,
  onNavigate,
  children,
}: {
  href: string;
  active?: boolean;
  cta?: boolean;
  onNavigate: () => void;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cx(
          mobileLinkClass,
          active && "bg-brand-soft font-semibold text-brand",
          cta && "bg-brand text-white hover:bg-brand-deep hover:text-white",
        )}
      >
        {children}
      </Link>
    </li>
  );
}
