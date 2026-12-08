import {
  DEFAULT_EMPLOYEE_CONTRIBUTION_RATE,
  DEFAULT_EMPLOYER_CONTRIBUTION_RATE,
} from "@/config";
import type { AgeGroup, CitizenshipStatus, ContributionRate } from "@/types";
import {
  permanentResidentYear1Rates,
  permanentResidentYear1Rates2027,
  permanentResidentYear2Rates,
  permanentResidentYear2Rates2027,
} from "./permanent-resident-rates";
import {
  seniorDistributionRates,
  seniorDistributionRates2027,
} from "./senior-distribution-rates";

/**
 * Contribution and allocation rates for Singapore Citizens and PRs from the
 * 3rd year onwards, on monthly wages above $750. Effective 1 January 2026.
 *
 * Contribution rates: CPF Contribution Rate Table from 1 January 2026 (Table 1)
 * https://www.cpf.gov.sg/content/dam/web/employer/employer-obligations/documents/CPFcontributionratesfrom1Jan2026.pdf
 *
 * Allocation rates: CPF Allocation Rates from 1 January 2026
 * https://www.cpf.gov.sg/content/dam/web/employer/employer-obligations/documents/CPFAllocationRatesfromJanuary2026.pdf
 *
 * For ages 55 and above the `SA` key carries the Retirement Account share;
 * the Special Account no longer receives contributions after its closure.
 * Per CPF, those contributions go to the RA up to the Full Retirement Sum, and
 * are channelled to the Ordinary Account once the FRS has been set aside.
 */
export const ageGroups: AgeGroup[] = [
  {
    description: "35 and below",
    minAge: 0,
    maxAge: 35,
    contributionRate: {
      employee: DEFAULT_EMPLOYEE_CONTRIBUTION_RATE,
      employer: DEFAULT_EMPLOYER_CONTRIBUTION_RATE,
    },
    distributionRate: { OA: 0.6217, SA: 0.1621, MA: 0.2162 },
  },
  {
    description: "Above 35 to 45",
    minAge: 35,
    maxAge: 45,
    contributionRate: {
      employee: DEFAULT_EMPLOYEE_CONTRIBUTION_RATE,
      employer: DEFAULT_EMPLOYER_CONTRIBUTION_RATE,
    },
    distributionRate: { OA: 0.5677, SA: 0.1891, MA: 0.2432 },
  },
  {
    description: "Above 45 to 50",
    minAge: 45,
    maxAge: 50,
    contributionRate: {
      employee: DEFAULT_EMPLOYEE_CONTRIBUTION_RATE,
      employer: DEFAULT_EMPLOYER_CONTRIBUTION_RATE,
    },
    distributionRate: { OA: 0.5136, SA: 0.2162, MA: 0.2702 },
  },
  {
    description: "Above 50 to 55",
    minAge: 50,
    maxAge: 55,
    contributionRate: {
      employee: DEFAULT_EMPLOYEE_CONTRIBUTION_RATE,
      employer: DEFAULT_EMPLOYER_CONTRIBUTION_RATE,
    },
    distributionRate: seniorDistributionRates["Above 50 to 55"],
  },
  {
    description: "Above 55 to 60",
    minAge: 55,
    maxAge: 60,
    contributionRate: { employee: 0.18, employer: 0.16 },
    distributionRate: seniorDistributionRates["Above 55 to 60"],
  },
  {
    description: "Above 60 to 65",
    minAge: 60,
    maxAge: 65,
    contributionRate: { employee: 0.125, employer: 0.125 },
    distributionRate: seniorDistributionRates["Above 60 to 65"],
  },
  {
    description: "Above 65 to 70",
    minAge: 65,
    maxAge: 70,
    contributionRate: { employee: 0.075, employer: 0.09 },
    distributionRate: seniorDistributionRates["Above 65 to 70"],
  },
  {
    description: "Above 70",
    minAge: 70,
    contributionRate: { employee: 0.05, employer: 0.075 },
    distributionRate: seniorDistributionRates["Above 70"],
  },
];

const contributionRates2027: Record<string, ContributionRate> = {
  "Above 55 to 60": { employee: 0.19, employer: 0.165 },
  "Above 60 to 65": { employee: 0.13, employer: 0.13 },
};

/**
 * Citizen and 3rd-year-onwards PR rates from 1 January 2027 (Table 1). Only the
 * bands above 55 to 65 change; their increase goes to the RA up to the FRS,
 * then to the OA.
 *
 * Contribution rates: CPF Contribution Rate Table from 1 January 2027
 * https://www.cpf.gov.sg/content/dam/web/employer/employer-obligations/documents/jan2027cpfcontributionrates.pdf
 *
 * Allocation rates: CPF Allocation Rates from 1 January 2027
 * https://www.cpf.gov.sg/content/dam/web/employer/employer-obligations/documents/jan2027cpfallocationrates.pdf
 */
export const ageGroups2027: AgeGroup[] = ageGroups.map((group) => ({
  ...group,
  contributionRate:
    contributionRates2027[group.description] ?? group.contributionRate,
  distributionRate:
    seniorDistributionRates2027[group.description] ?? group.distributionRate,
}));

interface CpfRateTable {
  /** First day the table applies, as YYYY-MM-DD. */
  effectiveDate: string;
  /** Human-readable effective date, for labelling published tables. */
  label: string;
  ageGroups: Record<CitizenshipStatus, AgeGroup[]>;
}

/**
 * Contribution and allocation tables in effective-date order. A date before
 * the first entry uses the first table; a date after the last entry keeps
 * using the last one until a newer table is added.
 */
export const CPF_RATE_TABLES: CpfRateTable[] = [
  {
    effectiveDate: "2026-01-01",
    label: "1 January 2026",
    ageGroups: {
      citizen: ageGroups,
      "spr-year1": permanentResidentYear1Rates,
      "spr-year2": permanentResidentYear2Rates,
      "spr-year3-plus": ageGroups,
    },
  },
  {
    effectiveDate: "2027-01-01",
    label: "1 January 2027",
    ageGroups: {
      citizen: ageGroups2027,
      "spr-year1": permanentResidentYear1Rates2027,
      "spr-year2": permanentResidentYear2Rates2027,
      "spr-year3-plus": ageGroups2027,
    },
  },
];

/**
 * The age groups in force on a date (YYYY-MM-DD) or in a calendar year.
 */
export function getAgeGroupsForDate(
  date: string | number,
  citizenship: CitizenshipStatus = "citizen",
): AgeGroup[] {
  const isoDate = typeof date === "number" ? `${date}-01-01` : date;
  const table =
    CPF_RATE_TABLES.findLast((entry) => entry.effectiveDate <= isoDate) ??
    CPF_RATE_TABLES[0];

  return table.ageGroups[citizenship];
}

/**
 * The instant the next rate table takes effect after `date` (YYYY-MM-DD,
 * Singapore), at Singapore midnight, or undefined when no newer table is known.
 */
export function getNextRateChange(date: string): Date | undefined {
  const next = CPF_RATE_TABLES.find((entry) => entry.effectiveDate > date);
  return next ? new Date(`${next.effectiveDate}T00:00:00+08:00`) : undefined;
}
