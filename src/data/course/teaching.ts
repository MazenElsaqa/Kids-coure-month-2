export type TeachingSupport = {
  goal: string;
  materials: string;
  misconception: string;
  check: string;
  ifUnsure: string;
  example: { title: string; explanation: string; trace: string[] };
  selfCheck: { question: string; answer: string };
  challenge: string;
};

export const teachingSupport: Partial<Record<number, TeachingSupport>> = {
  12: {
    goal: "Read a four-bit number, build a number from its place values, and explain what changes when one bit flips.",
    materials: "Four cards marked 8, 4, 2 and 1, paper, and the binary lab. Turn a card over to show a zero.",
    misconception: "Count the ones instead of adding their place values.",
    check: "Show 1000 and 0001. Both have one 1. Ask which is larger and have someone point to the place that proves it.",
    ifUnsure: "Put each of the four digits under its weight. Say each included weight aloud, then add only those weights. Start with 0101, then try 1010.",
    example: {
      title: "Build 13 from its place values",
      explanation: "Work left to right. Include the largest place that fits the amount still needed. Write a zero in every place you skip so later digits keep their positions.",
      trace: ["8 fits into 13. Write 1 and keep 5.", "4 fits into 5. Write 1 and keep 1.", "2 is too large. Write 0 and keep 1.", "1 fits exactly. Write 1. The pattern is 1101."],
    },
    selfCheck: { question: "Start with 1101. Turn off only the 4 place. What is the new pattern and why is it worth less?", answer: "1001 is 9. The 8 and 1 places stay on. Removing the 4 place subtracts 4 from 13." },
    challenge: "Find the smallest number that needs a fifth place. Label that place and explain why it doubles the 8 place.",
  },
  23: {
    goal: "Draw a flowchart with a start, actions and an end, then use its arrows to trace the order.",
    materials: "Paper, pencils, and three cards labelled Start, Copy and Check.",
    misconception: "Read nearby boxes from top to bottom without following the arrows.",
    check: "Draw two actions side by side. Change just the arrow order and ask which action now happens first.",
    ifUnsure: "Trace the arrows with a finger. Read each box just once on the path. Ask learners to predict what changes if one arrow points elsewhere.",
    example: {
      title: "Make a backup copy",
      explanation: "Every action box names one job. Arrows show what happens next. The end tells you when the process is finished and gives you something to check.",
      trace: ["Start with Planet.png in Downloads.", "Copy and paste Planet.png into My Projects.", "End with Planet.png in both folders."],
    },
    selfCheck: { question: "What changes in the end box if your action is Cut and Paste instead of Copy and Paste?", answer: "The file ends in My Projects, and it is no longer in Downloads. Update the expected result to match." },
    challenge: "Draw a four-step process for correcting a filename and checking that the renamed file still opens.",
  },
  24: {
    goal: "Trace both outcomes of a decision and fix a wrong branch using two test cases.",
    materials: "Two cards marked Has key and No key, paper, and the branch lab.",
    misconception: "Follow both branches in a single run.",
    check: "Run the no-key case. Ask why the arrow marked Yes is skipped even though it is still visible.",
    ifUnsure: "Read the decision as a question with a Yes or No answer. Cover the unused path for one run. Reveal both paths again before testing the other input.",
    example: {
      title: "Decide whether to submit a file",
      explanation: "The decision asks about one fact. Every answer selects one path, so both outcomes need an expected result.",
      trace: ["Start with a file ready to check.", "Ask: Does the file contain a title?", "Yes: Submit it. No: Add a title and check again."],
    },
    selfCheck: { question: "A file without a title is submitted. Which labelled path should you inspect first?", answer: "Inspect the No path. An untitled file should follow No to Add a title, then return to the check." },
    challenge: "Add an arrow that joins both paths at a shared End, or explain why the No path should return to the decision instead.",
  },
  38: {
    goal: "Use set for the start of a round and change for points earned during the round.",
    materials: "Scratch editor, the scoreboard starter project, and paper for a score trace.",
    misconception: "Set score to 1 on every click, so the number never grows beyond one.",
    check: "At score 3, ask what set to 1 does and what change by 1 does. Run each and compare.",
    ifUnsure: "Keep a number card showing the current score. For set, replace the card. For change, add to the value on the current card first.",
    example: {
      title: "Trace a round with two clicks",
      explanation: "One script starts a round when the green flag is clicked. Another script handles a click on the target. The first script initializes the score. The second uses the value that is already there.",
      trace: ["Green flag: set score to 0.", "First target click: 0 + 1 = 1.", "Second target click: 1 + 1 = 2.", "Green flag again: set score to 0."],
    },
    selfCheck: { question: "The score is 3. The click script sets it to 0, then changes it by 1. What appears after the next two clicks?", answer: "It shows 1 on both clicks. Each click resets the value before adding the point. Move the reset to the green-flag script." },
    challenge: "Show a message when the score reaches 5. Test 4, 5 and a restarted round to find exactly when the message should appear.",
  },
  51: {
    goal: "Distinguish source code from output, then predict and run two print statements.",
    materials: "Python 3 editor, the example file, and the output preview on the activity slide.",
    misconception: "Expect the quotes in print('Hello') to appear in the output.",
    check: "Show the line print('Ready'). Ask learners to label the command, the text and what will actually be displayed.",
    ifUnsure: "Hold up two cards. One shows the source line. The other shows only Ready. Swap two source lines and have learners swap the order of their outputs.",
    example: {
      title: "Two lines on the screen",
      explanation: "Each call to print writes the text inside its quotes and normally finishes the output line. Run simple statements in order from top to bottom.",
      trace: ["print('Hello, explorer!') displays Hello, explorer!", "print('Ready to code.') starts the next output line.", "Swap the statements and Ready to code. appears first."],
    },
    selfCheck: { question: "How many output lines will print('A') followed by print('B') produce? What will the first line contain?", answer: "Two lines. The first contains A. The quotation marks show where the text begins and ends in the code." },
    challenge: "Build a three-line sign and deliberately remove a closing quote. Read the syntax error, fix it, then rerun the file.",
  },
  52: {
    goal: "Identify the input, processing and output in a program that asks for a nickname.",
    materials: "Python 3 editor and fictional test names.",
    misconception: "Think the prompt is the answer, or expect the second line to run before Enter.",
    check: "Pause at Nickname:. Ask what is already on screen and which instruction still has to wait.",
    ifUnsure: "Role-play the interpreter. One learner reads the prompt, another hands over a name card, and then the first learner reads the greeting.",
    example: {
      title: "Follow one input from prompt to greeting",
      explanation: "input shows a prompt and waits for a line. The returned text becomes the value of name. print then uses that value in the greeting.",
      trace: ["Prompt: Nickname:", "Input: Nova, then Enter.", "Processing: name refers to Nova.", "Output: Hello, Nova."],
    },
    selfCheck: { question: "What changes if you enter the text 42 instead of Nova?", answer: "The output becomes Hello, 42. The value returned by input is still text, even though the characters are digits." },
    challenge: "Ask for a favourite imaginary planet and include both answers in one greeting.",
  },
  53: {
    goal: "Read the current value, calculate the right-hand side and trace the new value after assignment.",
    materials: "The Scratch scoreboard from Lesson 38, Python 3 editor and a blank three-row trace table.",
    misconception: "Treat score = score + 1 like an algebra equation instead of an instruction to update the score.",
    check: "If score is 2, ask what Python calculates first and what value gets stored after the assignment.",
    ifUnsure: "Cover the left side while computing the right side with the old score. Uncover the left and replace the old value with the result.",
    example: {
      title: "Use the same score rule in Scratch and Python",
      explanation: "Scratch's change score by 1 and Python's score = score + 1 both read the current score and add one. Scratch's set score to 0 and Python's score = 0 both replace it with zero.",
      trace: ["score = 0 stores 0 at the start of a round.", "score = score + 1 reads 0 and stores 1.", "A second update reads 1 and stores 2.", "print(score) shows 2. The value stays 2."],
    },
    selfCheck: { question: "At score 5, compare score = 2 with score = score + 2. Which values are stored?", answer: "The first stores 2. The second reads the old 5, adds 2, and stores 7." },
    challenge: "Give a bonus hit two points. Trace a normal hit and a bonus hit, then show that a new round returns to zero.",
  },
};
