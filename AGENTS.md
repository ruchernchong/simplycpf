# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

# SimplyCPF - Development Guide

A Next.js 16.5 application that calculates CPF (Central Provident Fund) contributions and helps users plan CPF outcomes following Singapore's 2023 Budget changes to income ceilings.

## Build and Test Commands

- `pnpm dev` - Start development server via Portless at `https://simplycpf.localhost`
- `PORTLESS=0 pnpm dev` - Start development server without Portless (direct `localhost:3000`)
- `pnpm build` - Build for production
- `pnpm build:analyze` (alias `pnpm build:analyse`) - Production build that also writes the Turbopack bundle report (`next build --analyze`), no second compile
- `pnpm start` - Start production server
- `pnpm lint` - Run Biome linting
- `pnpm format` - Format code with Biome
- `pnpm typecheck` - Run TypeScript type checking
- `pnpm test` - Run tests once with coverage
- `pnpm test:watch` - Run tests in watch mode
- `pnpm test:coverage` - Run tests with coverage report

CI (`.github/workflows/release.yml`) uses a single `pnpm/setup` step that installs pnpm and Node.js from `devEngines` in `package.json`, runs `pnpm install` and caches the pnpm store (`cache: true`). Keep `devEngines` as the source of truth for both versions.

## Code Style

- **Language**: Use English (Singapore) spelling across documentation and copy
- **Formatting**: Biome for formatting with 2-space indentation and double quotes
- **Imports**: Organised via Biome, absolute imports with `@/` prefix
- **Tailwind Classes**: Automatically sorted using Biome's `useSortedClasses` rule with `cn`, `clsx`, and `tw` functions
- **TypeScript**: Full type coverage, avoid `any` and `as` casts
- **State Management**: Zustand store for global state
- **Component Structure**: Functional components with explicit return types
- **File Naming**: kebab-case for all files (e.g., `user-input.tsx`, `calculate-cpf-contribution.ts`)
- **Variable/Function Naming**: camelCase for functions/variables, PascalCase for React component names
- **Error Handling**: Try/catch with helpful error messages, use optional chaining
- **Testing**: Vitest with descriptive test names, use `it.each` for data variations

## Documentation Maintenance

Keep documentation in sync with code changes:

- **Update AGENTS.md** when making:
  - Architectural changes (new state management patterns, data flow modifications)
  - New build/test commands or workflow changes
  - Changes to code style guidelines or conventions
  - Updates to key data structures or calculation logic
  - Additions of significant new features or components
- **Update README.md** when making:
  - User-facing feature additions or removals
  - Changes to setup/installation instructions
  - Updates to usage examples or API changes
  - Modifications to project description or scope
- **Both files** should be updated together for changes that affect both development workflow and user experience

## Architecture

### State Management

Calculator-wide shared state is managed through a Zustand store in `src/stores/`:

- `cpf-store.ts` - Core store holding the shared inputs (monthly income, birth date, citizenship status) and their setters. It is in-memory only: no `persist` middleware, so inputs reset on reload
- `cpf-store-context.ts` - Store types and context helpers
- `selectors.ts` - Computed selectors for derived state (age, age group, contribution results, etc.)

Keep derived and constant data out of store state. The current income ceiling date is `LATEST_INCOME_CEILING_DATE` in `src/constants/index.ts` (the newest `CPF_INCOME_CEILING` key), read directly where needed. Do not compare it with the clock: `new Date()` during prerender fails the Cache Components build.

The React provider lives in `src/providers/cpf-store-provider.tsx` and is composed from `src/app/providers.tsx`. Access the store via `src/hooks/use-cpf-store.ts`.

Self-contained pages that do not need cross-route shared state, such as the CPF projection page, can use page-local client state instead of introducing new global store slices.
Projection and what-if pages serialise form state into the URL with `nuqs` so results can be shared and reopened directly from search params.
Lead magnet flows such as the retirement readiness score use page-local client state and should not introduce new global store slices.

### CPF Calculation Logic

The core calculation happens in `src/lib/calculate-cpf-contribution.ts`:

- Takes income, year, and optional age group/ceiling preferences
- Uses age groups from `src/data/index.ts` which define contribution and distribution rates by age brackets
- Returns `ComputedResult` with employee/employer contributions and OA/SA/MA distributions
- Income is capped at the ceiling defined in `src/constants/index.ts` based on the year

Career-long projection logic lives in `src/lib/calculate-cpf-projection.ts`:

