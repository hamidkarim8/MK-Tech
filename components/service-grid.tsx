import Image from "next/image";

import SectionHeading from "@/components/section-heading";
import { serviceCards } from "@/content/site";
import BlurredShapeGray from "@/public/images/blurred-shape-gray.svg";
import BlurredShape from "@/public/images/blurred-shape.svg";
import FeaturesImage from "@/public/images/features.png";

export default function ServiceGrid() {
  return (
    <section className="relative">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 -mt-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShapeGray}
          width={760}
          height={668}
          alt=""
        />
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-80 -translate-x-[120%] opacity-50"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShape}
          width={760}
          height={668}
          alt=""
        />
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          <SectionHeading
            eyebrow="Core Services"
            title="A complete IT services portfolio for modern organisations"
            description="MK Technologies provides the engineering and advisory capabilities required to launch new digital products, modernise existing systems, and improve operational continuity."
          />
          <div className="flex justify-center overflow-hidden pb-8 md:pb-12" data-aos="fade-up">
            <Image
              className="h-auto w-full max-w-full"
              src={FeaturesImage}
              width={1104}
              height={384}
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 90vw, 1104px"
              alt="MK Technologies digital services presentation"
            />
          </div>
          <div className="mx-auto grid max-w-sm gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((service, index) => (
              <article
                key={service.title}
                className="relative rounded-2xl border border-gray-800/80 bg-linear-to-br from-gray-900/70 via-gray-800/35 to-gray-900/70 p-6 backdrop-blur-xs"
                data-aos="fade-up"
                data-aos-delay={index * 75}
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-indigo-500/20 bg-indigo-500/10 font-nacelle text-sm font-semibold text-indigo-200">
                  {(index + 1).toString().padStart(2, "0")}
                </div>
                <h3 className="mb-2 font-nacelle text-xl font-semibold text-gray-100">
                  {service.title}
                </h3>
                <p className="text-indigo-200/65">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
