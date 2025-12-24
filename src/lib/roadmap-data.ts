export type RoadmapNode = {
  id: number;
  level: number;
  title: string;
  status: 'completed' | 'current' | 'locked' | 'daily_challenge';
  type: 'normal' | 'boss' | 'reward';
  difficulty: 1 | 2 | 3;
  position: { x: number; y: number };
  rewards: { xp: number; items: string[] };
  objectives: string[];
  description: string;
};

// Positions are in a 1000x1000 coordinate system mapped to percentages
export const roadmapNodes: RoadmapNode[] = [
  {
    id: 1,
    level: 1,
    title: "INPUTS",
    status: 'completed',
    type: 'normal',
    difficulty: 1,
    position: { x: 50, y: 95 },
    rewards: { xp: 100, items: [] },
    objectives: ["Understand basic I/O", "Implement a 'hello world' program"],
    description: "Establish basic input/output protocols. Your first contact with the core."
  },
  {
    id: 2,
    level: 2,
    title: "VARIABLES",
    status: 'completed',
    type: 'normal',
    difficulty: 1,
    position: { x: 30, y: 85 },
    rewards: { xp: 150, items: [] },
    objectives: ["Declare and assign variables", "Understand data types"],
    description: "Learn to manipulate data constructs. The building blocks of reality."
  },
  {
    id: 3,
    level: 3,
    title: "OPERATORS",
    status: 'completed',
    type: 'normal',
    difficulty: 1,
    position: { x: 50, y: 80 },
    rewards: { xp: 150, items: [] },
    objectives: ["Use arithmetic operators", "Use comparison operators"],
    description: "Bend data to your will with powerful operational commands."
  },
   {
    id: 4,
    level: 4,
    title: "Cache Reward",
    status: 'completed',
    type: 'reward',
    difficulty: 1,
    position: { x: 70, y: 70 },
    rewards: { xp: 50, items: ["New Skin"] },
    objectives: ["Collect your reward"],
    description: "A hidden data cache. Spoils for the skilled."
  },
  {
    id: 5,
    level: 5,
    title: "CONDITIONS",
    status: 'current',
    type: 'normal',
    difficulty: 2,
    position: { x: 50, y: 65 },
    rewards: { xp: 250, items: [] },
    objectives: ["Write if-else statements", "Use logical operators"],
    description: "Control the flow of logic. Every choice creates a new path."
  },
  {
    id: 6,
    level: 6,
    title: "LOOPS",
    status: 'daily_challenge',
    type: 'normal',
    difficulty: 2,
    position: { x: 30, y: 55 },
    rewards: { xp: 300, items: ["Badge: Fast Loop"] },
    objectives: ["Implement for and while loops", "Avoid infinite loops"],
    description: "Create and break cycles. Time is a construct you can control."
  },
  {
    id: 7,
    level: 7,
    title: "FUNCTIONS",
    status: 'locked',
    type: 'normal',
    difficulty: 2,
    position: { x: 50, y: 50 },
    rewards: { xp: 350, items: [] },
    objectives: ["Define and call functions", "Understand scope"],
    description: "Encapsulate logic into reusable subroutines. Efficiency is key."
  },
  {
    id: 8,
    level: 8,
    title: "LISTS",
    status: 'locked',
    type: 'normal',
    difficulty: 2,
    position: { x: 70, y: 40 },
    rewards: { xp: 400, items: [] },
    objectives: ["Manipulate data arrays", "Iterate over lists"],
    description: "Master collections of data. Order from chaos."
  },
  {
    id: 9,
    level: 9,
    title: "Project Boss",
    status: 'locked',
    type: 'boss',
    difficulty: 3,
    position: { x: 50, y: 35 },
    rewards: { xp: 1000, items: ["Compiler Module"] },
    objectives: ["Build a small application", "Integrate all learned concepts"],
    description: "A rogue AI guards the next sector. Integrate your knowledge to bypass its defenses."
  },
  {
    id: 10,
    level: 10,
    title: "DICTIONARIES",
    status: 'locked',
    type: 'normal',
    difficulty: 2,
    position: { x: 30, y: 25 },
    rewards: { xp: 500, items: [] },
    objectives: ["Use key-value pairs", "Understand hash maps"],
    description: "Access data instantly. The net's knowledge at your fingertips."
  },
  {
    id: 11,
    level: 11,
    title: "CLASSES",
    status: 'locked',
    type: 'normal',
    difficulty: 3,
    position: { x: 50, y: 20 },
    rewards: { xp: 600, items: [] },
    objectives: ["Define and instantiate classes", "Learn inheritance"],
    description: "Create your own data blueprints. Become a digital architect."
  },
  {
    id: 12,
    level: 12,
    title: "PYGAME",
    status: 'locked',
    type: 'boss',
    difficulty: 3,
    position: { x: 50, y: 5 },
    rewards: { xp: 1500, items: ["Rank Up"] },
    objectives: ["Build a simple game", "Handle graphics and events"],
    description: "Final test. Create a new reality. Your ascension awaits."
  },
];
