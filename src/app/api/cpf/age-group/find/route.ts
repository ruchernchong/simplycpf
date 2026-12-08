import { NextResponse } from "next/server";
import { getAgeGroupsForDate, getNextRateChange } from "@/data";
import { rateTableCacheHeaders } from "@/lib/cache-headers";
import { getSingaporeDate } from "@/lib/date-utils";
import { findAgeGroup } from "@/lib/find-age-group";
import { loadSearchParams } from "./search-params";

export const GET = async (request: Request): Promise<NextResponse> => {
  const { age } = await loadSearchParams(request);

  if (!age && age !== 0) {
    return NextResponse.json({ error: "age is required" }, { status: 400 });
  }

  if (age < 0) {
    return NextResponse.json(
      { error: "age must be a non-negative number" },
      { status: 400 },
    );
  }

  // Same table as /api/cpf/age-groups for the same instant.
  const now = new Date();
  const today = getSingaporeDate(now);
  const ageGroup = findAgeGroup(age, getAgeGroupsForDate(today));

  return NextResponse.json(ageGroup, {
    status: 200,
    headers: rateTableCacheHeaders(now, getNextRateChange(today)),
  });
};
