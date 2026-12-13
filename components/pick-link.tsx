"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { PICK_EVENT } from "./enquiry-form";
import { buttonClass, cx } from "./ui";

/** "Request details" button: preselects the product in the enquiry form and jumps to it */
export function PickLink({ product, className, children }: { product: string; className?: string; children: ReactNode }) {
  return (
    <Link
      href="#quote"
      onClick={() => window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: product }))}
      className={cx(buttonClass("line", true), className)}
    >
      {children}
    </Link>
  );
}
