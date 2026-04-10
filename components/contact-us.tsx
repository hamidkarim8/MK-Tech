import ContactForm from "@/components/contact-form";
import SectionHeading from "@/components/section-heading";
import { siteConfig } from "@/content/site";

export default function ContactUs() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          <SectionHeading
            eyebrow="Contact Us"
            title="Discuss your next technology initiative with MK Technologies"
            description="Whether you are planning a new platform, modernising legacy systems, or evaluating your next delivery phase, our team is ready to support the conversation."
          />

          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div className="relative rounded-2xl bg-linear-to-br from-gray-900/60 via-gray-800/30 to-gray-900/60 p-8 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-gray-800/80">
              <div className="mb-6">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-indigo-200/50">
                  Corporate Enquiries
                </p>
                <h3 className="font-nacelle text-3xl font-semibold text-gray-100">
                  {siteConfig.name}
                </h3>
              </div>

              <div className="space-y-5 text-indigo-200/65">
                <div>
                  <p className="mb-1 text-sm font-medium text-gray-100">
                    Email
                  </p>
                  <a
                    className="transition-colors hover:text-indigo-300"
                    href={siteConfig.emailHref}
                  >
                    {siteConfig.email}
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-sm font-medium text-gray-100">
                    Phone
                  </p>
                  <a
                    className="transition-colors hover:text-indigo-300"
                    href={siteConfig.phoneHref}
                  >
                    {siteConfig.phone}
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-sm font-medium text-gray-100">
                    Address
                  </p>
                  <a
                    className="transition-colors hover:text-indigo-300"
                    href={siteConfig.addressHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {siteConfig.address}
                  </a>
                </div>
                <div className="rounded-2xl border border-gray-800/80 bg-gray-950/60 p-5">
                  <p className="mb-2 font-medium text-gray-100">
                    Engagement focus
                  </p>
                  <p>
                    Software delivery, digital platform development, mobile and
                    web application projects, system integration, and IT
                    consultancy engagements.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl bg-gray-900/80 p-8 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-gray-800/80">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
