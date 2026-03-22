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
          <p className="text-sm text-body-color">Last updated: March 20, 2025</p>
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
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">1</span>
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
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">2</span>
              How We Use Your Information
            </h2>
            <p className="text-base leading-relaxed text-body-color mb-3">
              We use your information to:
            </p>
            <ul className="space-y-2 pl-4">
              {[
                "Respond to quote requests and schedule services",
                "Send appointment confirmations and reminders",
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
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">3</span>
              Google Maps & Autocomplete
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              Our quote form uses Google Maps Places API to assist with address entry. By using this feature,
              you also agree to Google's Privacy Policy at{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity">
                policies.google.com/privacy
              </a>.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">4</span>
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
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">5</span>
    Data Storage
  </h2>
  <p className="text-base leading-relaxed text-body-color">
    When you submit a quote request or contact form, your information is securely stored in Google Sheets
    for our internal use only. This allows our team to efficiently process and respond to your requests.
    Google's data handling practices are governed by their Privacy Policy at{" "}
    <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity">
      policies.google.com/privacy
    </a>.
  </p>
</div>
          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">6</span>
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
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">7</span>
              Your Rights
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              You may request to access, correct, or delete your personal data at any time by contacting us.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">8</span>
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