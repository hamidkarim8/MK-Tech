import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/content/site";
import logo from "@/public/images/mk-logo.svg";

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-3"
      aria-label={siteConfig.name}
    >
      <Image
        src={logo}
        alt={siteConfig.name}
        width={32}
        height={32}
        className="block"
      />
      <span className="font-nacelle text-lg font-semibold text-gray-100 leading-none mt-1">
        {siteConfig.name}
      </span>
    </Link>
  );
}