- Projects yearly balances across OA, SA, MA, and RA from the current age to a chosen end age
- Applies CPF floor interest rates, extra interest tiers, BHS overflow handling, and the age 55 SA to RA conversion
- Extra interest counts balances in CPF's order (RA, OA capped at $20,000, SA, MA). OA extra interest goes to SA below 55 and to RA from 55; SA, MA and RA extra interest stays in the account that earned it
- From 55 the `SA` allocation key carries the RA share: it goes to the RA up to the FRS set at age 55, then to the OA
- Supports optional housing withdrawals, annual voluntary top-ups, and OA to SA transfers
- Returns `ProjectionResult` with yearly balances, milestone snapshots, and simplified CPF LIFE estimates

### Key Data Structures

- **Age Groups** (`src/data/index.ts`): 8 age brackets with varying contribution rates (employee/employer) and distribution rates (OA/SA/MA percentages)
- **Effective-dated rate tables** (`src/data/index.ts`): `CPF_RATE_TABLES` lists citizen and graduated PR tables by effective date (1 Jan 2026, 1 Jan 2027). `getAgeGroupsForDate(dateOrYear, citizenship)` picks the latest table on or before the date; the newest table carries forward. The projection selects a table per projected calendar year; the calculator store and `/api/cpf/calculate` use the contribution `date` or today's Singapore date (`getSingaporeDate` in `src/lib/date-utils.ts`). The projection's starting year and age both come from one Singapore date. `/api/cpf/age-groups` and `/api/cpf/age-group/find` render per request and use `rateTableCacheHeaders` (`src/lib/cache-headers.ts`), which expires responses at the next table's Singapore midnight. Prerendered references (cheat sheet, `/cpf-rates.md`, `/llms-full.txt`, calculator SEO copy) list every table with its effective date instead of reading the clock; add a new `CPF_RATE_TABLES` entry and deploy before its effective date. `ageGroups` remains the 2026 table
- **Income Ceilings** (`src/constants/index.ts`): Ceiling values by year following the gradual increase from $6000 (pre-Sept 2023) to $8000 (Sept 2026)
- **Projection Constants** (`src/constants/cpf-retirement-sums.ts`, `src/constants/cpf-bhs.ts`, `src/constants/cpf-interest-tiers.ts`, `src/data/permanent-resident-rates.ts`): Retirement sums, BHS values, extra interest tiers, and PR graduated rates
- **Types** (`src/types/index.ts`): `AgeGroup`, `ContributionRate`, `DistributionRate`, `ComputedResult`, `ContributionResult`, `ProjectionParams`, `ProjectionResult`, `YearlyBalance`

### Testing Strategy

- Tests use Vitest with jsdom environment
- Coverage excludes: `node_modules`, `.next`, `.d.ts` files, config files, `src/proxy.ts`, and presentational UI under `src/components/` (see `vitest.config.ts`)
- Test files located alongside source in `__tests__` directories
- React component tests exist but are excluded from main test runs

### UI Components

- Public product screens use HeroUI v3 OSS (`@heroui/react`) and HeroUI Pro (`@heroui-pro/react`) with no provider; theme tokens live in `src/app/globals.css` using the HeroUI default variable names with SimplyCPF brand values (warm paper/ink/forest, OKLCH)
- Appearance comes from HeroUI props and theme tokens; `className` on component roots is for composition only (layout, sizing, gaps), never hardcoded colours
- Shared primitives in `src/components/shared/`: `SplitBar` (segmented proportional bars, fixed chart encoding: chart-1 OA, chart-2 SA/RA, chart-3 MA/employer, chart-4 take-home, chart-5 above-ceiling/clay), `Eyebrow` (from `section-header.tsx`), `StatBand`, `Wordmark`, `Logo`, `ErrorFallback`. Page headings are written inline in each screen (mono eyebrow, `h1`, optional lede), not wrapped in a shared component
- Product-facing icons use Lucide; `cn` is imported from `@heroui/react`
- Use named function declarations for components and exported functions, not arrow-function constants
- React Aria formatting is pinned to `en-SG` via `I18nProvider` in `src/app/providers.tsx`
- Charts use HeroUI Pro chart wrappers (Recharts underneath) where a real chart exists

### Route Groups

The application uses Next.js route groups for organisation:

- `(main)` - Main application routes (home, calculator, cpf-at-55, accrued-interest, what-if, cpf-life, cpf-cheat-sheet, cpf-check, projection, retirement-readiness, about, privacy, interest-rates, investments, faq)

### Developer Portal

Hosted by Docs7 at `https://docs.simplycpf.com`, built from `docs/` on `main`:

