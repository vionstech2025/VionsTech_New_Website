"use client";

import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { SITE, SITE_TYPE_OPTIONS, UNIT_OPTIONS } from "@/lib/site";
import { buttonClass, cx } from "./ui";

/** Fired by <PickLink> ("Request details" buttons) to preselect a product */
export const PICK_EVENT = "vions:pick";

/** Same PHP endpoint the old site's contact form used: stores the enquiry and emails it to the team */
const ENQUIRY_API = "https://vionstech.com/apis/contact_form_submissions_api.php";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

const fieldBase =
  "w-full min-w-0 rounded-[10px] border bg-field px-3.5 py-3 text-[15px] text-white placeholder:text-mist/60 focus:outline-none";
const fieldClass = cx(fieldBase, "border-field-edge focus:border-focus");
const errorBorder = "border-[#ff6b6b] focus:border-[#ff6b6b] focus-within:border-[#ff6b6b]";

/* ── Validation ─────────────────────────────────────────── */

type RequiredFields = { name: string; email: string; phone: string };
type Errors = Partial<Record<keyof RequiredFields, string>>;

const EMAIL_RE = /^[^\s@]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const PHONE_RE = /^\d{10}$/;

function validate({ name, email, phone }: RequiredFields): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) errors.email = "Please enter your work email.";
  else if (!EMAIL_RE.test(email.trim())) errors.email = "Please enter a valid email address, like name@company.com.";
  if (!phone) errors.phone = "Please enter your phone number.";
  else if (!PHONE_RE.test(phone)) errors.phone = "Phone number must be exactly 10 digits.";
  return errors;
}

/**
 * Keeps digits only, max 10. Once more than 10 digits arrive, a leading 0 / 00 / 91 is a prefix,
 * so "+91 98450 12345", "098450 12345" and "0091 98450 12345" all end up as 9845012345,
 * whether pasted or typed key by key.
 */
function normalisePhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.length > 10) digits = digits.replace(/^0+/, "");
  if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
  return digits.slice(0, 10);
}

/* ── Form ───────────────────────────────────────────────── */

