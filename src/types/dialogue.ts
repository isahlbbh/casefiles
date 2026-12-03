export interface DialogueNode {
  id: string;
  suspectId: string;
  text: string;
  choices: DialogueChoice[];
}

export interface DialogueChoice{
    id: string;
    text: string;
    nextNodeId: string;
    trustChange?: number;
}