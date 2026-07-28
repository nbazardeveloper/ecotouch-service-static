import { contactItems } from "@/components/Contact/contactData";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#1E232E] pt-48 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-0 right-20 h-48 w-48 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container relative z-10 text-center">
          <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
            Get In Touch
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-[52px] leading-tight mb-4">
            Contact Us
          </h1>
          <p className="text-white/60 text-base max-w-[520px] mx-auto leading-relaxed">
            Ready to get started? Fill out the form below and we'll get back to you within 2 hours.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 bg-gray-light/30">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 items-stretch lg:items-start">

            {/* LEFT — Info */}
            <div className="w-full lg:w-[380px] shrink-0 space-y-6">
              {contactItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-stroke shadow-one">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-body-color mb-1">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-semibold text-black hover:text-primary transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-black">{item.value}</p>
                    )}
                    {item.extra && item.extra}
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT — Form */}
            <div className="w-full flex-1 rounded-2xl bg-[#1E232E] p-4 md:p-6 border border-white/10 shadow-one mx-auto">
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
    </>
  );
}
