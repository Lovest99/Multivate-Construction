import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  EstimatorAnswers,
  EstimatorResult,
  EstimatorStep,
  ProjectTypeSlug,
} from "../../types/estimator";

export const ESTIMATOR_STEPS: readonly EstimatorStep[] = [
  "type",
  "size",
  "finish",
  "timeline",
  "gate",
  "result",
] as const;

export function getStepIndex(step: EstimatorStep): number {
  return ESTIMATOR_STEPS.indexOf(step);
}

export interface EstimatorState {
  step: EstimatorStep;
  answers: Partial<EstimatorAnswers>;
  result?: EstimatorResult;
  startedAt: number;
  furthestStep: number;
  setAnswer: <K extends keyof EstimatorAnswers>(k: K, v: EstimatorAnswers[K]) => void;
  setResult: (result: EstimatorResult) => void;
  goToStep: (step: EstimatorStep) => void;
  presetType: (type: ProjectTypeSlug) => void;
  next: () => void;
  back: () => void;
  reset: () => void;
}

const initialState = {
  step: "type" as EstimatorStep,
  answers: {} as Partial<EstimatorAnswers>,
  result: undefined as EstimatorResult | undefined,
  startedAt: Date.now(),
  furthestStep: 0,
};

export const useEstimatorStore = create<EstimatorState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setAnswer: (k, v) =>
        set((state) => {
          const nextAnswers: Partial<EstimatorAnswers> = {
            ...state.answers,
            [k]: v,
          };
          // Clear size when project type changes so mismatched band IDs cannot linger
          if (k === "type" && state.answers.type !== v) {
            delete nextAnswers.size;
          }
          return { answers: nextAnswers };
        }),

      setResult: (result) =>
        set((state) => ({
          result,
          step: "result",
          furthestStep: Math.max(state.furthestStep, 5),
        })),

      goToStep: (step) =>
        set((state) => {
          const idx = getStepIndex(step);
          return {
            step,
            furthestStep: Math.max(state.furthestStep, idx),
          };
        }),

      presetType: (type) => {
        const current = get();
        if (current.step === "result") return;
        if (current.answers.type !== type) {
          set({
            answers: { type },
            step: "size",
            furthestStep: Math.max(current.furthestStep, 1),
          });
        } else if (current.step === "type") {
          set({
            step: "size",
            furthestStep: Math.max(current.furthestStep, 1),
          });
        }
      },

      next: () =>
        set((state) => {
          const idx = getStepIndex(state.step);
          const nextIdx = Math.min(idx + 1, ESTIMATOR_STEPS.length - 1);
          return {
            step: ESTIMATOR_STEPS[nextIdx],
            furthestStep: Math.max(state.furthestStep, nextIdx),
          };
        }),

      back: () =>
        set((state) => {
          const idx = getStepIndex(state.step);
          if (idx <= 0 || state.step === "result") return state;
          return {
            step: ESTIMATOR_STEPS[idx - 1],
          };
        }),

      reset: () =>
        set({
          step: "type",
          answers: {},
          result: undefined,
          startedAt: Date.now(),
          furthestStep: 0,
        }),
    }),
    {
      name: "mv_estimator_v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        step: state.step,
        answers: {
          type: state.answers.type,
          size: state.answers.size,
          finish: state.answers.finish,
          timeline: state.answers.timeline,
        },
        result: state.result,
        startedAt: state.startedAt,
        furthestStep: state.furthestStep,
      }),
    }
  )
);
