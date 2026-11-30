"use client";

import { Skeleton } from "@heroui/react";
import { useEffect, useMemo, useState } from "react";
import { LATEST_INCOME_CEILING_DATE } from "@/constants";
import { useCpfStore } from "@/hooks/use-cpf-store";
import {
  selectAge,
  selectAgeGroup,
  selectFormStep,
  selectMonthlyGrossIncome,
} from "@/stores/selectors";
import { CalculatorInputs } from "./calculator-inputs";
import { CalculatorResults } from "./calculator-results";
import { buildFigures, buildIllustrativeFigures } from "./figures";

function CalculatorContent() {
  const [isMounted, setIsMounted] = useState(false);

  const formStep = useCpfStore(selectFormStep);
  const income = useCpfStore(selectMonthlyGrossIncome);
  const age = useCpfStore(selectAge);
  const ageGroup = useCpfStore(selectAgeGroup);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const figures = useMemo(() => {
    if (!isMounted || formStep < 2) {
      return buildIllustrativeFigures(LATEST_INCOME_CEILING_DATE);
    }

    return buildFigures({
      income,
      age,
      ageGroup,
      ceilingDate: LATEST_INCOME_CEILING_DATE,
      isIllustrative: false,
    });
  }, [isMounted, formStep, income, age, ageGroup]);

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr] lg:items-start">
      {isMounted ? (
        <CalculatorInputs ceilingDate={LATEST_INCOME_CEILING_DATE} />
      ) : (
        <Skeleton className="h-[420px] w-full rounded-lg" />
      )}
      <CalculatorResults figures={figures} />
    </div>
  );
}

export default CalculatorContent;
