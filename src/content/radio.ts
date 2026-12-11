import type { Tone } from "./types";

export type RadioStep = {
  letter: string;
  word: string;
  share: number;
  tone: Tone;
  summary: string;
  ask: string[];
  output: string;
};

/** The RADIO framework for frontend system design interviews (popularised by GreatFrontEnd). */
export const radio: RadioStep[] = [
  {
    letter: "R",
    word: "Requirements",
    share: 10,
    tone: "green",
    summary: "Ask questions until you know what to build. Agree on the core features and what is out of scope.",
    ask: [
      "Who uses it, on which devices?",
      "What are the 2–3 core features?",
      "Any performance, offline or a11y needs?",
    ],
    output: "A short list of functional and non-functional requirements",
  },
  {
    letter: "A",
    word: "Architecture",
    share: 20,
    tone: "orange",
    summary: "Draw the main parts and how they talk: view, store, data layer and the server as a black box.",
    ask: ["What are the main components?", "Where does each piece of logic run?", "Server or client rendering?"],
    output: "A box-and-arrow diagram with clear responsibilities",
  },
  {
    letter: "D",
    word: "Data model",
    share: 10,
    tone: "violet",
    summary: "List the entities, their fields, and which part of the app owns them.",
    ask: ["What comes from the server?", "What is only UI state?", "Should it be normalized?"],
    output: "Types for each entity and where they live",
  },
  {
    letter: "I",
    word: "Interface (API)",
    share: 20,
    tone: "sky",
    summary: "Define how parts talk: server endpoints, component props and events.",
    ask: ["REST, GraphQL or WebSocket?", "How does pagination work?", "What props does the component take?"],
    output: "Endpoints with parameters and responses, plus component APIs",
  },
  {
    letter: "O",
    word: "Optimizations",
    share: 40,
    tone: "rose",
    summary: "Go deep where it matters most: performance, network, UX, accessibility, security and i18n.",
    ask: ["What is slow, and why?", "What happens offline or on errors?", "Is it usable with a keyboard?"],
    output: "Trade-offs explained, with the most important ones first",
  },
];
