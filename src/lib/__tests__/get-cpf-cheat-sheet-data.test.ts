import { getCpfCheatSheetData } from "../get-cpf-cheat-sheet-data";

describe("getCpfCheatSheetData", () => {
  it("returns the expected printable reference sections", () => {
    const data = getCpfCheatSheetData();

    expect(data.title).toBe("SimplyCPF CPF Cheat Sheet");
    expect(data.sections).toHaveLength(11);
    expect(data.sections.map((section) => section.title)).toEqual(
      expect.arrayContaining([
        "CPF Contribution Rates by Age from 1 January 2026",
        "CPF Contribution Rates by Age from 1 January 2027",
        "Income Ceiling Timeline",
        "Retirement Sums",
      ]),
    );
  });

  it("formats key rows in Singapore dollar and percentage terms", () => {
    const data = getCpfCheatSheetData();

    const interestSection = data.sections.find(
      (section) => section.title === "CPF Interest Reference",
    );
    const ceilingSection = data.sections.find(
      (section) => section.title === "Income Ceiling Timeline",
    );

    expect(interestSection?.rows).toContainEqual([
      "OA floor rate",
      "2.5% p.a.",
    ]);
    expect(ceilingSection?.rows).toContainEqual(["2026-01-01", "S$8,000"]);
  });

  it.each([
    ["1 January 2026", ["Above 55 to 60", "18.0%", "16.0%", "34.0%"]],
    ["1 January 2027", ["Above 55 to 60", "19.0%", "16.5%", "35.5%"]],
  ])("labels the contribution rates from %s", (label, row) => {
    const section = getCpfCheatSheetData().sections.find(
      ({ title }) => title === `CPF Contribution Rates by Age from ${label}`,
    );
    expect(section?.rows).toContainEqual(row);
  });
});
