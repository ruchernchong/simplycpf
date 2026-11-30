"use client";

import { Alert, Button, Label } from "@heroui/react";
import { RadioButtonGroup } from "@heroui-pro/react";
import { startTransition, useActionState, useState } from "react";
import ReadinessScoreResult from "@/components/retirement-readiness/readiness-score-result";
import { READINESS_QUESTIONS } from "@/data/retirement-readiness-questions";
import {
  calculateRetirementReadiness,
  type ReadinessAnswers,
  type ReadinessResult,
} from "@/lib/calculate-retirement-readiness";

interface ReadinessFormState {
  result: ReadinessResult | null;
  error: string | null;
}

const initialState: ReadinessFormState = { result: null, error: null };

export default function ReadinessScoreForm() {
  const [answers, setAnswers] = useState<Partial<ReadinessAnswers>>({});

  const hasMissingAnswer = READINESS_QUESTIONS.some(
    (question) => !answers[question.key],
  );

  function calculateAction(
    previousState: ReadinessFormState,
  ): ReadinessFormState {
    if (hasMissingAnswer) {
      return {
        result: previousState.result,
        error: "Please answer all 5 questions before calculating your score.",
      };
    }

    return {
      result: calculateRetirementReadiness(answers as ReadinessAnswers),
      error: null,
    };
  }

  const [{ result, error }, calculate] = useActionState(
    calculateAction,
    initialState,
  );
  const formError = hasMissingAnswer ? error : null;

  return (
    <div className="flex flex-col gap-6">
      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          // A form `action` makes React reset the form afterwards, which
          // clears the React Aria radio groups, so dispatch from submit instead.
          event.preventDefault();
          startTransition(calculate);
        }}
      >
        {READINESS_QUESTIONS.map((question) => (
          <RadioButtonGroup
            key={question.key}
            className="gap-4 md:grid-cols-2"
            layout="grid"
            name={question.key}
            value={answers[question.key]}
            onChange={(value) => {
              setAnswers((current) => ({
                ...current,
                [question.key]: value as ReadinessAnswers[typeof question.key],
              }));
            }}
          >
            <Label className="col-span-full font-semibold text-foreground">
              {question.label}
            </Label>
            {question.options.map((choice) => (
              <RadioButtonGroup.Item key={choice.value} value={choice.value}>
                <RadioButtonGroup.Indicator />
                <RadioButtonGroup.ItemContent className="flex flex-col gap-2">
                  <span className="font-medium text-foreground">
                    {choice.label}
                  </span>
                  <span className="text-muted text-sm">
                    {choice.description}
                  </span>
                </RadioButtonGroup.ItemContent>
              </RadioButtonGroup.Item>
            ))}
          </RadioButtonGroup>
        ))}

        {formError ? (
          <Alert status="danger">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Description>{formError}</Alert.Description>
            </Alert.Content>
          </Alert>
        ) : null}
        <Button type="submit" size="lg">
          Calculate my readiness score
        </Button>
      </form>

      {result ? <ReadinessScoreResult result={result} /> : null}
    </div>
  );
}
