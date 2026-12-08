import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ageGroups, ageGroups2027, getAgeGroupsForDate } from "@/data";
import {
  permanentResidentYear1Rates,
  permanentResidentYear2Rates,
} from "@/data/permanent-resident-rates";
import { calculateCpfContribution } from "@/lib/calculate-cpf-contribution";
import { calculateCpfProjection } from "@/lib/calculate-cpf-projection";
import { getSingaporeDate } from "@/lib/date-utils";
import { findAgeGroup } from "@/lib/find-age-group";
import type { CitizenshipStatus } from "@/types";

// Real rate tables, no mocks. Sources:
// https://www.cpf.gov.sg/content/dam/web/employer/employer-obligations/documents/jan2027cpfcontributionrates.pdf
// https://www.cpf.gov.sg/content/dam/web/employer/employer-obligations/documents/jan2027cpfallocationrates.pdf

function contributionOn(
  date: string,
  age: number,
  income = 5000,
  citizenship: CitizenshipStatus = "citizen",
) {
  const ageGroup = findAgeGroup(age, getAgeGroupsForDate(date, citizenship));
  return calculateCpfContribution(income, date, { ageGroup });
}

describe("getAgeGroupsForDate", () => {
  it.each([
    ["2025-06-01", ageGroups],
    ["2026-12-31", ageGroups],
    ["2027-01-01", ageGroups2027],
    [2035, ageGroups2027],
  ])("selects the table in force on %s", (date, expected) => {
    expect(getAgeGroupsForDate(date)).toBe(expected);
  });

  it("keeps the graduated PR contribution rates in 2027", () => {
    const rates2026 = getAgeGroupsForDate(2026, "spr-year1");
    const rates2027 = getAgeGroupsForDate(2027, "spr-year1");
    expect(rates2027.map((group) => group.contributionRate)).toEqual(
      rates2026.map((group) => group.contributionRate),
    );
    expect(rates2026).toBe(permanentResidentYear1Rates);
    expect(
      getAgeGroupsForDate(2027, "spr-year2").map((g) => g.contributionRate),
    ).toEqual(permanentResidentYear2Rates.map((g) => g.contributionRate));
  });
});

describe("1 January 2027 contribution rates at S$5,000", () => {
  it.each([
    // date, age, employee, employer, total
    ["2026-12-31", 58, 900, 800, 1700],
    ["2027-01-01", 58, 950, 825, 1775],
    ["2026-12-31", 62, 625, 625, 1250],
    ["2027-01-01", 62, 650, 650, 1300],
    ["2026-12-31", 30, 1000, 850, 1850],
    ["2027-01-01", 30, 1000, 850, 1850],
  ])(
    "on %s at age %i: S$%d employee + S$%d employer = S$%d",
    (date, age, employee, employer, total) => {
      expect(contributionOn(date, age).contribution).toEqual({
        employee,
        employer,
        totalContribution: total,
      });
    },
  );

  it("leaves a 1st-year graduated PR aged 58 unchanged", () => {
    const before = contributionOn("2026-12-31", 58, 5000, "spr-year1");
    const after = contributionOn("2027-01-01", 58, 5000, "spr-year1");
    expect(after.contribution).toEqual(before.contribution);
    expect(after.contribution.totalContribution).toBe(450);
  });

  it("leaves a 2nd-year graduated PR aged 30 unchanged, allocation included", () => {
    expect(contributionOn("2027-01-01", 30, 5000, "spr-year2")).toEqual(
      contributionOn("2026-12-31", 30, 5000, "spr-year2"),
    );
  });
});

describe("1 January 2027 allocation rates", () => {
  it("matches the official example of S$100 at age 57", () => {
    const { OA, SA, MA } = findAgeGroup(57, ageGroups2027).distributionRate;
    // MediSave first, then RA, remainder to OA.
    expect(100 * MA).toBeCloseTo(29.57, 2);
    expect(100 * SA).toBeCloseTo(36.61, 2);
    expect(100 - 29.57 - 36.61).toBeCloseTo(100 * OA, 2);
  });

  it.each([
    // age, OA, RA, MA from the allocation table
    [57, 0.3382, 0.3661, 0.2957],
    [62, 0.1347, 0.4615, 0.4038],
    [67, 0.0607, 0.303, 0.6363],
    [72, 0.08, 0.08, 0.84],
    [52, 0.4055, 0.3108, 0.2837],
  ])("uses the official ratios at age %i", (age, OA, SA, MA) => {
    expect(findAgeGroup(age, ageGroups2027).distributionRate).toEqual({
      OA,
      SA,
      MA,
    });
  });

  it.each([
    [58, 75],
    [62, 50],
  ])(
    "sends the whole increase to the RA at age %i (S$%d at S$5,000)",
    (age, increase) => {
      const before = contributionOn("2026-12-31", age).distribution;
      const after = contributionOn("2027-01-01", age).distribution;
      expect((after.SA ?? 0) - (before.SA ?? 0)).toBeCloseTo(increase, 0);
      expect(Math.abs((after.OA ?? 0) - (before.OA ?? 0))).toBeLessThan(0.25);
      expect(Math.abs((after.MA ?? 0) - (before.MA ?? 0))).toBeLessThan(0.25);
    },
  );

  it("allocates S$1,775 at age 58 to OA, RA and MA", () => {
    const { distribution } = contributionOn("2027-01-01", 58);
    expect(distribution.MA).toBe(524.87);
    expect(distribution.SA).toBe(649.83);
    expect(distribution.OA).toBeCloseTo(600.3, 1);
  });
});

