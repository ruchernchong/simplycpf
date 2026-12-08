import { differenceInYears, parse } from "date-fns";
import { getSingaporeDate } from "@/lib/date-utils";

/**
 * Age in whole years on `today` (YYYY-MM-DD), which defaults to today's
 * Singapore date so the age agrees with the projection's starting year.
 */
export const convertBirthDateToAge = (
  birthDate: string,
  today: string = getSingaporeDate(),
): number => {
  const reference = new Date();
  const parsedDate = parse(birthDate, "MM/yyyy", reference);
  const currentDate = parse(today, "yyyy-MM-dd", reference);

  return differenceInYears(currentDate, parsedDate);
};