export function EnquiryForm({
  options,
  defaultOption,
  withUnitsAndSite = true,
}: {
  options: string[];
  defaultOption?: string;
  /** Product pages also ask for number of units and site type */
  withUnitsAndSite?: boolean;
}) {
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;

  const [product, setProduct] = useState(defaultOption ?? options[0]);
  const [values, setValues] = useState<RequiredFields>({ name: "", email: "", phone: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof RequiredFields, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [serverErrors, setServerErrors] = useState<Errors>({});

  const errors = { ...serverErrors, ...validate(values) };
  const errorFor = (field: keyof RequiredFields) => ((submitted || touched[field]) && errors[field]) || undefined;

  const set = (field: keyof RequiredFields, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setServerErrors((e) => ({ ...e, [field]: undefined }));
    if (status.state !== "sending") setStatus({ state: "idle" });
  };
  const blur = (field: keyof RequiredFields) => () => setTouched((t) => ({ ...t, [field]: true }));

  useEffect(() => {
    const onPick = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (options.includes(name)) setProduct(name);
    };
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, [options]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "sending") return;
    const form = e.currentTarget;

    const firstInvalid = (["name", "email", "phone"] as const).find((f) => errors[f]);
    if (firstInvalid) {
      setSubmitted(true);
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const data = new FormData(form);
    const v = (name: string) => String(data.get(name) ?? "").trim() || "-";
    const message = [
      `Organisation: ${v("org")}`,
      `Interested in: ${v("prod")}`,
      ...(withUnitsAndSite ? [`Units: ${v("qty")}`, `Site type: ${v("site")}`] : []),
      "",
      `Site and requirement:`,
      v("msg"),
    ].join("\n");

    setStatus({ state: "sending" });
    try {
      const res = await fetch(ENQUIRY_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: `+91 ${values.phone}`,
          subject: `Enquiry: ${v("prod")}`.slice(0, 200),
          message,
          website: String(data.get("website") ?? ""), // honeypot: real visitors leave it empty
        }),
      });
      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (res.status === 422 && result?.errors && typeof result.errors === "object" && !Array.isArray(result.errors)) {
          const { name, email, phone } = result.errors as Record<string, string>;
          setServerErrors({ name, email, phone });
          setSubmitted(true);
        }
        setStatus({ state: "error", message: result?.error || "We couldn't send your enquiry. Please check the form and try again." });
        return;
      }

      setStatus({ state: "sent", message: "Thanks, your enquiry has been sent. We'll get back to you shortly." });
      setValues({ name: "", email: "", phone: "" });
      setTouched({});
      setSubmitted(false);
      setServerErrors({});
      form.reset();
      setProduct(defaultOption ?? options[0]);
    } catch {
      setStatus({ state: "error", message: "Network error. Please try again." });
    }
  }

  const nameError = errorFor("name");
  const emailError = errorFor("email");
  const phoneError = errorFor("phone");
  const describe = (field: string, error?: string) => (error ? `${id(field)}-error` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      {/* Honeypot for bots: hidden from people and screen readers */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <Field id={id("name")} label="Name" required error={nameError}>
        <input
          id={id("name")}
          name="name"
          required
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          onBlur={blur("name")}
          aria-invalid={!!nameError}
          aria-describedby={describe("name", nameError)}
          className={nameError ? cx(fieldBase, errorBorder) : fieldClass}
        />
      </Field>

      <Field id={id("org")} label="Organisation">
        <input id={id("org")} name="org" autoComplete="organization" className={fieldClass} />
      </Field>

      <Field id={id("email")} label="Work email" required error={emailError}>
        <input
          id={id("email")}
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          placeholder="name@company.com"
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          onBlur={blur("email")}
          aria-invalid={!!emailError}
          aria-describedby={describe("email", emailError)}
          className={emailError ? cx(fieldBase, errorBorder) : fieldClass}
        />
      </Field>

      <Field id={id("phone")} label="Phone" required error={phoneError}>
        <div
          className={cx(
            "flex items-center rounded-[10px] border bg-field",
            phoneError ? errorBorder : "border-field-edge focus-within:border-focus",
          )}
        >
          <span aria-hidden="true" className="pl-3.5 text-[15px] text-mist select-none">
            +91
          </span>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="numeric"
            required
            autoComplete="tel-national"
            placeholder="10-digit number"
            value={values.phone}
            onChange={(e) => set("phone", normalisePhone(e.target.value))}
            onBlur={blur("phone")}
            aria-invalid={!!phoneError}
            aria-describedby={describe("phone", phoneError)}
            className="w-full min-w-0 bg-transparent py-3 pr-3.5 pl-2 text-[15px] text-white placeholder:text-mist/60 focus:outline-none"
          />
        </div>
      </Field>

      <Field id={id("prod")} label="Interested in" full>
        <select
          id={id("prod")}
          name="prod"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className={fieldClass}
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </Field>

      {withUnitsAndSite && (
        <>
          <Field id={id("qty")} label="Number of units">
            <select id={id("qty")} name="qty" className={fieldClass}>
              {UNIT_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id={id("site")} label="Site type">
            <select id={id("site")} name="site" className={fieldClass}>
              {SITE_TYPE_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
        </>
      )}

      <Field id={id("msg")} label="Site and requirement" full>
        <textarea
          id={id("msg")}
          name="msg"
          rows={3}
          placeholder="Site, number of units, timeline…"
          className={fieldClass}
        />
      </Field>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className={cx(buttonClass("blue"), "disabled:cursor-wait disabled:opacity-70")}
        >
          {status.state === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={cx(
            "mt-3 text-[14px]",
            status.state === "sent" && "text-[#7ee2b8]",
            status.state === "error" && "text-[#ff8a8a]",
          )}
        >
          {status.state === "error" ? (
            <>
              {status.message} You can also email us at{" "}
              <a href={`mailto:${SITE.email}`} className="underline">
                {SITE.email}
              </a>
              .
            </>
          ) : (
            status.message
          )}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  full,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cx("flex min-w-0 flex-col gap-1.5", full && "sm:col-span-2")}>
      <label htmlFor={id} className="text-[13.5px] text-mist">
        {label}
        {required && (
          <span aria-hidden="true" className="text-[#ff8a8a]">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-[13px] text-[#ff8a8a]">
          {error}
        </p>
      )}
    </div>
  );
}
