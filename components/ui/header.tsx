import { navigationLinks } from "@/content/site";

import Logo from "./logo";

export default function Header() {
  return (
    <header className="z-30 mt-2 w-full md:mt-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex flex-col gap-3 rounded-2xl border border-gray-800/80 bg-gray-900/90 px-3 py-3 backdrop-blur-xs md:h-14 md:flex-row md:items-center md:justify-between md:gap-4 md:py-0">
          <div className="flex w-full flex-col gap-3 md:contents">
            <div className="flex w-full min-w-0 justify-center md:order-1 md:w-auto md:justify-start">
              <Logo />
            </div>

            <ul className="grid w-full grid-cols-2 gap-2 sm:gap-3 md:order-3 md:flex md:w-auto md:shrink-0 md:gap-3">
              <li className="min-w-0">
                <a
                  href="#delivery"
                  className="btn-sm flex w-full items-center justify-center border border-gray-700/80 bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] px-2 py-[5px] text-center text-xs text-gray-200 hover:bg-[length:100%_150%] sm:text-sm"
                >
                  Delivery Model
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href="#contact"
                  className="btn-sm flex w-full items-center justify-center bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] px-2 py-[5px] text-center text-xs text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] sm:text-sm"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <nav className="w-full min-w-0 md:order-2 md:flex-1 md:flex md:justify-center">
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-indigo-200/65 sm:gap-x-5 sm:text-sm">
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
        </div>
      </div>
    </header>
  );
}
