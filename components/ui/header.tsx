import { navigationLinks } from "@/content/site";

import Logo from "./logo";

export default function Header() {
  return (
    <header className="z-30 mt-2 w-full md:mt-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex min-h-14 flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-800/80 bg-gray-900/90 px-3 py-3 backdrop-blur-xs md:h-14 md:flex-nowrap md:py-0">
          <div className="flex items-center">
            <Logo />
          </div>

          <nav className="order-3 w-full md:order-2 md:w-auto">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-indigo-200/65">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className="transition-colors hover:text-indigo-200"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="order-2 flex items-center justify-end gap-3 md:order-3">
            <li>
              <a
                href="#delivery"
                className="btn-sm border border-gray-700/80 bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] py-[5px] text-gray-200 hover:bg-[length:100%_150%]"
              >
                Delivery Model
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="btn-sm bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] py-[5px] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%]"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
