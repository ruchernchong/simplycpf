import { Card, Typography } from "@heroui/react";
import type { Metadata } from "next";
import type { Graph } from "schema-dts";
import { StructuredData } from "@/components/seo/structured-data";
import { BASE_URL, OG_BASE, WEBSITE_ID } from "@/config";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const PRIVACY_DESCRIPTION =
  "SimplyCPF works without signing up. No account, no email, no backend database. Only anonymous usage analytics and a theme preference cookie.";

const PAGE_URL = `${BASE_URL}/privacy`;

export const metadata: Metadata = {
  title: "Privacy",
  description: PRIVACY_DESCRIPTION,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    ...OG_BASE,
    url: PAGE_URL,
  },
};

const schema: Graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}/#webpage`,
      name: "Privacy",
      description: PRIVACY_DESCRIPTION,
      url: PAGE_URL,
      inLanguage: "en-SG",
      isPartOf: { "@id": WEBSITE_ID },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "[data-privacy-summary]"],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Privacy", item: PAGE_URL },
      ],
    },
  ],
};

export default function PrivacyPage() {
  return (
    <>
      <StructuredData data={schema} />
      <div className="flex flex-col gap-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 text-center">
          <Typography type="h1">Privacy</Typography>
          <Typography color="muted" data-privacy-summary>
            SimplyCPF works without sign-up. There is no account to create, no
            email address to hand over, and no backend database holding your
            calculator inputs.
          </Typography>
        </div>

        <Card>
          <Card.Header>
            <Card.Title>What stays in your browser</Card.Title>
            <Card.Description>
              Calculator inputs never leave your device
            </Card.Description>
          </Card.Header>
          <Card.Content className="flex flex-col gap-4 text-muted">
            <p>
              Salary, age, citizenship, and other inputs you enter into the
              calculator, projection, what-if, and CPF LIFE tools are held in
              memory on your device and, where relevant, serialised into the URL
              so you can share or reopen a scenario.
            </p>
            <p>
              These values are not transmitted to a SimplyCPF backend because
              there is no backend database. The CPF calculations run in your
              browser.
            </p>
          </Card.Content>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>Anonymous usage analytics</Card.Title>
            <Card.Description>
              PostHog, routed through a first-party proxy
            </Card.Description>
          </Card.Header>
          <Card.Content className="flex flex-col gap-4 text-muted">
            <p>
              SimplyCPF uses PostHog to understand how the tools are used in
              aggregate. It captures anonymous events such as page views,
              interactions, and errors. Requests are routed through a
              first-party <code>/ph</code> proxy.
            </p>
            <p>
              Calculator inputs, email addresses, and personal identifiers are
              not attached to these events. PostHog may set its own cookies or
              local storage entries for session analytics.
            </p>
          </Card.Content>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>Cookies</Card.Title>
          </Card.Header>
          <Card.Content className="flex flex-col gap-4 text-muted">
            <p>
              A theme preference cookie is set so that your light or dark mode
              choice persists between visits.
            </p>
            <p>
              Beyond that and the PostHog entries noted above, SimplyCPF does
              not set cookies of its own.
            </p>
          </Card.Content>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>What we do not do</Card.Title>
          </Card.Header>
          <Card.Content className="flex flex-col gap-4 text-muted">
            <p>We do not sell your personal data.</p>
            <p>
              We do not require sign-up to use the CPF calculators and planning
              tools.
            </p>
            <p>
              We do not send marketing emails or newsletters, and there is no
              email collection flow on the site.
            </p>
            <p>
              We do not claim to replace the official CPF Board website for
              formal account actions or government services.
            </p>
          </Card.Content>
        </Card>
      </div>
    </>
  );
}
