import Image from "next/image";

import SectionHeading from "@/components/section-heading";
import Spotlight from "@/components/spotlight";
import { overviewCards } from "@/content/site";
import WorkflowImage01 from "@/public/images/workflow-01.png";
import WorkflowImage02 from "@/public/images/workflow-02.png";
import WorkflowImage03 from "@/public/images/workflow-03.png";

const overviewImages = [WorkflowImage01, WorkflowImage02, WorkflowImage03];

export default function ServiceOverview() {
  return (
    <section id="services" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          <SectionHeading
            eyebrow="Service Overview"
            title="Technology capabilities structured around business delivery"
            description="Our service portfolio is designed to support organisations that need reliable engineering, connected systems, and practical technology leadership."
          />
          <Spotlight className="group mx-auto grid max-w-sm items-start gap-6 lg:max-w-none lg:grid-cols-3">
            {overviewCards.map((card, index) => (
              <article
                key={card.title}
                className="group/card relative h-full overflow-hidden rounded-2xl bg-gray-800 p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full before:bg-indigo-500/80 before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full after:bg-indigo-500 after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100"
              >
                <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-gray-950 after:absolute after:inset-0 after:bg-linear-to-br after:from-gray-900/50 after:via-gray-800/25 after:to-gray-900/50">
                  <Image
                    className="inline-flex"
                    src={overviewImages[index]}
                    width={350}
                    height={288}
                    alt={card.title}
                  />
                  <div className="p-6">
                    <div className="mb-3">
                      <span className="btn-sm relative rounded-full bg-gray-800/40 px-2.5 py-0.5 text-xs font-normal before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_bottom,--theme(--color-gray-700/.15),--theme(--color-gray-700/.5))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]">
                        <span className="bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent">
                          {card.eyebrow}
                        </span>
                      </span>
                    </div>
                    <h3 className="mb-3 font-nacelle text-xl font-semibold text-gray-100">
                      {card.title}
                    </h3>
                    <p className="text-indigo-200/65">{card.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </Spotlight>
        </div>
      </div>
    </section>
  );
}