describe("calculateCpfProjection across 1 January 2027", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date("2026-06-15T04:00:00Z") });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    // start age, age band (same in both years), 2026 total, 2027 total
    [57, "Above 55 to 60", 1700, 1775],
    [61, "Above 60 to 65", 1250, 1300],
    [30, "35 and below", 1850, 1850],
  ])(
    "switches tables by calendar year from age %i within %s",
    (startAge, band, total2026, total2027) => {
      const result = calculateCpfProjection({
        monthlyIncome: 5000,
        birthDate: "",
        startAge,
        endAge: startAge + 1,
        citizenship: "citizen",
      });
      const [first, second] = result.yearlyBalances;

      expect(first.year).toBe(2026);
      expect(second.year).toBe(2027);
      expect(first.ageGroup).toBe(band);
      expect(second.ageGroup).toBe(band);
      expect(first.contributions.total).toBe(total2026 * 12);
      expect(second.contributions.total).toBe(total2027 * 12);
    },
  );

  it("credits the 2027 RA share to the RA in the right year", () => {
    const [, year2027] = calculateCpfProjection({
      monthlyIncome: 5000,
      birthDate: "",
      startAge: 57,
      endAge: 58,
      citizenship: "citizen",
    }).yearlyBalances;

    expect(year2027.contributions).toEqual({
      employee: 11_400,
      employer: 9_900,
      total: 21_300,
    });
    expect(year2027.distribution.ra).toBe(7797.93); // 1,775 × 0.3661 × 12
    expect(year2027.distribution.ma).toBe(6298.41); // 1,775 × 0.2957 × 12
    expect(year2027.distribution.oa).toBeCloseTo(7203.66, 1);
  });

  it("keeps a 1st-year graduated PR on the same contributions in 2026 and 2027", () => {
    const [year2026, year2027] = calculateCpfProjection({
      monthlyIncome: 5000,
      birthDate: "",
      startAge: 57,
      endAge: 58,
      citizenship: "spr-year1",
    }).yearlyBalances;

    expect(year2026.contributions).toEqual(year2027.contributions);
    expect(year2027.contributions.total).toBe(5400);
  });

  it("sends the RA share to the RA up to the FRS, then to the OA", () => {
    const monthlyIncome = 3000;
    const { OA, SA } = findAgeGroup(57, ageGroups2027).distributionRate;
    const monthlyTotal = monthlyIncome * 0.355;
    const oaShare = Math.round(monthlyTotal * OA * 12 * 100) / 100;
    const raShare = Math.round(monthlyTotal * SA * 12 * 100) / 100;

    const after55 = calculateCpfProjection({
      monthlyIncome,
      birthDate: "",
      startAge: 25,
      endAge: 59,
      citizenship: "citizen",
    }).yearlyBalances.filter((year) => year.age > 55 && year.age < 60);

    const credited = after55.filter((year) => year.distribution.ra > 0);
    const spilled = after55.filter((year) => year.distribution.ra === 0);
    expect(credited.length).toBeGreaterThan(0);
    expect(spilled.length).toBeGreaterThan(0);

    for (const year of credited) {
      expect(year.distribution.ra).toBeCloseTo(raShare, 2);
      expect(year.distribution.oa).toBeCloseTo(oaShare, 2);
    }
    for (const year of spilled) {
      expect(year.distribution.oa).toBeCloseTo(oaShare + raShare, 2);
    }
  });
});

describe("getSingaporeDate", () => {
  it("uses the Singapore calendar date, not UTC", () => {
    expect(getSingaporeDate(new Date("2026-12-31T16:30:00Z"))).toBe(
      "2027-01-01",
    );
    expect(getSingaporeDate(new Date("2026-12-31T15:59:00Z"))).toBe(
      "2026-12-31",
    );
  });
});
