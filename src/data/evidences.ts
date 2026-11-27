import type { Evidence } from "../types/evidence";

export const evidences: Evidence[] = [
  {
    id: "ev-01",
    caseId: "blackwood",
    title: "Torn Photograph",
    description: "A damaged photograph found near the forest.",
    type: "photo",
    image: "/images/evidence/torn-photograph.png",
    details: "The photograph shows the old cabin mentioned in the missing woman's diary.",
  },
  {
    id: "ev-02",
    caseId: "blackwood",
    title: "Missing Diary",
    description: "A personal diary belonging to the missing woman.",
    type: "document",
    image: "/images/evidence/missing-diary.png",
    details: "The victim believed someone was following her. Eleanor warned her to stop investigating.",
  },
  {
    id: "ev-03",
    caseId: "blackwood",
    title: "Rusty Key",
    description: "An old key discovered beneath a tree.",
    type: "object",
    image: "/images/evidence/rusty-key.png",
    details: "The key belongs to a restricted room in Eleanor's hotel.",
  },
  {
    id: "ev-04",
    caseId: "blackwood",
    title: "Distorted Recording",
    description: "An audio recording recovered from a damaged phone.",
    type: "audio",
    image: "/images/evidence/damaged-phone.png",
    details: "Two unidentified voices can be heard arguing.",
  },
  {
    id: "ev-05",
    caseId: "blackwood",
    title: "Workshop Receipt",
    description: "A receipt recovered from Noah's workshop.",
    type: "document",
    image: "/images/evidence/workshop-receipt.png",
    details: "The receipt records a vehicle pickup at 10:12 PM. The customer is identified as R. Collins.",
  },
];