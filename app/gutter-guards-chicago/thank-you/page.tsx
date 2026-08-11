import { Metadata } from "next";
import ThankYouContent from "@/components/LeadForm/ThankYouContent";

export const metadata: Metadata = {
  title: "Thank You | EcoTouch Service",
  robots: { index: false, follow: false },
};

export default function GutterGuardsThankYouPage() {
  return <ThankYouContent serviceName="gutter guards installation" />;
}
