import ContactUs from "@/components/contact-us";
import DeliveryModel from "@/components/delivery-model";
import FinalCta from "@/components/final-cta";
import Hero from "@/components/hero";
import PageIllustration from "@/components/page-illustration";
import ServiceGrid from "@/components/service-grid";
import ServiceOverview from "@/components/service-overview";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <ServiceOverview />
      <ServiceGrid />
      <DeliveryModel />
      <ContactUs />
      <FinalCta />
    </>
  );
}
