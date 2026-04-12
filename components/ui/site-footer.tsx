import Image from "next/image";

import { navigationLinks, serviceCards, siteConfig } from "@/content/site";
import FooterIllustration from "@/public/images/footer-illustration.svg";

import Logo from "./logo";

export default function SiteFooter() {
  return (
    <footer>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
          aria-hidden="true"
        >
          <Image
            className="max-w-none"
            src={FooterIllustration}
            width={1076}
            height={378}
            alt=""
          />
        </div>
        <div className="grid gap-10 py-8 md:grid-cols-[1.2fr_.8fr_.9fr] md:py-12">
          <div className="space-y-4">
            <div>
              <Logo />
            </div>
            <p className="max-w-md text-sm text-indigo-200/65">
              {siteConfig.name} provides enterprise IT services across software
              engineering, platform delivery, system integration, and
              technology consultancy.
            </p>
            <p className="max-w-md text-sm text-indigo-200/65">
              {siteConfig.companyRegistrationNumber}
            </p>
            <div className="space-y-2 text-sm text-indigo-200/65">
              <p>
                <a
                  className="transition hover:text-indigo-300"
                  href={siteConfig.emailHref}
                >
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <a
                  className="transition hover:text-indigo-300"
                  href={siteConfig.phoneHref}
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a
                  className="transition hover:text-indigo-300"
                  href={siteConfig.addressHref}
                >
                  {siteConfig.address}
                </a>
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">Menus</h3>
            <ul className="space-y-2 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className="text-indigo-200/65 transition hover:text-indigo-300"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">Core Services</h3>
            <ul className="space-y-2 text-sm">
              {serviceCards.slice(0, 4).map((service) => (
                <li key={service.title} className="text-indigo-200/65">
                  {service.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800/70 py-6 text-sm text-indigo-200/50">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
