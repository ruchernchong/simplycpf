import type { MetadataRoute } from "next";
import { BASE_URL } from "@/config";

/**
 * Build-time constant rather than `new Date()` per entry. Stamping every URL
 * with "today" on every build tells crawlers the whole site changed daily,
 * which is noise, the signal is worth more when it is honest.
 */
const lastModified = new Date(process.env.VERCEL_GIT_COMMIT_DATE ?? Date.now());

/** Public product and reference pages, in rough order of importance. */
const routes = [
  "",
  "/calculator",
  "/projection",
  "/what-if",
  "/cpf-life",
  "/cpf-at-55",
  "/accrued-interest",
  "/cpf-check",
  "/cpf-cheat-sheet",
  "/retirement-readiness",
  "/interest-rates",
  "/investments",
  "/about",
  "/privacy",
  "/faq",
  "/faq/general",
  "/faq/contribution-rates",
  "/faq/projection",
  "/faq/cpf-life",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
  }));
}
