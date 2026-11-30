import { createAPIPage } from "fumadocs-openapi/ui";
import { cacheLife } from "next/cache";
import type { ComponentProps } from "react";
import { openapi } from "@/app/(docs)/lib/openapi";
import client from "./api-page.client";

const BaseAPIPage = createAPIPage(openapi, {
  client,
});

// Shiki reads the clock while highlighting code samples, which blocks
// prerendering under Cache Components unless the render is cached.
export async function APIPage(
  props: ComponentProps<typeof BaseAPIPage>,
): Promise<React.ReactNode> {
  "use cache";
  cacheLife("max");
  return <BaseAPIPage {...props} />;
}
