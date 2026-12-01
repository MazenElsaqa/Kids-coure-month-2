import { question as q, type CourseSpec } from "./spec";

export const digital: CourseSpec[] = [
  { // 11
    opening: "How much can one lamp tell us?",
    photo: "transistor", widget: "bits",
    concepts: [
      ["Two states, one agreed meaning", "Two distinguishable states can stand for 0 and 1.", "A digital circuit can use ranges of voltage to represent two logical states. Our lamp models that distinction. A circuit uses many components, and the lamp does not show what an individual transistor physically does.", "In our model, off means 0 and on means 1."],
      ["Bits and patterns", "A bit is one binary digit. A pattern is several bits in order.", "One bit has two possible values. Two bits have four possible patterns because either value can be paired with either value. Knowing the order matters: 01 and 10 are different patterns.", "Agree that 01 means left and 10 means right; then trade patterns."],
      ["Eight bits make a byte", "A byte contains eight bits.", "The bit is a unit of binary information. Computers commonly group bits into bytes. A byte can hold 256 different patterns, but the pattern’s use depends on a rule or format.", "00000000 and 00000001 are each one byte long."],
    ],
    model: [["Agree", "Lamp off means 0; lamp on means 1."], ["Send", "Off, on, off makes 010."], ["Read", "Your partner must know the rule and the order."]],
    practice: ["Use the lamp controls to send 0101. Let a partner read it.", "Invent a two-bit code for four movements. Write down all four meanings and send a message.", "Swap 01 and 10 once. Ask your partner what changed, then test using the same rule again."],
    quiz: [
      q("How many values can one bit have?", "1", "2", "8", 1, "A bit is either 0 or 1."),
      q("How many bits make a byte?", "4", "10", "8", 2, "A byte groups eight bits."),
      q("What makes 01 and 10 different?", "The order", "The number of bits", "One has no zero", 0, "They have the same length but different positions."),
    ], exit: "Explain why two lamps need a shared rule before you can send a message.",
  },
  { // 12
    opening: "If 0101 shows two ones, why is its value five?",
    widget: "binary",
    concepts: [
      ["Position changes value", "From right to left the first four places are 1, 2, 4 and 8.", "Binary uses powers of two. Each move left doubles the weight. The digit written in a place tells whether to include that weight.", "The leftmost 1 in 0101 is in the 4 place."],
      ["Read a binary numeral", "Add the weights under the 1s.", "Weights under 0s are not added. In 0101, the 8 and 2 are off. The 4 and 1 are on. A leading zero keeps the width explicit without changing the number.", "0101 = 0 + 4 + 0 + 1 = 5."],
      ["Write a number in binary", "Choose weights that add up to your number.", "Pick the biggest weight that fits, subtract it, and repeat with the remainder. Work through the places in order and write a zero for skipped weights. Four places can represent 0 through 15.", "For 13, take 8, then 4, skip 2, take 1. Write 1101."],
    ],
    model: [["Label places", "8 | 4 | 2 | 1"], ["Set 0101", "Include 4 and 1."], ["Add", "4 + 1 gives 5."]],
    practice: ["Build 5 using the switches. Explain each zero as well as each one.", "Write 9, 12 and 15 on paper first, then test each in the lab.", "Predict the change if you flip the 2 place in 0101. Check your answer and explain the difference."],
    quiz: [q("Which weights are on in 1010?", "8 and 2", "4 and 1", "8 and 4", 0, "The 1 digits stand under the 8 and 2 places.", "Write 8, 4, 2, 1 above the four digits. Which columns have a 1?"),
      q("What value is 0110?", "12", "6", "2", 1, "Add 4 + 2.", "Ignore the columns with zero. Add only the two weights under the ones."),
      q("Which pattern represents 9?", "1010", "1100", "1001", 2, "Use 8 + 1.", "Start with the largest weight you can use. How much more do you still need?")], exit: "Show 13 with switches and describe each included weight.",
  },
  { // 13
    opening: "How can the same bits mean 65 in one task and A in another?",
    widget: "ascii",
    concepts: [
      ["The rule gives the meaning", "Encoding maps a character to a number.", "A computer can save a number for each character. Another program needs the same encoding to turn those numbers back into text. ASCII covers a small set of English letters, digits, symbols and controls. Unicode covers far more characters.", "ASCII maps uppercase A to 65."],
      ["Trace all three columns", "Move between a bit pattern, a decimal value and an ASCII character.", "Read 01000001 as a binary number and you get 65. Read that value using ASCII and you get A. The same bits in a pixel or instruction would be interpreted according to a different rule.", "ASCII uses 7 bits for 0–127; the classroom table writes them in 8 slots with a leading 0."],
      ["Numbers and digit characters", "The number 5 and the written character '5' are different kinds of data.", "A numeric value is used in arithmetic. A digit stored as text has an encoding value. That lets an app display it as part of a message or file name. In ASCII the digit 5 has code 53.", "The text '5' followed by '2' makes '52'; numeric 5 + 2 makes 7."],
    ],
    model: [["Binary", "01000001"], ["Decimal", "64 + 1 = 65"], ["ASCII lookup", "65 → A"]],
    practice: ["Select A in the table and find which bits are set.", "Encode CAT using the table, then trade it with a partner to decode.", "Compare ASCII '5' with the number 5. Explain which one you would store for a calculation."],
    quiz: [q("In ASCII, what does 65 represent?", "5", "a", "A", 2, "ASCII assigns 65 to uppercase A."),
      q("Which rule tells us what character the value means?", "The character encoding", "The mouse speed", "The number of folders", 0, "The encoding maps values to characters."),
      q("Why does 01000001 not always stand for A?", "It has too many ones", "The meaning depends on the format", "It has no number value", 1, "Data can be interpreted as a number, text, colour or something else.")], exit: "Use the table to prove whether A and a have the same code.",
  },
  { // 14
    opening: "What appears when you zoom in close enough on a digital photo?",
    photo: "desktop", widget: "pixels",
    concepts: [
      ["A bitmap is a grid", "A pixel is one position in a digital image grid.", "A bitmap represents an image as rows and columns of pixel values. Its width counts columns and its height counts rows. Zoom shows larger squares when you magnify the original pixels without smoothing.", "A 4 by 3 image has 12 pixel positions."],
      ["A value chooses a colour", "Each pixel has a value that tells how to show its colour.", "In a tiny palette, one code can mean blue and another yellow. Many real photos use red, green and blue component values instead. Changing one pixel changes the colour at that position.", "Switch one square from blue to yellow while keeping its row and column."],
      ["Dimensions, storage and compression", "Image size in pixels and file size in bytes measure different things.", "At the same colour representation, more pixels give a larger uncompressed image. Compression can change how many bytes the file uses. Compare files of the same dimensions to see why width and height do not determine a final file size by themselves.", "Two 800 × 600 images can have different byte sizes even though both have 480,000 pixels."],
    ],
    model: [["Grid", "4 columns × 3 rows"], ["Colour", "Store a colour per position."], ["Save", "File format and compression affect the bytes."]],
    practice: ["Paint a tiny 8 × 8 picture with the palette. Change one cell and name its location.", "Open a photo in an image viewer and inspect its width and height. Zoom into an edge to look for pixel boundaries.", "Export the same drawing in two available formats, then compare dimensions and file sizes in the file manager."],
    quiz: [q("How many positions in 4 × 3?", "7", "12", "16", 1, "Multiply columns by rows."),
      q("What changes when you recolour one square in the lab?", "That pixel’s colour", "Every image in the folder", "The number of rows", 0, "The grid stays the same size."),
      q("Two files have the same dimensions. Must their byte sizes match?", "Yes", "Only if both show blue", "No", 2, "Formats, colour information and compression can affect file size.")], exit: "Use one sentence to distinguish pixels from bytes.",
  },
  { // 15
    opening: "How does a written instruction turn into something the hardware can do?",
    photo: "cpu",
    concepts: [
      ["Plan, program, execute", "A plan describes steps. A program expresses instructions in a language.", "An algorithm can be written as arrows or sentences. A programming language has rules for stating instructions precisely. The processor carries out machine instructions as software runs.", "Plan: show a greeting. A text-based program can express it with print, and a blocks program can use say."],
      ["Languages use different forms", "Blocks and written code can express the same plan.", "The form changes how people read and enter instructions. A sequence, condition or repetition can be expressed in either form. Python has spelling and indentation rules; a block editor restricts the shapes that can fit together.", "A loop that repeats three times can be drawn as a repeat block or written as a loop in Python."],
      ["From code to machine instructions", "A runtime, interpreter or compiler helps carry out human-readable code.", "Different languages and systems use different routes. A person usually does not write binary machine instructions for a whole app. A processor can act on encoded instructions, and it also uses encoded data.", "A simplified practice machine interprets 01 as MOVE and 10 as BEEP only because those codes were defined."],
    ],
    model: [["Plan", "Move once and make a sound."], ["Toy instruction code", "01 = move; 10 = beep."], ["Execute", "01 10 moves, then beeps."]],
    practice: ["Trace the toy machine codes 01 01 10 and write the result.", "Invent a third command, write its code in a table, and give your partner a sequence to decode.", "Swap two commands and explain when the different order matters. Label your rules as a toy model."],
    quiz: [q("Which describes an algorithm?", "A precise plan of steps", "Any monitor", "A folder name", 0, "The algorithm is the solution plan."),
      q("What does the CPU carry out?", "File icons", "Machine instructions", "Only English sentences", 1, "Hardware executes machine instructions."),
      q("Can a block program and a Python program express the same plan?", "Never", "Only if both use the same font", "Yes", 2, "The representation can change without changing the intended behaviour.")], exit: "Explain the path from a plan to a result in three short steps.",
  },
];
