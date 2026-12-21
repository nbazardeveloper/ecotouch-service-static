import type { Metadata } from "next";
export const metadata: Metadata = {
  alternates: { canonical: "https://ecotouchservice.com/terms-of-use/" },
};

export default function TermsOfUse() {
  return (
    <section className="pt-48 pb-32 bg-white">
      <div className="container max-w-[780px] mx-auto px-4">

        {/* Header */}
        <div className="mb-12 border-b border-stroke pb-10">
          <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
            Legal
          </span>
          <h1 className="text-4xl font-bold text-black mb-3">Terms of Use</h1>
          <p className="text-sm text-body-color">Last updated: July 27, 2026</p>
        </div>

        {/* Intro */}
        <p className="mb-10 text-base leading-relaxed text-body-color">
          By accessing or using ecotouchservice.com, you agree to the following terms.
          If you do not agree, please do not use our website.
        </p>

        <div className="space-y-10">

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">1</span>
              Use of the Site
            </h2>
            <p className="text-base leading-relaxed text-body-color mb-3">
              This website is provided for informational purposes and to facilitate service requests. You agree not to:
            </p>
            <ul className="space-y-2 pl-4">
              {[
                "Use the site for any unlawful purpose",
                "Attempt to disrupt or interfere with site functionality",
                "Submit false or misleading information through our forms",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-body-color">
                  <span className="mt-2 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">2</span>
              Quote Requests & Scheduling
            </h2>
            <p className="text-base leading-relaxed text-body-color mb-4">
              Submitting a quote request form does not constitute a confirmed booking. A service is confirmed
              only after direct communication with our team and mutual agreement on date, scope, and pricing.
            </p>
            <p className="text-base leading-relaxed text-body-color">
              All prices shown on the website are estimates. Final pricing may vary based on property size,
              condition, and scope of work discussed during assessment.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">3</span>
              Service Guarantee
            </h2>
            <div className="rounded-xl bg-primary/5 border border-primary/20 p-6 mb-4">
              <p className="text-base leading-relaxed text-body-color font-medium">
                We stand behind our work with a <span className="text-primary font-bold">two-week satisfaction guarantee</span>.
                If you are not satisfied with the results, contact us within 14 days of service and we will
                return to address the issue at no charge.
              </p>
            </div>
            <p className="text-base leading-relaxed text-body-color">
              This guarantee applies to the originally serviced areas and does not cover damage caused by
              pre-existing conditions, severe weather, or circumstances outside our control.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">4</span>
              Limitation of Liability
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              EcoTouch Exterior Service is not liable for any indirect, incidental, or consequential damages
              arising from use of this website or our services beyond the value of the service performed.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">5</span>
              Intellectual Property
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              All content on this site — including text, images, and logos — is the property of EcoTouch
              Exterior Service and may not be reproduced without written permission.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">6</span>
              Third-Party Links & Services
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              Our quote and contact forms are hosted by our booking and CRM platform, ServiceWizard, and
              submitting a form means you also agree to ServiceWizard's{" "}
              <a href="https://servicewizardapp.com/terms" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity">
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a href="https://servicewizardapp.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity">
                Privacy Policy
              </a>. Our site may also contain links to other third-party websites; we are not responsible for
              the content or privacy practices of those sites.
            </p>
          </div>

          <div className="border-t border-stroke" />

          <div>
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-sans normal-case tracking-normal">7</span>
              Governing Law
            </h2>
            <p className="text-base leading-relaxed text-body-color">
              These terms are governed by the laws of the State of Illinois. Any disputes shall be resolved
              in the courts of Cook County, Illinois.
            </p>
          </div>

        </div>

        {/* Contact box */}
        <div className="mt-12 rounded-2xl bg-gray-light p-8 border border-stroke">
          <h3 className="text-lg font-bold text-black mb-4">Questions about these terms?</h3>
          <div className="space-y-2 text-base text-body-color">
            <p>Email: <a href="mailto:ecotouchservicecom@gmail.com" className="text-primary hover:opacity-80 transition-opacity">ecotouchservicecom@gmail.com</a></p>
            <p>Phone: <a href="tel:2244464506" className="text-primary hover:opacity-80 transition-opacity">(224) 446-4506</a></p>
          </div>
        </div>

      </div>
    </section>
  );
}