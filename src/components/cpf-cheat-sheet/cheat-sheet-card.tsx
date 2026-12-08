import { Card, Separator, Table } from "@heroui/react";
import type { ReactNode } from "react";
import { Logo } from "@/components/shared/logo";
import { CPF_ADDITIONAL_WAGE_CEILING, CPF_INCOME_CEILING } from "@/constants";
import { CPF_INTEREST_FLOOR_RATES } from "@/constants/cpf-interest-rates";
import {
  CPF_ADDITIONAL_SENIOR_INTEREST_CAP,
  CPF_EXTRA_INTEREST_CAP,
  CPF_EXTRA_INTEREST_RATE,
} from "@/constants/cpf-interest-tiers";
import { formatCurrency, formatPercentage } from "@/lib/format";
import { getCpfCheatSheetData } from "@/lib/get-cpf-cheat-sheet-data";

const BHS_YEARS_SHOWN = 5;
const extraRate = CPF_EXTRA_INTEREST_RATE;

function stripPercent(value: string) {
  return value.replace("%", "");
}

function SheetRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-[12.5px]">
      <span className="text-muted">{label}</span>
      <span className="text-foreground shrink-0 font-medium">{value}</span>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-accent font-mono text-[10px] tracking-[0.12em] uppercase">
        {title}
      </h3>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  );
}

/**
 * The printable reference sheet: three hairline-separated columns of 2026
 * figures plus the bands that change on 1 January 2027, all sourced from the
 * shared cheat sheet data.
 */
