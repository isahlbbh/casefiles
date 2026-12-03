import type { DialogueNode } from "../types/dialogue"

export const dialogues: DialogueNode[] = [
  {
    id: "eleanor-01",
    suspectId: "eleanor",
    text: "She booked a room for three nights. Ended up staying almost two weeks. I stopped charging her after the first week. Don't put that in your report, though. I've got a business to run.",
    choices: [
      {
        id: "eleanor-choice-01",
        text: "Did she tell you why she was staying longer?",
        nextNodeId: "eleanor-02",
        trustChange: 5,
      },
      {
        id:	"eleanor-choice-02",
        text: "You don't usually let guests stay for free, do you?",
        nextNodeId:	"eleanor-03",
        trustChange: -5,
      },
      
    ],
  },
  {
    id: "eleanor-02",
    suspectId: "eleanor",
    text: "Not really. She kept saying she had a few more things to sort out. Most mornings she'd leave before I'd even put the coffee on. I assumed she was meeting someone, but she never brought anyone back here.",
    choices: [],
  },
  {
  id: "eleanor-03",
  suspectId: "eleanor",
  text: "No, I don't. But I've known that girl since she was little. Her mother used to bring her here on Sundays. She'd sit behind the reception desk and draw on the backs of old receipts. It didn't seem right charging her.",
  choices: [],
},
];