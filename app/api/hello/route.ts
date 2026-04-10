import { siteConfig } from "@/content/site";

export async function GET() {
  return Response.json({
    company: siteConfig.name,
    services: [
      "Software Development",
      "Web Application Development",
      "Mobile Application Development",
      "System Integration",
      "Digital Platform Development",
      "IT Consultancy Services",
    ],
  });
}
