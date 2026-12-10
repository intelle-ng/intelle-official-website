import type { MetadataRoute } from "next";
import { company } from "@/content/company";

const routes = [
  "",
  "/about",
  "/services",
  "/rentals",
  "/platform",
  "/partners",
  "/book-consultation",
  "/contact",
  "/terms",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${company.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
