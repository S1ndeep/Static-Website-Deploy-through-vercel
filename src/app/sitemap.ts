import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;

  const routes = [
    "",
    "/about",
    "/academics",
    "/campus",
    "/activities",
    "/student-life",
    "/achievements",
    "/events",
    "/admissions",
    "/contact",
    "/privacy-policy",
    "/delete-account",
    "/community-guidelines",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/admissions" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/admissions" ? 0.9 : 0.8,
  }));
}
