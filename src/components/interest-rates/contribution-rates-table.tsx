import { Card, Table } from "@heroui/react";
import { ageGroups, ageGroups2027 } from "@/data";
import { formatPercentage } from "@/lib/format";

const rows = ageGroups.map((group, index) => {
  const { employee, employer } = group.contributionRate;
  const total = employee + employer;
  const rates2027 = ageGroups2027[index].contributionRate;
  const total2027 = rates2027.employee + rates2027.employer;

  return {
    band: group.description,
    employee: formatPercentage(employee, { decimalPlaces: 1 }),
    employer: formatPercentage(employer, { decimalPlaces: 1 }),
    total: formatPercentage(total, { decimalPlaces: 1 }),
    total2027:
      total2027 !== total
        ? formatPercentage(total2027, { decimalPlaces: 1 })
        : "no change",
  };
});

/** Full contribution rates by age band, with the legislated 2027 step. */
export function ContributionRatesTable() {
  return (
    <Card>
      <Card.Header>
        <Card.Title className="text-base font-semibold tracking-tight">
          Contribution rates by age
        </Card.Title>
        <Card.Description className="text-muted text-[12.5px]">
          Citizens and PRs from the 3rd year · wages above $750
        </Card.Description>
      </Card.Header>
      <Card.Content>
        <Table variant="secondary">
          <Table.ScrollContainer>
            <Table.Content aria-label="CPF contribution rates by age band">
              <Table.Header>
                <Table.Column isRowHeader>Age band</Table.Column>
                <Table.Column className="text-right">You</Table.Column>
                <Table.Column className="text-right">Employer</Table.Column>
                <Table.Column className="text-right">Total 2026</Table.Column>
                <Table.Column className="text-right">Total 2027</Table.Column>
              </Table.Header>
              <Table.Body>
                {rows.map((row) => (
                  <Table.Row key={row.band} id={row.band}>
                    <Table.Cell>{row.band}</Table.Cell>
                    <Table.Cell className="text-right">
                      {row.employee}
                    </Table.Cell>
                    <Table.Cell className="text-right">
                      {row.employer}
                    </Table.Cell>
                    <Table.Cell className="text-right font-semibold">
                      {row.total}
                    </Table.Cell>
                    <Table.Cell className="text-accent text-right">
                      {row.total2027}
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </Card.Content>
      <Card.Footer>
        <p className="text-muted text-[12.5px] leading-relaxed">
          Rates for ages above 55 to 65 rose on 1 January 2026 and are
          legislated to rise again in 2027, moving senior rates towards the
          under-55 rate.
        </p>
      </Card.Footer>
    </Card>
  );
}
