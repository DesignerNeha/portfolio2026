// Digital Seva Portal - Content Data File
// Note for Neha: The following fields are waiting for your input:
// - iitDelhiTesting.findings (empty list below)
// - workedWith (used in Group E)
// - constraints (used in Group E)
// - triedAndDropped (used in Group E)
// - whatHappened (used in Group E)
// - whatIdDoDifferently (used in Group E)

export interface IITDelhiTestingData {
  methods: string[];
  findings: string[];
}

export const iitDelhiTesting: IITDelhiTestingData = {
  methods: ["Heat maps", "Screens viewed in day, night and sunlight"],
  findings: [], // Empty list: Neha will fill this
};

export interface ChallengeCard {
  title: string;
  description: string;
}

export const challengeCards: ChallengeCard[] = [
  {
    title: "One portal for many services",
    description: "CSC's network of VLEs already existed, but there was no single easy-to-use portal to deliver many services.",
  },
  {
    title: "Users who are new to digital tools",
    description: "VLEs work in rural areas, often on low-end devices, with different levels of digital skill.",
  },
  {
    title: "Where it is used",
    description: "Most CSC centres in rural areas do not have a proper building or office, so the portal is often used outdoors in strong sunlight.",
  },
];

export interface DecisionCard {
  label: string;
  text: string;
}

export const decision1Cards: DecisionCard[] = [
  {
    label: "The problem",
    text: "Soft pastel colours and small text were easy to read indoors, but washed out and hard to read in direct sunlight.",
  },
  {
    label: "What I did",
    text: "After IIT Delhi's tests, I changed the colour theme to bright colours and increased font sizes across the portal.",
  },
  {
    label: "Why it works",
    text: "Stronger colours and larger labels stay clearly visible outdoors without leaning in or shading the screen.",
  },
];

export interface LessonCard {
  label: string;
  text: string;
}

export const reflectionLessons: LessonCard[] = [
  {
    label: "Lesson 1",
    text: "Designing for a place matters as much as designing for people. My first colours worked on my screen and not in sunlight, and testing in real light changed that.",
  },
  {
    label: "Lesson 2",
    text: "Test early. IIT Delhi's tests changed my colours and text size.",
  },
];
