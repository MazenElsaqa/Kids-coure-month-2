import { foundationLessons, foundationsTitle } from "./foundations";

export const learningPath = [
  { phase: "Foundations", name: foundationsTitle, lessons: foundationLessons.map(lesson => lesson.title) },
  { phase: "Foundations", name: "How Computers Represent Information", lessons: ["Signals, Bits & Bytes", "Binary Numbers", "Text Encoding & ASCII", "Images, Pixels, Colour & File Size", "Computer Languages & Machine Instructions"] },
  { phase: "Foundations", name: "Networks & Everyday Technology", lessons: ["Local Networks · Ethernet & Wi-Fi", "Bluetooth & Pairing", "The Internet · Routers & Packets", "The Web · Browser, Website & Search", "What Happens When You Open a Website?", "Apps, Web Apps, Offline Use & Safe Sharing"] },
  { phase: "Foundations", name: "Think Before You Program", lessons: ["Algorithms & Sequence", "Flowcharts", "Decisions · Yes/No and If/Else", "Repetition & Stopping Conditions", "Decompose, Test & Debug"] },
  { phase: "Scratch", name: "Scratch Foundations", lessons: ["Meet the Editor", "Turn a Flowchart into Blocks", "Test and Debug a Script", "Motion, Coordinates & Direction"] },
  { phase: "Scratch", name: "Animation, Events & Loops", lessons: ["Events & Handlers", "Costumes & Animation", "Repeat a Fixed Number", "Forever & Repeat Until", "Sound, Timing & Dance Party"] },
  { phase: "Scratch", name: "Games, Rules & Data", lessons: ["If & Else", "Sensing & Maze Game", "Variables, Score & Reset", "Ask, Answer & Show", "Operators & Randomness", "Catch the Apples"] },
  { phase: "Scratch", name: "Messages, Clones & Collections", lessons: ["Broadcast & Broadcast and Wait", "Interactive Movie", "Create, Run & Delete Clones", "Weather Factory", "Lists"] },
  { phase: "Scratch", name: "Reuse Code & Finish a Project", lessons: ["My Blocks & Inputs", "Position, Speed, Gravity & Jumping", "Scratch Capstone: Build", "Scratch Capstone: Test & Present"] },
  { phase: "Python", name: "Read and Write Python", lessons: ["Editor, Run & Print", "Input & Output", "Variables, Values & Assignment", "Data Types", "Conversion & Calculations"] },
  { phase: "Python", name: "Logic & Loops", lessons: ["Comparisons & If", "Boolean Logic", "For Loops & Range", "While Loops & Stopping Conditions"] },
  { phase: "Python", name: "Text & Collections", lessons: ["Strings & Cleaning Input", "Lists", "Dictionaries", "Build a Quiz Program"] },
  { phase: "Python", name: "Organize, Save & Test Code", lessons: ["Functions & Parameters", "Return Values", "Read & Write Files", "Testing, Debugging & Invalid Input"] },
  { phase: "Python", name: "Python Capstone", lessons: ["Plan Your Program & Tests", "Build & Debug", "Playtest, Improve & Present"] },
] as const;

export const roadmapUnits = learningPath.map((unit, index) => ({
  ...unit,
  number: index + 1,
  firstLesson: 1 + learningPath.slice(0, index).reduce((sum, previous) => sum + previous.lessons.length, 0),
}));
