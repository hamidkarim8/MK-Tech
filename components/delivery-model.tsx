import SectionHeading from "@/components/section-heading";
import { advantageCards, deliveryPillars } from "@/content/site";

export default function DeliveryModel() {
  return (
    <>
      <section id="delivery" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow="Delivery Model"
              title="A structured approach from planning through optimisation"
              description="We combine consulting discipline with practical engineering execution so technology initiatives remain aligned with business objectives at every stage."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {deliveryPillars.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className="relative rounded-2xl bg-gray-900/60 p-6 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-gray-800/80"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="mb-4 inline-flex rounded-full border border-gray-700/80 bg-gray-800/60 px-3 py-1 text-xs font-medium text-indigo-200">
                    Phase {index + 1}
                  </div>
                  <h3 className="mb-3 font-nacelle text-2xl font-semibold text-gray-100">
                    {pillar.title}
                  </h3>
                  <p className="text-indigo-200/65">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="advantages" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow="Why MK Technologies"
              title="A technology partner focused on governance, clarity, and scale"
              description="Our teams support enterprise delivery environments where dependable execution, transparent communication, and long-term fit matter as much as speed."
            />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {advantageCards.map((card, index) => (
                <article
                  key={card.title}
                  className="relative rounded-2xl border border-gray-800/80 bg-linear-to-br from-gray-900/70 via-gray-800/35 to-gray-900/70 p-6 backdrop-blur-xs"
                  data-aos="fade-up"
                  data-aos-delay={index * 75}
                >
                  <h3 className="mb-3 font-nacelle text-xl font-semibold text-gray-100">
                    {card.title}
                  </h3>
                  <p className="text-indigo-200/65">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
