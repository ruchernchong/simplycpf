import { connection, NextResponse } from "next/server";
import { getAgeGroupsForDate, getNextRateChange } from "@/data";
import { rateTableCacheHeaders } from "@/lib/cache-headers";
import { getSingaporeDate } from "@/lib/date-utils";

export const GET = async (): Promise<NextResponse> => {
  // Render per request: the table in force changes at Singapore midnight.
  await connection();
  const now = new Date();
  const today = getSingaporeDate(now);

  return NextResponse.json(getAgeGroupsForDate(today), {
    status: 200,
    headers: rateTableCacheHeaders(now, getNextRateChange(today)),
  });
};
