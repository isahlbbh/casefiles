import { create } from "zustand";
import { persist } from "zustand/middleware";

interface InvestigationState {
  interrogatedSuspects: string[];
  examinedEvidences: string[];

  interrogateSuspect: (id: string) => void;
  examineEvidence: (id: string) => void;
}

export const useInvestigationStore = create<InvestigationState>()(
  persist(
    (set) => ({
      interrogatedSuspects: [],
      examinedEvidences: [],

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
    }),
    {
      name: "casefiles-investigation",
    }
  )
);