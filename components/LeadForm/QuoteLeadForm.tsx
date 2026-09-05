"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { trackFormSubmit } from "@/lib/gtagEvents";

type FormState = {
  name: string;
  phone: string;
  address: string;
  zip: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  address: "",
  zip: "",
};

/** Reads the gclid captured by the layout.tsx script on the ad-click landing
 *  page (stored in localStorage as `ecotouch_gclid`), if present. */
function readStoredGclid(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem("ecotouch_gclid");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { gclid?: string };
    return parsed.gclid ?? null;
  } catch {
    return null;
  }
}

export type QuoteLeadFormProps = {
  /** Human-readable service name sent in the lead payload and GA4 event, e.g. "Gutter Cleaning". */
  service: string;
  /** Short tag identifying which landing page the lead came from, e.g. "gutter-cleaning-chicago-landing". */
  source: string;
  /** Path to redirect to after a successful submit, e.g. "/gutter-cleaning-chicago/thank-you".
   *  Omit this when embedding the form somewhere that shouldn't navigate
   *  away on submit (e.g. inside a modal) — the form shows an inline
   *  "thanks, we'll call you" state instead. */
  thankYouPath?: string;
  /** Called once the lead has been submitted successfully. Useful for a
   *  parent (like a modal) that needs to react without relying on navigation. */
  onSuccess?: () => void;
  /** Phone number shown in the fallback error message. Defaults to the main line. */
  phoneDisplay?: string;
};

export default function QuoteLeadForm({
  service,
  source,
  thankYouPath,
  onSuccess,
  phoneDisplay = "(224) 446-4506",
}: QuoteLeadFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [gclid, setGclid] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setGclid(readStoredGclid());
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.zip.trim()) {
      setError("Please enter your name, phone, address, and ZIP code.");
      return;
    }

    setStatus("submitting");

    const payload = {
      ...form,
      service,
      source,
      gclid,
      pageUrl: typeof window !== "undefined" ? window.location.href : "",
      submittedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Request failed");

      trackFormSubmit(service);
      setStatus("success");
      onSuccess?.();
      if (thankYouPath) router.push(thankYouPath);
    } catch {
      setStatus("error");
      setError(
        `Something went wrong sending your request. Please call us at ${phoneDisplay} instead.`
      );
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors";
  const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-wider text-white/50";

  // No thankYouPath means this form isn't meant to navigate away on submit
  // (e.g. it's inside a modal) — show an inline confirmation instead.
  if (status === "success" && !thankYouPath) {
    const firstName = form.name.trim().split(/\s+/)[0] || "there";
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 px-6 py-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="mb-2 text-lg font-bold text-white">Thanks, {firstName}!</h4>
        <p className="text-sm text-white/60">
          We got your request and will call you at {form.phone} within 2 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="name">Full Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="phone">Phone *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="zip">ZIP Code *</label>
          <input
            id="zip"
            name="zip"
            type="text"
            inputMode="numeric"
            pattern="[0-9]{5}"
            maxLength={5}
            required
            value={form.zip}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="address">Service Address *</label>
        <input
          id="address"
          name="address"
          type="text"
          required
          value={form.address}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* gclid travels with the lead but isn't shown to the visitor */}
      <input type="hidden" name="gclid" value={gclid ?? ""} />

      {error && (
        <p className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-2.5 text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-primary px-8 py-3.5 text-[15px] font-bold text-white hover:bg-primary/90 transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending…" : "Get My Free Quote →"}
      </button>

      <p className="text-center text-xs text-white/40">
        25% off your first service. No spam, no obligation — we respond within 2 hours.
      </p>
    </form>
  );
}
