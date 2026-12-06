import type { TeachingSupport } from "./course/teaching";
import type { OnlineLesson } from "./unitOneOnline";

export type ImageClue = {
  asset: string;
  alt: string;
  detail: string;
  prompt: string;
  answer: string;
  point: [number, number];
  ratio: string;
};

type TheoryModel = {
  layout: "sequence" | "compare" | "grid";
  cells: [label: string, value: string][];
};

export type UnitTwoPresentation = {
  title: string;
  photos: [ImageClue, ImageClue];
  theory: TheoryModel[];
  teaching: TeachingSupport;
  online: OnlineLesson;
};

const sequence = (...cells: TheoryModel["cells"]): TheoryModel => ({ layout: "sequence", cells });
const compare = (...cells: TheoryModel["cells"]): TheoryModel => ({ layout: "compare", cells });
const grid = (...cells: TheoryModel["cells"]): TheoryModel => ({ layout: "grid", cells });

export const unitTwoLessons: Record<number, UnitTwoPresentation> = {
  11: {
    title: "Find the parts that switch and show a signal",
    photos: [
      { asset: "digital-led", alt: "A close-up of a red light-emitting diode glowing", detail: "LED body",
        prompt: "Where would you see the light when this part is on?", answer: "The LED body shows the light. In our lesson, we use that visible state to represent a bit.", point: [50, 56], ratio: "1382 / 1050" },
      { asset: "transistor", alt: "Transistor components with visible leads", detail: "Component and leads",
        prompt: "Which part connects to the rest of a circuit?", answer: "The metal leads connect the transistor to a circuit. A transistor can help change a circuit state.", point: [34, 66], ratio: "851 / 850" },
    ],
    theory: [
      compare(["0 · low state", "Lamp off"], ["1 · high state", "Lamp on"]),
      sequence(["First interval", "0"], ["Second interval", "1"], ["Third interval", "0"], ["Fourth interval", "1"]),
      grid(["First bit 0", "00"], ["First bit 0", "01"], ["First bit 1", "10"], ["First bit 1", "11"]),
      sequence(["1 bit", "2 patterns"], ["2 bits", "4 patterns"], ["8 bits · 1 byte", "256 patterns"]),
      compare(["Direction rule", "01 → left"], ["Number rule", "01 → one"]),
    ],
    teaching: {
      goal: "Send and read ordered bit patterns. Explain why eight bit positions make a byte and why every zero still uses time.",
      materials: "Screen share and the signal activity. Paper or chat can serve as the receiver's code table.",
      misconception: "Read only the lit positions and leave out the zeros.",
      check: "Compare 01 and 10. Ask which position is first and how the receiving device knows where to read.",
      ifUnsure: "Send a short sequence one interval at a time. Have a learner write every zero before advancing.",
      example: { title: "Send a pattern along the wire", explanation: "The line carries a model of the signal. The receiver's light shows its state and one cell records each interval.", trace: ["Set 0101 before sending.", "Read the receiver after each interval.", "Match the finished pattern to the sender."] },
      selfCheck: { question: "A learner records only the lit intervals of 0101 and gets 11. What information was lost?", answer: "The first and third intervals are 0. Leaving them out loses both the length and the positions of the original pattern." },
      challenge: "Send two different eight-bit patterns that each have two ones. Ask how the receiver can distinguish them.",
    },
    online: {
      cue: "Send the pattern one bit at a time. Look for what the receiver records when the lamp stays dark.",
      host: "Put the sender and receiver on screen. Ask children to write each received position in chat before revealing the next one.",
      practice: ["Send 0101 in four intervals.", "Create a two-bit direction table and test 01 and 10.", "Send an eight-position pattern and check that you received a byte."],
      homework: { title: "Make a secret direction card", minutes: 10, steps: ["Write four directions and assign each a different two-bit pattern.", "Encode three directions, keeping each pair of bits together.", "Ask someone to decode your message using your card. Try reversing two pairs and check what changed."],
        deliverable: "A direction code table, three patterns and the directions they produced.", check: "Use all four patterns once in the table. Each message keeps both its zeros and its original order." },
    },
  },
  12: {
    title: "Compare switches and numbers on real equipment",
    photos: [
      { asset: "digital-switch", alt: "A row of numbered physical DIP switches", detail: "Numbered switch row",
        prompt: "Which switches are in the same position?", answer: "Each switch can hold one of two states. A circuit decides how that state is read. In our number model we assign a weight to each position.", point: [50, 48], ratio: "1440 / 877" },
      { asset: "digital-calculator", alt: "Close-up of the number and function buttons on a calculator", detail: "Digit key",
        prompt: "Find a button labelled with a digit. What kind of symbol does the calculator show after you press it?", answer: "The digit key supplies an input. The calculator can show it in decimal while using bits internally.", point: [75, 66], ratio: "1200 / 800" },
    ],
    theory: [
      compare(["1000", "8"], ["0001", "1"]),
      sequence(["8 × 0", "0"], ["4 × 1", "4"], ["2 × 0", "0"], ["1 × 1", "1"]),
      sequence(["Take 8", "13 → 5 left"], ["Take 4", "5 → 1 left"], ["Skip 2", "1 → 1 left"], ["Take 1", "1 → 0 left"]),
      compare(["Before", "0101 · 5"], ["After adding weight 2", "0111 · 7"]),
      compare(["4 places", "0101 → 5"], ["8 places", "00000101 → 5"]),
    ],
    teaching: {
      goal: "Convert both ways between unsigned binary patterns and decimal whole numbers, and explain the change made by one place.",
      materials: "Paper and the browser switches. Label places 8, 4, 2 and 1 on a shared board.",
      misconception: "Count ones instead of adding their place values.",
      check: "Show 1000 and 0001. Ask how the position changes the result.",
      ifUnsure: "Label all the places, reject the zeros, and add one included weight at a time.",
      example: { title: "Calculate both directions", explanation: "Position gives each digit a weight. The same weights can be used to read a pattern or build a new one.", trace: ["0101 includes 4 and 1, so its value is 5.", "To build 13, choose 8 and 4, skip 2, and choose 1.", "Write 1101 and check by adding 8 + 4 + 1."] },
      selfCheck: { question: "Start with 1101. What changes if you turn off only the 4 place?", answer: "1001 is 9. The new value is 4 less than 13." },
      challenge: "Use the eight-place board to build 128 in one move and 255 in as few moves as possible.",
    },
    online: {
      cue: "Read a pattern, then build a number from the largest weight down.",
      host: "Keep digit positions lined up with their weights. Ask for the included weights before revealing the total.",
      practice: ["Read 0101 and write the included weights.", "Build 9, 12 and 15 and check your work.", "Predict the result of turning on the 2 place in 0101 and verify it."],
      homework: { title: "Build a binary number wheel", minutes: 12, steps: ["Make rows labelled 8, 4, 2 and 1 on paper or in your notes.", "Write 3, 6, 11 and 14 as four-bit patterns and show the weight calculation.", "Add a second set of four places to one pattern. Use leading zeros and explain why the value stays the same."],
        deliverable: "Four checked conversions and one eight-bit version of a value.", check: "Every row has four or eight positions, each sum matches the decimal value, and zeros leave their places visible." },
    },
  },
  13: {
    title: "Explore how a typed character travels",
    photos: [
      { asset: "digital-terminal", alt: "A computer terminal with a display and a separate keyboard", detail: "Terminal display",
        prompt: "Where do the characters appear after you type them?", answer: "The display shows the characters. Programs use an agreed encoding to turn stored values into those characters.", point: [42, 37], ratio: "1183 / 1050" },
      { asset: "digital-keyboard", alt: "A physical keyboard with visible letter and digit keys", detail: "Letter and digit keys",
        prompt: "Does the digit key have to mean a number in every application?", answer: "It can insert a character into text, or supply a value a calculator uses. The application decides what job the symbol has.", point: [47, 43], ratio: "1350 / 565" },
    ],
    theory: [
      sequence(["Character", "A"], ["ASCII number", "65"], ["Byte display", "01000001"]),
      sequence(["Bits", "01000001"], ["Active weights", "64 + 1 = 65"], ["Table row", "A"]),
      grid(["C", "01000011"], ["A", "01000001"], ["T", "01010100"]),
      compare(["Unsigned number 5", "00000101"], ["ASCII character ‘5’", "00110101"]),
      compare(["A in UTF-8", "01000001"], ["م in UTF-8", "11011001 10000101"]),
    ],
    teaching: {
      goal: "Use the ASCII table to encode and decode letters, distinguish digit characters from numbers, and recognize when UTF-8 is needed.",
      materials: "The unit's printable ASCII reference and the encode/decode activity.",
      misconception: "Treat a numeral used in arithmetic as the same stored value as that digit typed as text.",
      check: "Ask which byte in CAT corresponds to A. Compare it to the lowercase a row.",
      ifUnsure: "Follow one row all the way from glyph to decimal to binary, then reverse the direction.",
      example: { title: "Read a message using its encoding", explanation: "The bytes have an order. Follow the table for each byte and write the decoded character in the same position.", trace: ["01000011 is 64 + 2 + 1 = 67, which gives C.", "01000001 is 65, which gives A.", "01010100 is 84, which gives T. Together they read CAT."] },
      selfCheck: { question: "Two students read the same byte as 65 and A. Can both be right?", answer: "Yes. 65 is the unsigned numeric value and A is the corresponding ASCII character." },
      challenge: "Compare the byte counts for a short English word and an Arabic word in UTF-8.",
    },
    online: {
      cue: "Follow the byte to the number, then use the encoding to find the character.",
      host: "Show uppercase A and lowercase a. Give learners time to find the decimal values before showing the byte columns.",
      practice: ["Find A and a and check their bits.", "Encode CAT, decode its three bytes, then swap two bytes.", "Compare numeric 5 and text ‘5’, then try an Arabic character in UTF-8."],
      homework: { title: "Send a three-character message", minutes: 12, steps: ["Choose three ASCII characters. Find their decimal codes and binary bytes.", "Write only the bytes on a slip or in chat. Let a partner use the ASCII table to read them.", "Write a one-line comparison between ‘5’ in the message and numeric 5."],
        deliverable: "Three characters with their decimal values and bytes, the decoded message, and the comparison.", check: "Each ASCII byte starts with 0. The decoded message matches your chosen characters in order." },
    },
  },
  14: {
    title: "Follow a photo from the camera to a pixel grid",
    photos: [
      { asset: "digital-cat", alt: "A close-up photograph of a cat with visible eyes, fur and whiskers", detail: "Detail in the fur",
        prompt: "Choose an edge you could examine when you zoom in.", answer: "Try a whisker or the edge of an eye. The detail lets you compare blocks of nearby colours in the pixel sample.", point: [59, 64], ratio: "1051 / 1050" },
      { asset: "digital-camera", alt: "A digital camera photographed from the front", detail: "Camera lens",
        prompt: "Where does light enter before the camera captures a digital image?", answer: "The lens directs light toward the sensor. The camera or its software produces an image grid from the captured data.", point: [37, 67], ratio: "1198 / 1050" },
    ],
    theory: [
      grid(["Width", "4 columns"], ["Height", "3 rows"], ["Count", "4 × 3 = 12"]),
      compare(["Sample at 1×", "48 × 48"], ["Same sample at 6×", "48 × 48"]),
      compare(["Palette index", "10 → Gold"], ["RGB", "red · green · blue"]),
      sequence(["64 positions", "8 × 8"], ["2 bits each", "64 × 2 = 128"], ["Raw colour indexes", "128 ÷ 8 = 16 bytes"]),
      compare(["PNG export", "8 × 8 · lossless"], ["JPEG export", "8 × 8 · lossy"]),
    ],
    teaching: {
      goal: "Count pixels, explain colour codes, compute raw data and measure actual exported files separately.",
      materials: "Screen share with the photo sampler and the 8 × 8 painter. Both formats can be downloaded directly from the activity.",
      misconception: "Think that zoom increases the number of pixels or that pixel dimensions tell you exact file bytes.",
      check: "Ask learners to name the width and height of the sample at two zoom levels. Then compare actual export sizes.",
      ifUnsure: "Use a small four-by-three grid. Show one palette code per square and count the squares independently of file bytes.",
      example: { title: "Paint, count and export a small picture", explanation: "The painted grid has fixed dimensions. A raw formula estimates one representation; the exports use their own formats.", trace: ["Paint one pixel at row 2, column 3.", "Compute 64 × 2 bits for the four-colour classroom palette.", "Measure PNG and JPEG bytes for the same picture."] },
      selfCheck: { question: "Both exported photos are 8 × 8. Does the smaller file have fewer pixels?", answer: "Both have 64 positions. Compression and the file format can change the number of bytes." },
      challenge: "Compare a solid picture and a detailed pattern. Record which file size changed at fixed dimensions.",
    },
    online: {
      cue: "Look closer at a photo, paint a grid, and measure two files made from the same picture.",
      host: "Start with the photo preview, then turn on pixel zoom. Have learners predict what changes before comparing file sizes.",
      practice: ["Zoom the photo sample and read the dimensions at two levels.", "Paint a tiny picture and identify one pixel by its row, column and code.", "Export and compare PNG and JPEG. Check dimensions before reporting the size in bytes."],
      homework: { title: "Make a pixel postcard", minutes: 12, steps: ["Paint a postcard with the four-colour palette.", "Write the dimensions, total pixels and raw index size in bits and bytes.", "Record the PNG and JPEG byte counts. Explain why those values can differ."],
        deliverable: "A drawing or screenshot with dimensions, the raw calculation, and the two measured file sizes.", check: "Show the same drawing and dimensions for both exports. Keep file bytes separate from the raw palette calculation." },
    },
  },
  15: {
    title: "Find the processor that runs instructions",
    photos: [
      { asset: "digital-cpu", alt: "An Intel D4004 microprocessor with its markings and metal leads", detail: "CPU package",
        prompt: "Which part contains the circuit that can execute instructions?", answer: "The chip is inside the processor package. The leads connect it to other circuits.", point: [49, 49], ratio: "300 / 289" },
      { asset: "digital-board", alt: "Small computer board with multiple integrated components", detail: "Main processor area",
        prompt: "Why does a processor sit on a board with other parts?", answer: "It needs connections to power, storage, memory and input or output devices. Boards join those parts together.", point: [53, 46], ratio: "1322 / 1050" },
    ],
    theory: [
      sequence(["Algorithm", "Decide what to do"], ["Source code", "Write it in a language"], ["Run", "See the result"]),
      compare(["Block form", "say Hello"], ["Python example", "print('Hello')"]),
      sequence(["Source code", "Human-readable rules"], ["Implementation", "Translates or helps run code"], ["Processor", "Machine instructions"]),
      grid(["00", "WAIT"], ["01", "MOVE"], ["10", "BEEP"], ["11", "TURN RIGHT"]),
      compare(["01 then 11", "Move east, then face south"], ["11 then 01", "Face south, then move south"]),
    ],
    teaching: {
      goal: "Connect source code to machine execution, then predict and test a program in a toy instruction set.",
      materials: "The toy processor and its instruction table. The program can be assembled with buttons or typed as pairs.",
      misconception: "Assume that our two-bit codes are built into all computers.",
      check: "Read one instruction aloud. Ask learners to point to the next code and the result it should produce.",
      ifUnsure: "Give one learner the direction arrow and a second the command table. Have them interpret a single pair at a time.",
      example: { title: "Program the classroom machine", explanation: "A simple processor can read an operation, decode it with its own rules, and execute it before reading the next one.", trace: ["Start on row 3, column 2, facing east.", "Run 01 01 10. Move to column 3, move to column 4, and beep.", "Compare 01 11 and 11 01 from the same starting square."] },
      selfCheck: { question: "Why does 11 01 finish differently from 01 11?", answer: "Turning first changes which way the robot moves. Moving first uses the original direction." },
      challenge: "Build a four-command sequence that turns right, moves once, and beeps twice. Predict the final position and beep count.",
    },
    online: {
      cue: "Make a plan, encode the commands and watch the processor execute them one by one.",
      host: "Keep the program, command table and robot grid visible. Ask learners which instruction is next before pressing Step.",
      practice: ["Trace 01 01 10 and compare with your prediction.", "Run 01 11 and 11 01 from the same start.", "Build a different route and test its final position and beep count."],
      homework: { title: "Program a tiny robot route", minutes: 14, steps: ["Draw a 5 × 5 grid. Mark a start at row 3, column 2, facing east.", "Plan three or four commands including a turn. Write their two-bit codes and predict the final position.", "Run the program in the browser. If the result differs, identify the first instruction that behaves differently from your plan."],
        deliverable: "Your plan, code, predicted square and observed square.", check: "Both runs start from the same square. Explain what your turning instruction changed." },
    },
  },
};
