"use client";

import Script from "next/script";
import { useId } from "react";

const HCP_TOKEN = "9c4e0d30833d4ea589bfef6b1688aa3a";
const HCP_ORG_NAME = "Eco-Touch-Service-inc";
const HCP_SCRIPT_SRC = `https://online-booking.housecallpro.com/script.js?token=${HCP_TOKEN}&orgName=${HCP_ORG_NAME}`;
const HCP_FORM_SRC = `https://book.housecallpro.com/lead-form/${HCP_ORG_NAME}/${HCP_TOKEN}`;

export default function HousecallProLeadForm({ className }: { className?: string }) {
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, "");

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