export function CheatSheetCard() {
  const data = getCpfCheatSheetData();

  function rowsOf(title: string) {
    return data.sections.find((section) => section.title === title)?.rows ?? [];
  }

  function youngestBand(rows: string[][]) {
    return rows.find((row) => row[0] === "35 and below");
  }

  const contributionRows = rowsOf(
    "CPF Contribution Rates by Age from 1 January 2026",
  );
  const allocationRows = rowsOf(
    "OA / SA / MA Distribution from 1 January 2026",
  );
  // Bands whose rates differ on 1 January 2027, shown with that date.
  const contributionRows2027 = rowsOf(
    "CPF Contribution Rates by Age from 1 January 2027",
  ).filter((row, index) => row.join() !== contributionRows[index]?.join());
  const allocationRows2027 = rowsOf(
    "OA / SA / MA Distribution from 1 January 2027",
  ).filter((row, index) => row.join() !== allocationRows[index]?.join());
  const retirementSumRows = rowsOf("Retirement Sums");
  const bhsRows = rowsOf("Basic Healthcare Sum").slice(-BHS_YEARS_SHOWN);
  const prYear1 = youngestBand(rowsOf("PR Graduated Rates: Year 1"));
  const prYear2 = youngestBand(rowsOf("PR Graduated Rates: Year 2"));
  const fullRates = youngestBand(contributionRows);

  const monthlyCeiling = Object.values(CPF_INCOME_CEILING).at(-1) ?? 0;

  return (
    <Card className="cheat-sheet">
      <Card.Header className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Logo className="size-[22px]" />
          <Card.Title className="text-foreground text-[13px] font-semibold">
            CPF reference sheet · 2026
          </Card.Title>
        </div>
        <Card.Description className="text-muted font-mono text-[11px]">
          Effective 1 January 2026
        </Card.Description>
      </Card.Header>

      <Separator />

      <Card.Content>
        <div className="flex flex-col gap-8 md:flex-row md:items-stretch">
          <div className="flex flex-1 flex-col gap-6">
            <Block title="Ceilings">
              <SheetRow
                label="Monthly ordinary wage"
                value={formatCurrency(monthlyCeiling, 0)}
              />
              <SheetRow
                label="Annual salary ceiling"
                value={formatCurrency(CPF_ADDITIONAL_WAGE_CEILING, 0)}
              />
              <SheetRow
                label="Additional wage ceiling"
                value={`${formatCurrency(CPF_ADDITIONAL_WAGE_CEILING, 0)} - OW`}
              />
            </Block>
            <Block title="Interest">
              <SheetRow
                label="OA floor"
                value={formatPercentage(CPF_INTEREST_FLOOR_RATES.OA / 100)}
              />
              <SheetRow
                label="SA · MA · RA floor"
                value={formatPercentage(CPF_INTEREST_FLOOR_RATES.SMRA / 100)}
              />
              <SheetRow
                label={`Extra, first ${formatCurrency(CPF_EXTRA_INTEREST_CAP, 0)}`}
                value={`+${formatPercentage(extraRate)}`}
              />
              <SheetRow
                label={`Extra at 55+, first ${formatCurrency(CPF_ADDITIONAL_SENIOR_INTEREST_CAP, 0)}`}
                value={`+${formatPercentage(extraRate * 2)}`}
              />
            </Block>
            <Block title="Key ages">
              {data.keyAges.map((age) => (
                <SheetRow key={age.label} label={age.label} value={age.value} />
              ))}
            </Block>
          </div>

          <Separator orientation="vertical" className="hidden md:block" />

          <div className="flex flex-1 flex-col gap-6">
            <Block title="Contribution rates · you + employer">
              {contributionRows.map(([band, employee, employer]) => (
                <SheetRow
                  key={band}
                  label={band}
                  value={`${employee} + ${employer}`}
                />
              ))}
            </Block>
            <Block title="Allocation · OA / SA / MA">
              {allocationRows.map(([band, oa, sa, ma]) => (
                <SheetRow
                  key={band}
                  label={band}
                  value={
                    <span className="font-mono text-[11.5px]">
                      {stripPercent(oa)} / {stripPercent(sa)} /{" "}
                      {stripPercent(ma)}
                    </span>
                  }
                />
              ))}
            </Block>
            <Block title="From 1 Jan 2027 · you + employer">
              {contributionRows2027.map(([band, employee, employer]) => (
                <SheetRow
                  key={`contribution-${band}`}
                  label={band}
                  value={`${employee} + ${employer}`}
                />
              ))}
            </Block>
            <Block title="From 1 Jan 2027 · OA / RA / MA">
              {allocationRows2027.map(([band, oa, sa, ma]) => (
                <SheetRow
                  key={`allocation-${band}`}
                  label={band}
                  value={
                    <span className="font-mono text-[11.5px]">
                      {stripPercent(oa)} / {stripPercent(sa)} /{" "}
                      {stripPercent(ma)}
                    </span>
                  }
                />
              ))}
            </Block>
          </div>

          <Separator orientation="vertical" className="hidden md:block" />

          <div className="flex flex-1 flex-col gap-6">
            <section className="flex flex-col gap-2">
              <h3 className="text-accent font-mono text-[10px] tracking-[0.12em] uppercase">
                Retirement sums
              </h3>
              <Table variant="secondary">
                <Table.ScrollContainer>
                  <Table.Content aria-label="CPF retirement sums by cohort">
                    <Table.Header>
                      <Table.Column isRowHeader>Turn 55</Table.Column>
                      <Table.Column className="text-right">BRS</Table.Column>
                      <Table.Column className="text-right">FRS</Table.Column>
                      <Table.Column className="text-right">ERS</Table.Column>
                    </Table.Header>
                    <Table.Body>
                      {retirementSumRows.map(([year, brs, frs, ers]) => (
                        <Table.Row key={year} id={year}>
                          <Table.Cell>{year}</Table.Cell>
                          <Table.Cell className="text-right">{brs}</Table.Cell>
                          <Table.Cell className="text-right">{frs}</Table.Cell>
                          <Table.Cell className="text-right">{ers}</Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table.Content>
                </Table.ScrollContainer>
              </Table>
            </section>
            <Block title="Basic Healthcare Sum">
              {bhsRows.map(([year, amount]) => (
                <SheetRow key={year} label={year} value={amount} />
              ))}
            </Block>
            <Block title="PR rates · 35 and below">
              <SheetRow
                label="1st year of PR"
                value={`${prYear1?.[1]} + ${prYear1?.[2]}`}
              />
              <SheetRow
                label="2nd year of PR"
                value={`${prYear2?.[1]} + ${prYear2?.[2]}`}
              />
              <SheetRow
                label="3rd year onwards"
                value={`${fullRates?.[1]} + ${fullRates?.[2]}`}
              />
            </Block>
          </div>
        </div>
      </Card.Content>

      <Separator />

      <Card.Footer className="flex flex-wrap items-end justify-between gap-4 text-[11.5px]">
        <p className="text-muted max-w-[76ch] leading-relaxed">
          Figures as published by the CPF Board; employee share stated first.
          Retirement sums apply to the cohort turning 55 in that year and stay
          fixed for life. Independent tool, estimates only, not financial
          advice.
        </p>
        <span className="text-muted font-mono">simplycpf.com</span>
      </Card.Footer>
    </Card>
  );
}
