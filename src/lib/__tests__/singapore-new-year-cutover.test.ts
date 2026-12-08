import type { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET as findAgeGroup } from "@/app/api/cpf/age-group/find/route";
import { GET as listAgeGroups } from "@/app/api/cpf/age-groups/route";
import { POST as calculateBatch } from "@/app/api/cpf/calculate/batch/route";
import { POST as calculate } from "@/app/api/cpf/calculate/route";
import { calculateCpfProjection } from "@/lib/calculate-cpf-projection";
import type { AgeGroup } from "@/types";

// `connection()` needs a request scope, which unit tests do not have.
vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  connection: vi.fn(async () => {}),
}));

// One second either side of midnight on 1 January 2027 in Singapore (UTC+8).
const LAST_SECOND_2026 = "2026-12-31T15:59:59Z";
const FIRST_SECOND_2027 = "2026-12-31T16:00:00Z";

const BOUNDARY = [
  { now: LAST_SECOND_2026, year: 2026, age58Total: 1700 },
  { now: FIRST_SECOND_2027, year: 2027, age58Total: 1775 },
];

// Host time zones on both sides of Singapore: Kiritimati (UTC+14) is already
// in 2027 at the last 2026 second, Los Angeles is still in 2026 at the first
// 2027 second.
const HOST_ZONES = ["UTC", "America/Los_Angeles", "Pacific/Kiritimati"];

const originalTz = process.env.TZ;

function at(now: string, tz: string): void {
  process.env.TZ = tz;
  vi.useFakeTimers({ now: new Date(now) });
}

afterEach(() => {
  vi.useRealTimers();
  process.env.TZ = originalTz;
});

function findRequest(age: number): Request {
  return new Request(`http://localhost/api/cpf/age-group/find?age=${age}`);
}

function jsonRequest(body: unknown): NextRequest {
  return { json: async () => body } as unknown as NextRequest;
}

describe.each(HOST_ZONES)("Singapore New Year cutover on a %s host", (tz) => {
  describe.each(BOUNDARY)("at $now", ({ now, year, age58Total }) => {
    it(`starts the projection in ${year}`, () => {
      at(now, tz);
      const [first] = calculateCpfProjection({
        monthlyIncome: 5000,
        birthDate: "",
        startAge: 58,
        endAge: 58,
        citizenship: "citizen",
      }).yearlyBalances;

      expect(first.year).toBe(year);
      expect(first.contributions.total).toBe(age58Total * 12);
    });

    it("derives the starting age from the same Singapore date", () => {
      at(now, tz);
      const [first] = calculateCpfProjection({
        monthlyIncome: 5000,
        birthDate: "01/1970",
        endAge: 70,
        citizenship: "citizen",
      }).yearlyBalances;

      expect(first.year).toBe(year);
      expect(first.age).toBe(year - 1970);
    });

    it(`lists the ${year} table from /api/cpf/age-groups`, async () => {
      at(now, tz);
      const groups: AgeGroup[] = await (await listAgeGroups()).json();
      const senior = groups.find((g) => g.description === "Above 55 to 60");
      const young = groups.find((g) => g.description === "35 and below");

      expect(senior?.contributionRate).toEqual(
        year === 2026
          ? { employee: 0.18, employer: 0.16 }
          : { employee: 0.19, employer: 0.165 },
      );
      // An unchanged band returns the same rates on both sides.
      expect(young?.contributionRate).toEqual({
        employee: 0.2,
        employer: 0.17,
      });
      expect(young?.distributionRate).toEqual({
        OA: 0.6217,
        SA: 0.1621,
        MA: 0.2162,
      });
    });

    it("agrees between /api/cpf/age-group/find and /api/cpf/age-groups", async () => {
      at(now, tz);
      const groups: AgeGroup[] = await (await listAgeGroups()).json();

      for (const age of [0, 30, 55, 58, 62, 67, 75]) {
        const found: AgeGroup = await (
          await findAgeGroup(findRequest(age))
        ).json();
        expect(groups).toContainEqual(found);
      }
    });

    it(`calculates S$${age58Total} at age 58 when no date is given`, async () => {
      at(now, tz);
      const single = await (
        await calculate(jsonRequest({ income: 5000, age: 58 }))
      ).json();
      const [batch] = await (
        await calculateBatch(
          jsonRequest({ scenarios: [{ income: 5000, age: 58 }] }),
        )
      ).json();

      expect(single.contribution.totalContribution).toBe(age58Total);
      expect(batch.contribution.totalContribution).toBe(age58Total);
    });

    it("keeps an unchanged band the same at age 30", async () => {
      at(now, tz);
      const result = await (
        await calculate(jsonRequest({ income: 5000, age: 30 }))
      ).json();

      expect(result.contribution).toEqual({
        employee: 1000,
        employer: 850,
        totalContribution: 1850,
      });
    });
  });
});

describe("rate-list cache headers", () => {
  it("expire at Singapore midnight before the 2027 table", async () => {
    at(LAST_SECOND_2026, "UTC");
    const list = await listAgeGroups();
    const found = await findAgeGroup(findRequest(58));

    expect(list.headers.get("Cache-Control")).toBe(
      "public, max-age=1, s-maxage=1",
    );
    expect(found.headers.get("Cache-Control")).toBe(
      "public, max-age=1, s-maxage=1",
    );
  });

  it("use the long, non-immutable policy once no change is known", async () => {
    at(FIRST_SECOND_2027, "UTC");
    const cacheControl = (await listAgeGroups()).headers.get("Cache-Control");

    expect(cacheControl).toContain("s-maxage=31536000");
    expect(cacheControl).not.toContain("immutable");
  });
});
