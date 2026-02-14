export interface Question {
  id: number;
  text: string;
  yesResponse: string;
  mechanic: "dodge" | "swap";
  mediaSrc?: string;
  mediaType?: "photo" | "video";
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Do you think I'm the cutest person you know?",
    yesResponse: "I knew you had great taste 😏",
    mechanic: "dodge",
  },
  {
    id: 2,
    text: "Do you smile like an idiot when you see my texts?",
    yesResponse: "You're smiling right now, aren't you? 😄",
    mechanic: "swap",
  },
  {
    id: 3,
    text: "Would you share your last bite of food with me?",
    yesResponse: "Now THAT is true love 🍕❤️",
    mechanic: "dodge",
  },
  {
    id: 4,
    text: "Do you promise to never let me go?",
    yesResponse: "Good, because I wasn't planning to either 🤝",
    mechanic: "swap",
  },
  {
    id: 5,
    text: "Will you be my Valentine?",
    yesResponse: "",
    mechanic: "dodge",
  },
];
