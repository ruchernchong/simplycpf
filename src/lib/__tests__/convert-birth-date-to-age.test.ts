import { vi } from "vitest";
import { convertBirthDateToAge } from "../convert-birth-date-to-age";

describe("convertBirthDateToAge", () => {
  beforeEach(() => {
    // Mock the Date constructor to return a fixed date
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-01-01T04:00:00Z")); // 1 January 2025 in Singapore
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should calculate age correctly from birth date", () => {
    expect(convertBirthDateToAge("01/1990")).toBe(35);
    expect(convertBirthDateToAge("01/2000")).toBe(25);
    expect(convertBirthDateToAge("12/1980")).toBe(44);
  });

  it("should calculate age as 0 for current year", () => {
    expect(convertBirthDateToAge("01/2025")).toBe(0);
  });

  it("should calculate age correctly for birth month before current month", () => {
    // Since we mocked Date to January 1, 2025
    expect(convertBirthDateToAge("01/2024")).toBe(1); // January 2024 = 1 year ago
  });

  it("should calculate age correctly for birth month after current month", () => {
    // Edge case - birth month hasn't occurred yet this year
    expect(convertBirthDateToAge("12/2024")).toBe(0); // December 2024 = 0 years ago
  });

  it("uses the Singapore date across UTC midnight", () => {
    vi.setSystemTime(new Date("2026-12-31T16:00:00Z")); // 1 Jan 2027 SGT
    expect(convertBirthDateToAge("01/1970")).toBe(57);
    vi.setSystemTime(new Date("2026-12-31T15:59:59Z")); // 31 Dec 2026 SGT
    expect(convertBirthDateToAge("01/1970")).toBe(56);
  });

  it.each(["", "13/2000", "00/2000", "ab/cdef"])(
    "should return NaN for invalid birth date %j",
    (birthDate) => {
      expect(convertBirthDateToAge(birthDate)).toBeNaN();
    },
  );
});
