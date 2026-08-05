"use client";

import { contactItems } from "./contactData";
import { trackPhoneClick } from "@/lib/gtagEvents";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-[#1E232E]">
      <div className="container">

        {/* Section title */}
        <div className="text-center mb-12">
          <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
            Get In Touch
          </span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-[45px]">
            Contact Us
          </h2>
          <p className="mt-4 text-base text-white/60 max-w-[520px] mx-auto leading-relaxed">
            Ready to get started? Fill out the form and we'll get back to you within 2 hours.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-stretch lg:items-start">

          {/* LEFT — Info */}
          <div className="w-full lg:w-[360px] shrink-0 space-y-4">
            {contactItems.map((item, i) => (
              <div key={i} className="flex items-start gap-4 rounded-2xl bg-white/5 p-5 border border-white/10">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-1">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      onClick={item.href.startsWith("tel:") ? trackPhoneClick : undefined}
                      className="text-sm font-semibold text-white hover:text-primary transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-white">{item.value}</p>
                  )}
                  {item.extra && item.extra}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT — Form */}
          <div className="w-full flex-1 rounded-2xl bg-black/30 p-4 md:p-6 border border-white/10 shadow-one mx-auto">
            <iframe
              src="https://app.servicewizardapp.com/embed/form/W5lZaWDRLk9ohITzqIwf"
              width="100%"
              height="700"
              className="rounded-xl border-0"
              title="Get a Free Quote"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
