import {
  applyEach,
  applyWhen,
  FieldTree,
  max,
  maxLength,
  ReadonlyFieldTree,
  required,
  requiredError,
  schema,
  validate,
} from '@angular/forms/signals';
import { codeKey } from '../api/problem-messages';
import { EligibilityCondition } from '../funding-calls/funding-calls-api';
import { onceTouched } from '../shared/server-errors';
import { AssessmentRequest, Recommendation } from './applications-api';

export interface AssessmentModel {
  conditionChecks: { conditionId: string; met: boolean | null }[];
  recommendation: Recommendation | null;
  proposedAmount: number | null;
  comment: string;
}

const recommendationKeys: Readonly<Record<Recommendation, string>> = {
  APPROVE: 'applications.recommendation.approve',
  REJECT: 'applications.recommendation.reject',
};

export const recommendations: readonly Recommendation[] = ['APPROVE', 'REJECT'];

export function recommendationKey(recommendation: Recommendation): string {
  return recommendationKeys[recommendation];
}

export function emptyAssessment(conditions: readonly EligibilityCondition[]): AssessmentModel {
  return {
    conditionChecks: conditions.map(({ id }) => ({ conditionId: id, met: null })),
    recommendation: null,
    proposedAmount: null,
    comment: '',
  };
}

export function missesCondition(model: AssessmentModel): boolean {
  return model.conditionChecks.some(({ met }) => met === false);
}

// Only an eligible application can get a favourable recommendation, whatever was chosen before.
export function recommendationOf(model: AssessmentModel): Recommendation | null {
  return missesCondition(model) ? 'REJECT' : model.recommendation;
}

// The schema's required rules make sure the nulls are gone before this runs.
export function assessmentRequestOf(model: AssessmentModel): AssessmentRequest | undefined {
  const { proposedAmount, comment } = model;
  const recommendation = recommendationOf(model);
  const conditionChecks = model.conditionChecks.flatMap(({ conditionId, met }) =>
    met === null ? [] : [{ conditionId, met }],
  );
  if (conditionChecks.length < model.conditionChecks.length || recommendation === null) {
    return undefined;
  }
  if (recommendation === 'REJECT') {
    return { conditionChecks, recommendation, comment };
  }
  return proposedAmount === null
    ? undefined
    : { conditionChecks, recommendation, proposedAmount, comment };
}

// The contract asks for a proposed amount only when the assessor recommends approval.
export function assessmentSchema(requestedAmount: () => number) {
  return schema<AssessmentModel>((path) => {
    applyEach(path.conditionChecks, (check) => {
      // required() takes false for an empty answer, and "not met" is an answer here.
      validate(check.met, (context) =>
        onceTouched(context) && context.value() === null
          ? requiredError({ message: 'applications.assessment.validation.conditionCheckRequired' })
          : undefined,
      );
    });
    applyWhen(
      path,
      ({ value }) => !missesCondition(value()),
      (eligible) => {
        required(eligible.recommendation, {
          when: onceTouched,
          message: 'applications.assessment.validation.recommendationRequired',
        });
      },
    );
    applyWhen(
      path,
      ({ value }) => recommendationOf(value()) === 'APPROVE',
      (approval) => {
        required(approval.proposedAmount, {
          when: onceTouched,
          message: 'applications.assessment.validation.proposedAmountRequired',
        });
        max(approval.proposedAmount, requestedAmount, {
          message: codeKey('proposedAmountExceedsRequested'),
        });
      },
    );
    required(path.comment, { when: onceTouched, message: codeKey('assessmentCommentRequired') });
    maxLength(path.comment, 4000, { message: codeKey('assessmentCommentTooLong') });
  });
}

export function assessmentFields(
  fields: FieldTree<AssessmentModel>,
): Readonly<Record<string, ReadonlyFieldTree<unknown>>> {
  return {
    recommendation: fields.recommendation,
    proposedAmount: fields.proposedAmount,
    comment: fields.comment,
  };
}

export const assessmentFieldOfCode: Readonly<Record<string, string>> = {
  assessmentCommentRequired: 'comment',
  assessmentCommentTooLong: 'comment',
  approvalRecommendationRequiresEligibility: 'recommendation',
  proposedAmountNotPositive: 'proposedAmount',
  proposedAmountExceedsRequested: 'proposedAmount',
};
