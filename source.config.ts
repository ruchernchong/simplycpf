import { rehypeCodeDefaultOptions } from "fumadocs-core/mdx-plugins";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";
// TODO: Twoslash disabled - requires explicit `langs` config for Shiki to load 'js' language for type popups
// import { transformerTwoslash } from "fumadocs-twoslash";
// import { createFileSystemTypesCache } from "fumadocs-twoslash/cache-fs";

export const docs = defineDocs({
  dir: "docs",
  docs: {
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      transformers: [
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        // transformerTwoslash({ typesCache: createFileSystemTypesCache() }),
      ],
    },
  },
});
