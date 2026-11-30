import { Typography } from "@heroui/react";
import type { Metadata } from "next";
import type { Graph } from "schema-dts";
import CpfLifeContent from "@/components/cpf-life/cpf-life-content";
import CpfLifeDefinitionBlock from "@/components/seo/cpf-life-definition-block";
import CpfRetirementSumsBlock from "@/components/seo/cpf-retirement-sums-block";
import { StructuredData } from "@/components/seo/structured-data";
import { Eyebrow } from "@/components/shared/section-header";
import { BASE_URL, OG_BASE, OG_IMAGE, WEBSITE_ID } from "@/config";
import faqCpfLifeData from "@/data/faq-cpf-life.json";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
  title: "CPF LIFE Estimator: Estimate Your Monthly Payout",
  description:
    "Estimate your CPF LIFE monthly payout using your Retirement Account balance. Compare the Standard, Escalating, Basic, and defer-to-70 scenarios without logging in.",
  keywords:
    "CPF LIFE estimator, CPF LIFE payout calculator, how much CPF LIFE will I get, CPF LIFE Standard plan, CPF LIFE Escalating plan",
  alternates: {
    canonical: "/cpf-life",
  },
  openGraph: {
    ...OG_BASE,
    description:
      "Estimate your CPF LIFE monthly payout and compare the different plan types without logging in.",
    url: `${BASE_URL}/cpf-life`,
    images: [{ ...OG_IMAGE, alt: "CPF LIFE Estimator, SimplyCPF" }],
  },
};

const schema: Graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}/cpf-life/#webpage`,
      name: "CPF LIFE Estimator",
      description:
        "Estimate CPF LIFE monthly payouts using your Retirement Account balance and compare the Standard, Escalating, Basic, and defer-to-70 scenarios.",
      url: `${BASE_URL}/cpf-life`,
      inLanguage: "en-SG",
      isPartOf: { "@id": WEBSITE_ID },
      keywords:
        "CPF LIFE estimator, CPF LIFE payout calculator, Standard plan, Escalating plan, Basic plan",
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1"] },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "CPF LIFE",
          item: `${BASE_URL}/cpf-life`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqCpfLifeData.map(({ question, answer }) => ({
        "@type": "Question" as const,
        name: question,
        acceptedAnswer: { "@type": "Answer" as const, text: answer },
      })),
    },
    {
      "@type": "SoftwareApplication",
      name: "SimplyCPF CPF LIFE Estimator",
      url: `${BASE_URL}/cpf-life`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "SGD" },
      featureList: [
        "Estimate CPF LIFE monthly payouts",
        "Compare Standard, Escalating, and Basic plans",
        "Estimate the effect of deferring payouts to age 70",
      ],
    },
  ],
};

export default function CpfLifePage() {
  return (
    <>
      <StructuredData data={schema} />
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <Eyebrow color="muted">CPF LIFE</Eyebrow>
          <Typography type="h1">One balance, three payout shapes</Typography>
          <div className="max-w-[76ch]">
            <Typography color="muted">
              The plans differ in shape, not in generosity: the same Retirement
              Account buys a flat payout, a rising one that starts lower, or a
              lower one that can fall further. We show all three side by side
              and rank none of them.
            </Typography>
          </div>
        </header>
        <CpfLifeContent />
        <CpfLifeDefinitionBlock />
        <CpfRetirementSumsBlock />
      </div>
    </>
  );
}
