import { create } from "zustand";
import { persist } from "zustand/middleware";

interface InvestigationState {
  interrogatedSuspects: string[];
  examinedEvidences: string[];
    suspectTrust: Record<string, number>;

  
  interrogateSuspect: (id: string) => void;
  examineEvidence: (id: string) => void;
  updateTrust: (suspectId: string, amount: number) => void;
  
}

export const useInvestigationStore = create<InvestigationState>()(
  persist(
    (set) => ({
      interrogatedSuspects: [],
      examinedEvidences: [],
      suspectTrust: {},

      interrogateSuspect: (id) =>
        set((state) => ({
          interrogatedSuspects: [
            ...state.interrogatedSuspects,
            id,
          ],
        })),

      examineEvidence: (id) =>
        set((state) => ({
          examinedEvidences: [
            ...state.examinedEvidences,
            id,
          ],
        })),
        updateTrust: (suspectId, amount) =>
  set((state) => ({
    suspectTrust: {
      ...state.suspectTrust,
      [suspectId]: (state.suspectTrust[suspectId] ?? 0) + amount,
    },
  })),
    }),
    {
      name: "casefiles-investigation",
    }
  )
);