import type { Metadata } from "next";
export const metadata: Metadata = {
  alternates: { canonical: "https://ecotouchservice.com/privacy-policy/" },
};

export default function PrivacyPolicy() {
  return (
    <section className="pt-48 pb-32 bg-white">
      <div className="container max-w-[780px] mx-auto px-4">

        {/* Header */}
        <div className="mb-12 border-b border-stroke pb-10">
          <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
            Legal
          </span>
          <h1 className="text-4xl font-bold text-black mb-3">Privacy Policy</h1>
          <p className="text-sm text-body-color">Last updated: July 27, 2026</p>
        </div>

        {/* Intro */}
        <p className="mb-10 text-base leading-relaxed text-body-color">
          EcoTouch Exterior Service ("Company", "we", "us") operates ecotouchservice.com.
          This policy explains how we collect, use, and protect your personal information.
        </p>

        <div className="space-y-10">

          {/* Section */}
          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">1</span>
              Information We Collect
            </h2>
            <p className="text-base leading-relaxed text-body-color mb-3">
              When you request a quote or contact us, we collect:
            </p>
            <ul className="space-y-2 pl-4">
              {[
                "Full name",
                "Phone number",
                "Email address",
                "Service address",
                "Notes or special requests you provide",
                "Photos you choose to upload with your request",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-body-color">
                  <span className="mt-2 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-body-color">
              We do not collect payment information directly. All payments are processed through secure third-party providers.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">2</span>
              How We Use Your Information
            </h2>
            <p className="text-base leading-relaxed text-body-color mb-3">
              We use your information to:
            </p>
            <ul className="space-y-2 pl-4">
              {[
                "Respond to quote requests and schedule services",
                "Send appointment confirmations, estimates, invoices, and service updates by email, phone, or SMS text message",
                "Follow up after service completion",
                "Occasionally inform you of promotions or seasonal offers (you may opt out at any time)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-body-color">
                  <span className="mt-2 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-body-color">
              We do not sell, rent, or share your personal information with third parties for marketing purposes.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">3</span>
              SMS & Text Messaging
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              If you check the SMS consent box on our quote form, you agree to receive transactional
              conversational/alert text messages from EcoTouch Service (sent via our booking platform,
              ServiceWizard) about appointments, estimates, invoices, service updates, and customer support.
              Message frequency varies, and message and data rates may apply. Reply STOP at any time to
              unsubscribe, or HELP for assistance. Consent to receive texts is never required to purchase a
              service from us.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">4</span>
              Cookies
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              Our website may use basic cookies to improve your browsing experience and analyze site traffic.
              You can disable cookies in your browser settings at any time.
            </p>
          </div>
<div className="border-t border-stroke" />

<div>
  <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">5</span>
    Data Storage
  </h2>
  <p className="text-base leading-relaxed text-body-color">
    When you submit a quote request or contact form, your information is sent directly to and securely
    stored in our customer relationship management (CRM) platform, ServiceWizard, for our internal use only.
    This allows our team to track your request, follow up, schedule service, and manage your account. We do
    not store this information on our own servers. ServiceWizard's data handling practices are governed by
    their Privacy Policy at{" "}
    <a href="https://servicewizardapp.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity">
      servicewizardapp.com/privacy
    </a>.
  </p>
</div>
          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">6</span>
              Data Retention
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              We retain your information only as long as necessary to fulfill the purposes described above
              or as required by law.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">7</span>
              Your Rights
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              You may request to access, correct, or delete your personal data at any time by contacting us.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">8</span>
              Changes to This Policy
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              We may update this policy periodically. Changes will be posted on this page with a revised date.
            </p>
          </div>

        </div>

        {/* Contact box */}
        <div className="mt-12 rounded-2xl bg-gray-light p-8 border border-stroke">
          <h3 className="text-lg font-bold text-black mb-4">Questions about this policy?</h3>
          <div className="space-y-2 text-base text-body-color">
               <p>Email: <a href="mailto:ecotouchservicecom@gmail.com" className="text-primary hover:opacity-80 transition-opacity">ecotouchservicecom@gmail.com</a></p>
            <p>Phone: <a href="tel:2244464506" className="text-primary hover:opacity-80 transition-opacity">(224) 446-4506</a></p>
          </div>
        </div>

      </div>
    </section>
  );
}