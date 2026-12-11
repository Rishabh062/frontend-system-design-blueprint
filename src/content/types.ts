/**
 * Course content model.
 *
 * Every lesson is plain data, so adding or editing a lesson never needs
 * component changes. Text fields support two tiny inline formats:
 *   **bold**   and   `code`
 */

export type Tone = "paper" | "green" | "violet" | "orange" | "mint" | "sky" | "rose";

export type Level = "Beginner" | "Intermediate" | "Advanced";

/** Icon names map to lucide icons inside the diagram component. */
export type IconName =
  | "user"
  | "browser"
  | "globe"
  | "server"
  | "database"
  | "cloud"
  | "cpu"
  | "layers"
  | "box"
  | "code"
  | "file"
  | "image"
  | "zap"
  | "lock"
  | "shield"
  | "key"
  | "bug"
  | "eye"
  | "list"
  | "search"
  | "message"
  | "bell"
  | "wifi"
  | "wifiOff"
  | "hardDrive"
  | "package"
  | "puzzle"
  | "palette"
  | "gauge"
  | "timer"
  | "chart"
  | "check"
  | "users"
  | "cart"
  | "radio"
  | "git"
  | "flag"
  | "accessibility"
  | "languages"
  | "paint";

export type DiagramNode = {
  id: string;
  label: string;
  /** Small second line under the label. */
  sub?: string;
  icon: IconName;
  /** Position on a 160 × 90 canvas (centre of the node). */
  x: number;
  y: number;
  tone?: Tone;
};

export type DiagramEdge = {
  from: string;
  to: string;
  label?: string;
  /** Bend the line: positive bends one way, negative the other. */
  curve?: number;
  dashed?: boolean;
};

export type Diagram = {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};

export type StepKind = "problem" | "concept" | "example" | "tradeoff" | "practice" | "summary";

export type CodeSample = {
  lang: "tsx" | "ts" | "js" | "html" | "css" | "json" | "http" | "bash" | "graphql";
  source: string;
  caption?: string;
};

export type Step = {
  title: string;
  kind: StepKind;
  /** Short paragraphs. Keep each one to two or three sentences. */
  body: string[];
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
  code?: CodeSample;
  keyIdea?: string;
  /** What the diagram should highlight for this step. */
  focus?: {
    nodes?: string[];
    /** Packets that travel along an edge, from → to. */
    flow?: [string, string][];
    note?: string;
  };
};

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  why: string;
};

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  level: Level;
  outcomes: string[];
  diagram: Diagram;
  steps: Step[];
  quiz: QuizQuestion[];
};

export type Module = {
  slug: string;
  title: string;
  description: string;
  tone: Tone;
  icon: IconName;
  lessons: Lesson[];
};
