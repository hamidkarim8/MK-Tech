export const siteConfig = {
  name: "MK Technologies",
  description:
    "MK Technologies delivers enterprise software development, web application development, mobile application development, system integration, digital platform development, and IT consultancy services.",
  email: "management@mktechnologies.my",
  emailHref: "mailto:management@mktechnologies.my",
  phone: "+60 16-635 4563",
  phoneHref: "tel:+60166354563",
  address: "Kuala Lumpur, Malaysia",
  addressHref: "https://www.google.com/maps/place/Kuala+Lumpur,+Malaysia",
  companyRegistrationNumber: "202603093151 (003839732-K)"
} as const;

export const navigationLinks = [
  { label: "Services", href: "#services" },
  { label: "Delivery", href: "#delivery" },
  { label: "Advantages", href: "#advantages" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroMetrics = [
  { value: "Core Service Expertise", label: "Six specialized domains of IT excellence" },
  { value: "Integrated Delivery Model", label: "Seamless execution from concept to production" },
  { value: "Enterprise Standards", label: "Ensuring performance, security, and scalability" },
] as const;

export const overviewCards = [
  {
    eyebrow: "Software Engineering",
    title: "Custom solutions built for operational resilience",
    description:
      "We deliver software, web, and mobile products engineered around business requirements, secure architecture, and maintainable delivery standards.",
  },
  {
    eyebrow: "Platform Integration",
    title: "Connected systems that support unified business processes",
    description:
      "From system integration to digital platform delivery, MK Technologies helps organisations connect data, services, and teams across critical workflows.",
  },
  {
    eyebrow: "Consulting Services",
    title: "Technology decisions grounded in commercial priorities",
    description:
      "Our consultancy services help leadership teams clarify delivery roadmaps, reduce implementation risk, and modernise with confidence.",
  },
] as const;

export const serviceCards = [
  {
    title: "Software Development",
    description:
      "Design and build business-critical software aligned with security, performance, and long-term maintainability requirements.",
  },
  {
    title: "Web Application Development",
    description:
      "Create robust web platforms that support internal operations, partner collaboration, and customer-facing digital experiences.",
  },
  {
    title: "Mobile Application Development",
    description:
      "Develop mobile solutions that extend enterprise workflows to field teams, customers, and decision-makers on the move.",
  },
  {
    title: "System Integration",
    description:
      "Connect fragmented applications and data sources into a unified environment that improves visibility and operational efficiency.",
  },
  {
    title: "Digital Platform Development",
    description:
      "Build scalable digital platforms that support service delivery, process automation, and future business expansion.",
  },
  {
    title: "IT Consultancy Services",
    description:
      "Provide strategic guidance on architecture, implementation planning, technology selection, and digital transformation priorities.",
  },
] as const;

export const deliveryPillars = [
  {
    title: "Discovery and planning",
    description:
      "We define scope, architecture direction, delivery phases, and governance expectations before development begins.",
  },
  {
    title: "Engineering and integration",
    description:
      "Our teams execute build and integration work with clear technical ownership, structured collaboration, and measurable milestones.",
  },
  {
    title: "Quality and launch readiness",
    description:
      "Validation, rollout preparation, and stakeholder alignment are embedded throughout the delivery cycle to reduce operational risk.",
  },
  {
    title: "Continuous improvement",
    description:
      "After launch, we help organisations enhance performance, support adoption, and plan the next stage of platform growth.",
  },
] as const;

export const advantageCards = [
  {
    title: "Enterprise-ready delivery",
    description:
      "Solutions are designed with scalability, accountability, and maintainability in mind from the earliest planning stages.",
  },
  {
    title: "Cross-functional execution",
    description:
      "We bridge product, engineering, and operational requirements so delivery outcomes stay connected to business value.",
  },
  {
    title: "Strategic Technology Alignment",
    description:
      "Every engagement is structured to support existing systems, future expansion plans, and practical implementation timelines.",
  },
  {
    title: "Transparent collaboration",
    description:
      "Clear communication, documented decisions, and disciplined delivery practices keep stakeholders informed at every phase.",
  },
] as const;
