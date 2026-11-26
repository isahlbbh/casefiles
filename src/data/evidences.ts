import type { Evidence } from "../types/evidence";

export const evidences: Evidence[] = [
  {
    id: "ev-01",
    caseId: "blackwood",
    title: "Torn Photograph",
    description: "A damaged photograph found near the forest.",
    type: "photo",
    image: "",
    details: "Lucas appears in the background near the cabin.",
  },
  {
    id: "ev-02",
    caseId: "blackwood",
    title: "Missing Diary",
    description: "A personal diary belonging to the missing woman.",
    type: "document",
    image: "",
    details: "The last entry mentions a secret meeting with Ethan.",
  },
  {
    id: "ev-03",
    caseId: "blackwood",
    title: "Rusty Key",
    description: "An old key discovered beneath a tree.",
    type: "object",
    image: "",
    details: "The key belongs to a restricted room in Eleanor's hotel.",
  },
  {
    id: "ev-04",
    caseId: "blackwood",
    title: "Distorted Recording",
    description: "An audio recording recovered from a phone.",
    type: "audio",
    image: "",
    details: "Two unidentified voices can be heard arguing.",
  },
  {
    id: "ev-05",
    caseId: "blackwood",
    title: "Workshop Receipt",
    description: "A receipt recovered from Noah's workshop.",
    type: "document",
    image: "",
    details: "The timestamp contradicts Noah's statement.",
  },
];