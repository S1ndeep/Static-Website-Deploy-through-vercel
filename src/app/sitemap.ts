import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;
  const currentDate = new Date();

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
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: route === "" || route === "/admissions" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/admissions" ? 0.9 : 0.8,
  }));
}
