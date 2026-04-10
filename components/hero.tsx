import Image from "next/image";

import { heroMetrics, siteConfig } from "@/content/site";
import HeroImage from "@/public/images/hero-image-01.jpg";

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="pb-12 text-center md:pb-16">
            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-4xl font-semibold text-transparent md:text-5xl lg:text-6xl"
              data-aos="fade-up"
            >
            Reliable Tech. Real Growth.
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-xl text-indigo-200/65"
                data-aos="fade-up"
                data-aos-delay={150}
              >
                {siteConfig.name} helps organisations plan, build, and scale
                digital solutions through software development, web and mobile
                applications, system integration, digital platforms, and IT
                consultancy services.
              </p>
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
                <div data-aos="fade-up" data-aos-delay={300}>
                  <a
                    className="btn group mb-4 w-full bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                    href="#services"
                  >
                    <span className="relative inline-flex items-center">
                      Explore Services
                      <span className="ml-1 tracking-normal text-white/50 transition-transform group-hover:translate-x-0.5">
                        
                      </span>
                    </span>
                  </a>
                </div>
                <div data-aos="fade-up" data-aos-delay={450}>
                  <a
                    className="btn w-full border border-gray-700/80 bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] text-gray-200 hover:bg-[length:100%_150%] sm:ml-4 sm:w-auto"
                    href="#contact"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative overflow-hidden rounded-2xl bg-gray-900 p-px before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]"
            data-aos="fade-up"
            data-aos-delay={200}
          >
            <div className="relative overflow-hidden rounded-[inherit] bg-gray-950">
              <Image
                className="h-auto w-full opacity-55 grayscale"
                src={HeroImage}
                width={1104}
                height={576}
                priority
                alt="MK Technologies enterprise technology delivery overview"
              />
              <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-gray-950/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="grid gap-4 md:grid-cols-3">
                  {heroMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-gray-800/80 bg-gray-950/80 p-5 backdrop-blur-xs"
                    >
                      <div className="mb-2 font-nacelle text-2xl font-semibold text-gray-100">
                        {metric.value}
                      </div>
                      <p className="text-sm text-indigo-200/65">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