- **Configuration**: `docs/docs.json` (Mintlify-compatible Docs7 format) defines navigation, branding and the OpenAPI source
- **Content**: MDX files in `docs/` organised by category (api, examples, changelog); endpoint pages use `openapi: "METHOD /path"` frontmatter against `docs/openapi.json`
- **Agent endpoints**: Docs7 serves `llms.txt`, `llms-full.txt`, `.md` pages, search and the sitemap for the docs site
- **Proxy**: `src/proxy.ts` handles rate limiting, CSP, and LLM markdown negotiation for the homepage (`/` → `/index.md`); its `matcher` skips `/_next/static`, `/_next/image`, static asset files and the `/ph/*` PostHog rewrite

### Next.js Configuration

Key `next.config.ts` settings:

- **Turbopack**: Default bundler (stable since Next.js 16); production build filesystem cache is on by default in 16.3, and its disk cache garbage collector (`experimental.turbopackGc`) is on by default since 16.5
- **React Compiler**: Enabled via `reactCompiler: true` with Turbopack Rust (`experimental.turbopackRustReactCompiler: true`); no Babel plugin required
- **TypeScript**: Project uses TypeScript 7 (`^7`) so `next build` typechecking benefits from the faster local `tsc`
- **Typed Routes**: `typedRoutes: true` generates `RouteContext` type for route params
- **Typed Env**: `experimental.typedEnv` provides type-safe `process.env` access
- **Request Insights**: `experimental.requestInsights: true` adds the Request Insights panel to Next.js DevTools and the `next experimental-request-insights` CLI (dev only; timelines for the last 500 requests)
- **MCP Server**: The Next.js Model Context Protocol server at `/_next/mcp` is on by default since 16.4; no config flag needed
- **Strict Route Types**: `experimental.strictRouteTypes` type-checks App Router page props
- **Logging**: `logging.browserToTerminal` forwards browser errors to terminal; `logging.serverFunctions` logs server action execution in dev
- **Cache Components / Partial Prefetching**: `cacheComponents: true` (Partial Prerendering) and `partialPrefetching: true` are on. Rules that keep the build passing:
  - No `revalidate`, `dynamic` or `fetchCache` route segment exports; they are rejected under Cache Components
  - No clock reads (`new Date()`, `Date.now()`) during prerender. Server components that need the current year use `"use cache"` with `cacheLife("max")` (see `src/components/seo/cpf-retirement-sums-block.tsx`); client code avoids them or skips them when there is no input (the store's ceiling date is the latest entry in `CPF_INCOME_CEILING`; see `selectAge`)
  - `searchParams` reads go behind `<Suspense>` (see `/calculator`, the only `◐` route); every other page stays fully static
  - Uncached I/O such as `readFile` in OG image routes goes in a `"use cache"` function, or the route turns dynamic

### API Routes

RESTful API endpoints under `/api/cpf/` provide programmatic access to CPF calculations:

- **Calculation**: `/calculate`, `/calculate/batch`, `/projection`
- **Age Groups**: `/age-groups`, `/age-group/find`, `/age/from-birthdate`
- **Income Ceiling**: `/ceiling`, `/ceiling/timeline`
- **Interest Rates**: `/interest-rates`, `/interest-rates/smra`, `/interest-rates/trend`
- **Investment**: `/investment-comparison`

Other API routes:

- `/api/resources/cpf-cheat-sheet` - Generates the public cheat sheet PDF

### LLM Integration Routes

Routes for AI/LLM consumption following the llms.txt specification:

- `/llms.txt` - Concise agent index following the llms.txt file-list format, including when-to-use guidance
- `/openapi.json` - Public OpenAPI 3.1 document, imported from `docs/openapi.json`, the same file Docs7 renders
- `/index.md` - Markdown homepage overview using shared CPF constants
- `/llms-full.txt` - Extended site reference previously served in llms.txt
- `/agent-not-found.md` - Markdown 404 recovery body; fallback rewrite applies only after filesystem and dynamic routes fail

Negotiated HTML and Markdown responses include `Vary: Accept, Accept-Encoding`. `src/lib/markdown-response.ts` handles media-range specificity, quality values and recovery bodies. Proxy overwrites the internal `x-simplycpf-markdown` request header before the fallback rewrite; it does not change RSC navigation.

Run `node scripts/verify-agent-readiness.mjs https://simplycpf.localhost` with Portless running to verify all machine-readable documents and CPF API operations. Production canonical identity defaults to the apex domain, development follows `PORTLESS_URL`, and `NEXT_PUBLIC_BASE_URL` remains an explicit override.

### Custom Hooks

Located in `src/hooks/`:

- `use-calculated-cpf.ts` - Hook for accessing calculated CPF contribution results
- `use-form-step.ts` - Multi-step form navigation helpers
- `use-animated-number.tsx` - Animated number transitions for displaying results
- `use-cpf-store.ts` - Hook for accessing the Zustand CPF store

### Utilities

- `src/lib/cache-headers.ts` - Standardised cache header utilities for API responses
- `src/lib/calculate-retirement-readiness.ts` - Scoring logic and next-step recommendations for the readiness assessment
- `src/lib/date-utils.ts` / `src/lib/format-date-input.ts` - Birth-date input formatting and validation
- `src/lib/error-handler.ts` - Centralised error handling with consistent API error responses
- `src/lib/format.ts` - Number and currency formatting utilities
- `src/lib/get-cpf-cheat-sheet-data.ts` - Shared CPF reference data used by the cheat sheet page and PDF export
- `src/config/index.ts` - Application configuration constants

### Key Components

- **CPF Income Ceiling Timeline** (`cpf-income-ceiling-timeline.tsx`): Interactive timeline showing the progression of CPF income ceiling changes from pre-2023 to final 2026 ceiling
- **PDF Export** (`src/components/pdf/`): Generate and download CPF calculation results as PDF documents using `@react-pdf/renderer`
- **Retirement Readiness** (`src/components/retirement-readiness/`): On-page readiness score assessment form and result view for `/retirement-readiness`
- **Home Page Components** (`src/components/home/`): `home-hero.tsx` (global salary/DOB/citizenship inputs + short-answer card), `home-confusions.tsx`, `home-three-ages.tsx`
- **At 55** (`src/components/cpf-at-55/`): projected day-before/day-after balances around the SA closure, cohort retirement sums for `/cpf-at-55`
- **Accrued Interest** (`src/components/accrued-interest/`): OA housing accrued-interest illustration for `/accrued-interest`, powered by `src/lib/calculate-accrued-interest.ts`
- **CPF Check** (`src/components/cpf-check/`): five self-assessment cards for `/cpf-check` (local state only, nothing recorded)
- **CPF Cheat Sheet** (`src/components/cpf-cheat-sheet/`): printable cheat sheet card and print button for `/cpf-cheat-sheet`
- **Projection Components** (`src/components/projection/`): Projection form, stacked balance chart, milestone cards, CPF LIFE estimate card, and yearly projection table for the `/projection` page
- **What-If Components** (`src/components/what-if/`): Scenario selector, scenario-specific forms, comparison chart, and result cards for the `/what-if` page
- **CPF LIFE Components** (`src/components/cpf-life/`): CPF LIFE payout estimator inputs, plan comparison cards, and retirement sum references for the `/cpf-life` page

## Design System

See `.claude/skills/design-language-system/SKILL.md` for complete design system documentation.

### Key Principles

- **Aesthetic:** Warm paper, ink, one green (forest). \"Look accurate\": numbers are the hero
- **Colours:** HeroUI default theme variable names with brand values in OKLCH via `globals.css`; fixed chart encoding, clay for caveats
- **Typography:** Geist font family

### Spacing Rules (IMPORTANT)

Philosophy: **"Push Down, Not Pull Up"**. Elements push content below them rather than pulling from above.

- **NO `mt-*` or `pt-*`**. Use `mb-*`, `pb-*`, and `gap-*` instead
- **Use `gap-*`** for flex/grid containers
- **Exception:** `pt-*` allowed only for sticky elements offsetting fixed headers

| Utility | Use When                                           |
| ------- | -------------------------------------------------- |
| `gap-*` | Flex/grid containers (preferred)                   |
| `mb-*`  | Spacing between siblings in non-flex/grid contexts |
| `pb-*`  | Internal padding at bottom of containers           |

**8px Grid System:** All spacing must be multiples of 8px.

| Token | Pixels | Use Case                     |
| ----- | ------ | ---------------------------- |
| `2`   | 8px    | Tight (icons, related items) |
| `4`   | 16px   | Default (form fields, lists) |
| `6`   | 24px   | Sections (card content)      |
| `8`   | 32px   | Large (between cards)        |
| `12`  | 48px   | Page sections                |

**Avoid:** `1`, `3`, `5`, `7` (not 8px multiples)

### Tailwind CSS v4 Conventions

- Use `size-*` instead of `w-* h-*` for square elements
- Use `gap-*` for flex/grid containers
- CSS-first configuration in `globals.css` with `@theme inline`

### Off-Limits

- **Dark mode** is fully supported: `.dark` token block in `globals.css` mirrors the light tokens with the brand's dark values

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
