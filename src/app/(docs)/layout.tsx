import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { ReactNode } from "react";
import { source } from "@/app/(docs)/lib/source";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function DeveloperLayout({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  return (
    <RootProvider theme={{ defaultTheme: "light" }}>
      <DocsLayout tree={source.pageTree} nav={{ title: "API Documentation" }}>
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
