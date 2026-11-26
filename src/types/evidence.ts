export interface Evidence {
  id: string;
  caseId: string;
  title: string;
  description: string;
  type: "document" | "photo" | "object" | "audio";
  image: string;
  details: string;
}

