"use client";

import Script from "next/script";
import { useEffect, useId } from "react";
import { markLeadPending } from "./ThankYouConversion";

const HCP_TOKEN = "9c4e0d30833d4ea589bfef6b1688aa3a";
const HCP_ORG_NAME = "Eco-Touch-Service-inc";
const HCP_SCRIPT_SRC = `https://online-booking.housecallpro.com/script.js?token=${HCP_TOKEN}&orgName=${HCP_ORG_NAME}`;
const HCP_FORM_ORIGIN = "https://book.housecallpro.com";
const HCP_FORM_SRC = `${HCP_FORM_ORIGIN}/lead-form/${HCP_ORG_NAME}/${HCP_TOKEN}`;

export default function HousecallProLeadForm({ className }: { className?: string }) {
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, "");

  // After a successful submit the embedded lead form doesn't navigate itself —
  // it posts {type: "hcp:redirect", url} to the parent and expects us to follow
  // it (HCP's script.js only handles this for its booking modal). Without this
  // the form just shows HCP's own "Thank you" screen after 3s and no
  // conversion fires.
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== HCP_FORM_ORIGIN) return;
      const data = e.data;
      if (data?.type !== "hcp:redirect" || typeof data.url !== "string") return;
      let url: URL;
      try {
        url = new URL(data.url, window.location.href);
      } catch {
        return;
      }
      if (url.protocol !== "https:" && url.protocol !== "http:") return;
      markLeadPending();
      window.location.href = url.href;
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className={className}>
      {/* lazyOnload + loading="lazy": this form is also rendered in the
          Contact section at the bottom of long pages, where loading it
          eagerly cost mobile visitors seconds of main-thread time for a
          form most of them never scroll to. */}
      <Script id="hcp-lead-capture-script" src={HCP_SCRIPT_SRC} strategy="lazyOnload" />
      <iframe
        id={`hcp-lead-iframe-${reactId}`}
        title="Request a quote"
        src={HCP_FORM_SRC}
        loading="lazy"
        style={{ border: "none", width: "100%", height: 640 }}
      />
    </div>
  );
}
