import { Metadata } from "next";
import ThankYouContent from "@/components/LeadForm/ThankYouContent";

export const metadata: Metadata = {
  title: "Thank You | EcoTouch Service",
  robots: { index: false, follow: false },
};

export default function SolarPanelCleaningThankYouPage() {
  return <ThankYouContent serviceName="solar panel cleaning" />;
}
