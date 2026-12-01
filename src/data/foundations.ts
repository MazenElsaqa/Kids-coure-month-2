import type { ModelStep } from "./course/spec";

export const foundationsPath = "/units/first-computer";
export const foundationsTitle = "Computer Foundations";

type Topic = {
  title: string;
  slide: string;
  notes: string;
  example: string;
  picture?: string;
  diagram?: string[];
};

export type Question = readonly [prompt: string, choices: readonly string[], answer: number, feedback: string, hint?: string];

export type FoundationLesson = {
  slug: string;
  title: string;
  summary: string;
  opening: string;
  topics: Topic[];
  watch: { title: string; before: string; after: string; alternative: string };
  practice: string[];
  exit: string;
  quiz: Question[];
  lab: "hardware" | "controls" | "software" | "io" | "desktop" | "save" | "manage" | "memory" | "browser" | "mission" | "course";
  course?: {
    model: ModelStep[];
    widget?: "bits" | "binary" | "ascii" | "pixels" | "packets" | "flowchart" | "sequence";
    diagram: string;
    screenshot?: string;
    code?: string;
    tool?: "Scratch" | "Python";
  };
};

const topic = (title: string, slide: string, notes: string, example: string, visual: string | string[]): Topic => ({
  title, slide, notes, example, ...(typeof visual === "string" ? { picture: visual } : { diagram: visual }),
});

export const foundationLessons: FoundationLesson[] = [
  {
    slug: "hardware",
    title: "Computer Hardware",
    summary: "Find the parts of a real computer and explain what each one does.",
    opening: "Point to something you can touch on a computer. What job does it do?",
    lab: "hardware",
    topics: [
      topic("Hardware is the physical equipment", "Hardware is the set of physical parts that make a computer work.", "A laptop includes a screen, keyboard and trackpad in its case. A desktop setup often uses a separate monitor, keyboard and mouse connected to the computer. A monitor by itself usually shows information from another device.", "Point to the ports and power button on the tower. Then point to a laptop with these parts in one case.", "unit1-tower"),
      topic("Keyboard and pointing devices", "Keys send actions. A mouse or trackpad controls the pointer.", "A key press can enter a letter, move the cursor or carry out a command. A mouse sends movement and button actions. A trackpad uses finger movements and taps to send similar actions. Their job depends on the application receiving the action.", "Look for the built-in keyboard and trackpad on the laptop. On a tower setup these controls can be separate.", "laptop"),
      topic("Screen and speakers", "A screen shows information. Speakers turn a signal into sound.", "A screen can show text, pictures, video or the pointer. Speakers and headphones play audio. A laptop may have both a screen and speakers built in, while a desktop may use separate equipment.", "Choose a screen when you need to show an image, and speakers if the group needs to hear the sound.", ["Computer sends video → display shows a picture", "Computer sends audio → speaker makes sound"]),
      topic("Camera and microphone", "A camera captures light as images. A microphone captures sound.", "A webcam supplies pictures or video to a program. A microphone supplies audio. An app may use these for different tasks, and the device settings can control access.", "A recording app can use a microphone to record a story without opening a camera.", ["Light → camera → image data", "Sound → microphone → sound data"]),
      topic("Parts inside the case", "The CPU, RAM and storage do different jobs inside the computer.", "The CPU carries out instructions. RAM is temporary working space. Storage keeps saved files even when the computer is off. A circuit board lets components connect to one another. The usual position and appearance of the parts vary across models.", "The picture shows a board with connections. A CPU or a memory module can connect to a board like this.", "board"),
      topic("Power and safe handling", "Use the system's Shut down command when the class is finished.", "Save important work first. Shut down through the device menu so apps and the operating system can close their work. Handle cables gently and ask the teacher before opening a case or disconnecting equipment.", "Point to where you would shut down the device without disconnecting its power cable.", ["Save your work", "Choose Shut down", "Wait for the device to finish"]),
    ],
    watch: { title: "Spot the computer parts", before: "Look for one piece of hardware you touch and one inside the case.", after: "Name both parts and describe a job for each.", alternative: "Use the tower and motherboard photos and ask learners to point to the parts." },
    practice: ["On the classroom device, find the screen, keyboard and mouse or trackpad.", "Choose one part for entering a letter and another for showing the result.", "Point to where to save before a normal shut down."],
    exit: "Choose an unfamiliar device from the photos. Name it and tell someone what it does.",
    quiz: [
      ["Which item is hardware?", ["A web page", "A keyboard", "A drawing app"], 1, "A keyboard is a physical part you can touch."],
      ["Which part can show the letter you typed?", ["Microphone", "Mouse", "Monitor"], 2, "A monitor displays text and pictures."],
      ["Which device would capture your reading voice?", ["Microphone", "Headphones", "Monitor"], 0, "A microphone captures incoming sound."],
      ["Which part keeps saved files after shutdown?", ["RAM", "Storage", "The pointer"], 1, "Storage keeps saved files when power is off."],
      ["Your drawing is still open when class ends. What comes first?", ["Pull the power cable", "Save your work", "Unplug the mouse"], 1, "Save first, then shut down through the system menu."],
    ],
  },
  {
    slug: "pointer-and-keyboard",
    title: "Mouse, Trackpad & Keyboard",
    summary: "Control a pointer, focus a text box, and use keys to edit your work.",
    opening: "Why might pressing a key do nothing in a writing box?",
    lab: "controls",
    topics: [
      topic("Pointer, click and double-click", "A single click usually selects or activates. Double-clicking can open an item.", "A pointer marks a place on screen. Click a button once to activate it. In many file managers, one click selects an item and a double-click opens it. Settings and apps can change the behaviour.", "Click a toolbar button once; try double-clicking a practice file where your device uses it.", "mouse"),
      topic("Drag and scroll", "Drag moves an item or selects a range. Scroll moves your view.", "For a drag, press and hold the pointer button, move, then release. Scrolling lets you read content outside the part you can currently see. A mouse wheel and a trackpad gesture can both scroll.", "Scroll down a long page. The paragraphs stay in the same order while your view changes.", "trackpad"),
      topic("The pointer and text cursor", "Focus a writing box. The text cursor marks where typing will appear.", "Click inside a writing area or reach it with Tab. The flashing text cursor is separate from the pointer. Arrow keys can move the text cursor within your work.", "In the word PLANET, click between A and N. Type a letter and check where it appears.", ["Point at the box", "Click to focus", "Type at the text cursor"]),
      topic("Keys with different jobs", "Space inserts a gap. Backspace removes the character before the cursor.", "Shift can make a capital when held with a letter. Enter commonly starts a new line in a document; it can confirm a choice in other apps. The current focus and application determine what a key does.", "Type Planet. Use Backspace to replace the final letter, then use Enter to start a new line.", "keyboard"),
      topic("Selecting and editing", "Select text before replacing or copying it.", "Dragging across text can select a range. Typing while it is selected generally replaces the selection. Undo can reverse a recent edit. Practise with text you can safely change.", "In 'blue planet', select 'blue' and replace it with 'red'.", ["Select blue", "Type red", "Read red planet"]),
    ],
    watch: { title: "Watch the pointer and cursor", before: "Look for one click, one drag and one use of Backspace.", after: "Which action moved an item? Which action edited text?", alternative: "Demonstrate the three actions directly in a classroom writing app." },
    practice: ["Fix the title Orbit Mseum in the activity. Add the missing letter at the caret and use Enter to start a second line.", "Open your classroom writing app. Write Orbit Museum and a fictional exhibit fact on separate lines, then deliberately correct one letter with Backspace.", "Select one word and replace it. Move the pointer away and explain why typing still goes to the caret."],
    exit: "Show the difference between dragging an item and scrolling down a page.",
    quiz: [
      ["Which action lets you move an item while holding it?", ["Scroll", "Drag", "Type"], 1, "You hold the button as you move, then release at the new location."],
      ["Where will a typed letter appear?", ["At the text cursor", "At the clock", "At the mouse wheel"], 0, "The text cursor marks the insertion point."],
      ["Which key removes the character immediately before the text cursor?", ["Shift", "Space", "Backspace"], 2, "Backspace removes the character on the previous side in left-to-right text."],
      ["What does scrolling usually change?", ["The name of the page", "The part of the page you can see", "The text you typed"], 1, "Scrolling moves the view through the content."],
      ["What happens if you type while a word is selected?", ["The word is usually replaced", "The computer shuts down", "The file moves folders"], 0, "Typing generally replaces the selected text in an editor."],
    ],
  },
  {
    slug: "software-and-applications",
    title: "Software, Operating Systems & Apps",
    summary: "Separate the equipment, the operating system, the app and the work you create.",
    opening: "The same laptop can draw a picture and write a story. What changes?",
    lab: "software",
    topics: [
      topic("Software is made of programs", "Hardware is equipment. Software is the programs and instructions it can run.", "Your computer runs different software on the same equipment. Programs give the computer precise instructions. A web browser, a calculator and a painting app are all examples of software.", "A keyboard is hardware. A calculator app is software. The number you type is data.", ["Equipment · keyboard", "Instructions · calculator app", "Data · a number you type"]),
      topic("The operating system", "The operating system manages the device and supports the apps you use.", "An operating system helps run apps, manage files and work with hardware such as the screen and keyboard. Windows, macOS and Linux are examples. Buttons and menus can look different on each one.", "When you switch from a browser to a drawing app, the operating system helps both run on the same computer.", ["Computer hardware", "Operating system", "Apps you use"]),
      topic("An app has a purpose", "Choose an app based on the job you want to do.", "A drawing app is designed to make or edit images. A word processor helps manage written text. A browser opens web pages. One tool can do more than one job, but its controls and features may suit some better.", "To write a story with paragraphs, choose a writing app. To paint a poster, choose a drawing app.", ["Write a story → Writer", "Draw a poster → Drawing app", "Open a website → Browser"]),
      topic("A file is work an app can open", "The app is the tool. A document, picture or project is work.", "The same app can open many files. Closing a document does not uninstall the app. Some files can be opened by more than one app, depending on their format and the apps available.", "Close a file called Plan.txt. Open Notes.txt using the same writing app.", ["Writing app", "Plan.txt", "Notes.txt"]),
      topic("Programs respond to actions", "The same control can do something different in another app.", "Pressing Enter in a document commonly adds a new line. In a calculator with a calculation ready, Enter may display the result. Software controls how the event is interpreted.", "Try the same key in two apps and describe each result.", ["Enter in Writer → a new line", "Enter in Calculator → a result"]),
    ],
    watch: { title: "Watch one computer use two apps", before: "Notice which parts of the device stay the same.", after: "Name the apps and give one task for each.", alternative: "Switch between a writing app and the calculator live." },
    practice: ["Open one writing app and one calculator on your device.", "Use the calculator for 7 + 3 and write the answer in the writing app.", "Explain which part of the experience is hardware, which is software, and which part is your information."],
    exit: "Name an app, name a file it can open, and give a difference between the two.",
    quiz: [
      ["Which item is software?", ["A trackpad", "A drawing app", "A speaker"], 1, "A drawing app is a program."],
      ["What helps the computer manage hardware and run apps?", ["A saved photo", "The desk", "The operating system"], 2, "The operating system manages system resources and supports apps."],
      ["Which app best fits a long story?", ["A word processor", "The calculator", "A clock"], 0, "A word processor handles paragraphs and editing."],
      ["You close Plan.txt. What still exists?", ["Only the mouse", "The app and the saved file", "Only the app with every file erased"], 1, "Closing the document does not delete the saved file or uninstall the app."],
      ["Why can Enter do different things in two apps?", ["The key changes physically", "The monitor decides", "The apps have different instructions"], 2, "Each app decides what to do with the event."],
    ],
  },
  {
    slug: "input-processing-output",
    title: "Input, Processing & Output",
    summary: "Compare real devices and follow information from an action to a result.",
    opening: "You press Enter and something changes. Which part sent the action, and which part showed the result?",
    lab: "io",
    topics: [
      topic("Input, processing and output", "Input goes in. Processing uses it. Output is the result sent out.", "Input can be a key action, a sound or a camera image. Processing is what the computer does with it using instructions. Output can be visible, audible or printed. Those words describe roles in a task.", "Press a key → a writing app identifies what to insert → the screen shows a letter.", ["Input · key action", "Processing · app uses instructions", "Output · letter on screen"]),
      topic("Keyboards, mice and trackpads", "Keys, clicks and pointer movements are inputs.", "A keyboard supplies key actions. A mouse and a trackpad supply movement and clicks. The device sends information to the computer. The running program decides what those actions mean.", "Choose the mouse to select a file, then choose the keyboard to type its new name.", ["Pointer movement → select a file", "Keyboard action → type a new name"]),
      topic("Microphones, webcams and controllers", "A microphone captures sound. A webcam captures video. A controller sends game actions.", "A microphone responds to changing air pressure. A webcam supplies images from light. A controller sends button or stick movements. All three give information to an app or game to act on.", "A webcam sends your picture to a call. A microphone sends your voice to the same app.", ["Camera → moving pictures", "Microphone → speech", "Controller → stick movement"]),
      topic("Scanners and paper input", "A scanner captures an image of a page and sends it to the computer.", "Scanning takes something from paper into the computer as data. A print function goes in the other direction. An all-in-one device may do both jobs, so classify its action in the current task.", "Scan a drawing to edit it on screen. Print the edited drawing to make a paper copy.", ["Scan · paper to computer", "Print · computer to paper"]),
      topic("Screens, headphones, speakers and printers", "Output can be a display, a sound or a paper copy.", "A monitor presents images and text. Speakers and headphones present sound. A printer makes a paper output. Some devices contain extra features, so pay attention to the particular feature you are using.", "A computer can send the same audio to built-in speakers or to headphones.", ["Monitor · visual output", "Headphones · audio output", "Printer · paper output"]),
      topic("Some devices do both jobs", "A touchscreen displays information and detects touch.", "In a touchscreen, the display produces output and the touch-sensing part receives input. A headset with a microphone combines audio output and audio input. Some game controllers can also give vibration feedback.", "Tap an onscreen button and watch the page change. Touch is input and the image is output.", ["Finger → touch sensor → computer", "Computer → display → eyes"]),
      topic("The same input can produce another output", "The program's instructions affect the result.", "Pressing Enter in a writing app can insert a line break. In a calculator with 7 + 3 ready, Enter may calculate 10. The keyboard sends an action in both cases. The active program carries out different instructions.", "Predict both outputs before running the step-through example.", ["Same input · Enter", "Writer · start a line", "Calculator · show 10"]),
    ],
    watch: { title: "Watch information travel through a device", before: "Look for a device that sends something in and a device that sends a result out.", after: "Name the information that went in, what the program did, and the result.", alternative: "Walk through keyboard → calculator → display in the visual lab." },
    practice: ["Classify each device photo by the job described. Include examples that do both jobs.", "Use Enter in a writing app and in a calculator with a sum ready. Predict the result in each.", "Draw an Input → Processing → Output diagram for a voice recorder or an app that plays music."],
    exit: "You press Play and hear music in headphones. What was the input, and what was the output device?",
    quiz: [
      ["Which direction does a key press travel?", ["Into the computer", "Out to the speakers", "Onto a printed page"], 0, "A key action comes into the computer as input."],
      ["Which device captures a face during a video call?", ["Monitor", "Webcam", "Printer"], 1, "A webcam supplies images to the call."],
      ["Which device starts with a paper picture and supplies a digital image?", ["Headphones", "Monitor", "Scanner"], 2, "A scanner captures the paper as digital input."],
      ["Which action is processing?", ["Pressing Enter", "Calculating 7 + 3", "Showing 10 on screen"], 1, "Carrying out the calculation is the processing step."],
      ["Why is a touchscreen both input and output?", ["It detects touch and displays pictures", "It stores books", "It only detects touch"], 0, "Touch sensing is input, and the visible display is output."],
      ["A controller button tells a game to jump. What role is the controller playing now?", ["Storage", "Input", "Printed output"], 1, "The button supplies an action to the game."],
      ["What device makes a paper output?", ["Mouse", "Microphone", "Printer"], 2, "Printing sends a result out onto paper."],
    ],
  },
  {
    slug: "desktop-taskbar-windows",
    title: "Desktop, Taskbar & Windows",
    summary: "Keep two apps open, switch between them, and understand the window controls.",
    opening: "A window vanished after you pressed a button. How could you find it again?",
    lab: "desktop",
    topics: [
      topic("The desktop workspace", "The desktop is the main workspace where apps and windows appear.", "A desktop can show a background, shortcuts and open windows. It can also refer to a style of physical computer, so use the sentence to know which meaning fits. Tablet layouts may have a home screen instead.", "Point to a window, its icon and the area behind it.", ["Desktop · workspace behind windows", "Icon · an item you can open"]),
      topic("Icons and launching apps", "An icon helps you find an app, file or shortcut.", "The icon's label tells you which item it represents. The app menu or search can help you open programs that do not have a desktop shortcut.", "Search for Calculator, open it and look for its icon on the taskbar or dock.", ["Open app menu", "Find Calculator", "Launch the app"]),
      topic("Taskbar or dock", "The taskbar or dock helps you reach apps and switch between windows.", "Many systems show open or pinned apps in a bar. Some taskbars use an underline or dot to show an app is running. The exact markers and position depend on the operating system.", "Minimize the writing app. Choose its running icon to return to the same document.", ["Writer is visible", "Minimize · Writer is still running", "Choose Writer on the taskbar"]),
      topic("Minimize, maximize and close", "Minimize hides. Maximize expands. Close ends the window.", "A minimized window can usually be restored. A maximized window fills the usable screen, and can often be returned to its prior size. Closing a document may prompt you to save changed work.", "Use the three controls on a practice window and describe the difference.", ["Minimize → hide", "Maximize → expand", "Close → end window"]),
      topic("Focus, windows and tabs", "The active window or selected field receives your action.", "A window belongs to an app. A browser tab is a page inside a browser window. Choosing another tab changes the visible page, while choosing an app from the taskbar changes the active app.", "Keep two browser tabs open and switch to a writing app, then return to the same tab.", ["Desktop", "Browser window", "One selected tab"]),
    ],
    watch: { title: "Follow a window to the taskbar", before: "Notice which control the presenter clicks first.", after: "How can you get the same window back?", alternative: "Minimize and restore the actual writing app on the classroom device." },
    practice: ["Open a writing app and a calculator. Type a short line in the writing app.", "Minimize the writing app, then restore it. Compare the restored text with what you typed.", "Switch apps twice and explain which one is active. Maximize and restore one window."],
    exit: "Switch away from a window without closing it, then bring it back yourself.",
    quiz: [
      ["Which control hides a window while keeping the app open?", ["Close", "Delete", "Minimize"], 2, "Minimize hides the window until you restore it."],
      ["Where do you often switch to a running app?", ["The taskbar or dock", "Inside the keyboard", "The printer tray"], 0, "The taskbar or dock commonly shows running apps."],
      ["Which control expands a window to the usable screen?", ["Rename", "Maximize", "New tab"], 1, "Maximize expands the window."],
      ["A tab is open inside what?", ["A mouse", "A folder on paper", "A browser window"], 2, "A browser window can hold more than one tab."],
      ["What might happen if you close a changed document?", ["The app may ask you to save", "The keyboard unplugs", "All other apps must close"], 0, "Closing can prompt you to save unsaved work."],
    ],
  },
  {
    slug: "files-folders-paths",
    title: "File System · Files, Folders & Paths",
    summary: "Create, name and save work, then find it using the folder path.",
    opening: "Two folders have a file called Planet.png. How do you choose the one you made?",
    lab: "save",
    topics: [
      topic("What the file manager shows", "A file holds saved information. A folder groups files and other folders.", "A file manager helps you browse the things stored on a device. The file system keeps track of files and where they live. Folders can hold other folders, working like a tree with branches.", "Open Pictures, then a folder inside it named Space.", "files-ui"),
      topic("A path tells you the location", "Read a path from the broader location toward the file.", "The name Planet.png tells which file you want; the folder path tells where to look. Two folders can each contain a file with the same name. File managers often show the current folder in an address or breadcrumb bar.", "My Projects → Pictures → Planet.png means Planet.png is inside Pictures, which is inside My Projects.", ["My Projects", "Pictures", "Planet.png"]),
      topic("Names and extensions", "Choose a clear name. The extension gives a clue about the file format.", "In Planet.png, Planet is the name part and .png is the extension. The system may hide known extensions from view. Renaming a file ending does not convert its contents to a different format.", "Planet.png can hold a picture, and Notes.txt can hold plain text.", ["Planet + .png", "Notes + .txt"]),
      topic("Save creates a version you can reopen", "Name the file and check which folder you are saving to.", "An app can have a document open before a file has been saved. Save creates or updates a saved file. Save As or Save a Copy may let you choose another name or location; exact labels depend on the app.", "Save Planet.png inside Pictures, close the app and open the file through the file manager.", ["Choose Save", "Check folder and name", "Open the saved file"]),
      topic("Files and apps work together", "An app opens a file that it understands.", "A file icon can show which app normally opens it. You can often use Open with to choose another compatible app. Moving a saved file changes its address; it does not change what app can read the format.", "A drawing app and an image viewer may both open the same PNG.", ["Drawing app → edit the image", "Image viewer → read the same file"]),
    ],
    watch: { title: "Follow a file into its folder", before: "Look at the folder name before the presenter clicks Save.", after: "Say the path to the newly saved file.", alternative: "Save a sample file in the model and reopen it from My Projects." },
    practice: ["Find the exhibition Map.txt in the model by reading its breadcrumb, then compare it with the copy in Downloads.", "In your classroom file manager, create My Projects → Maps → Archive. Save a short note called Index.txt in Archive.", "Close the editor. Find Index.txt from its folder path, reopen it, and check that it still contains your note."],
    exit: "Say the name and location of your file, then find it with the app closed.",
    quiz: [
      ["Which one is a file?", ["Pictures", "Planet.png", "The taskbar"], 1, "Planet.png is a named image file."],
      ["What does a path tell you?", ["Where to look for a file", "How loud the speaker is", "Which key you pressed"], 0, "A path shows the folders leading to an item."],
      ["Which name would help you find a drawing later?", ["thing", "item", "BluePlanet.png"], 2, "A descriptive name helps identify the contents."],
      ["Does changing .png to .txt convert the image into text?", ["Yes", "No", "Only when fully charged"], 1, "Renaming the extension leaves the file contents as they were."],
      ["How can you check you really saved to Pictures?", ["Close without looking", "Find and reopen the file in Pictures", "Move the pointer"], 1, "Finding and reopening the file checks the name, location and saved contents."],
    ],
  },
  {
    slug: "manage-files",
    title: "Copy, Move, Rename & Restore",
    summary: "Predict where a file will be after each action and check the result.",
    opening: "Your partner needs the original picture where it is. How can you use it in your project too?",
    lab: "manage",
    topics: [
      topic("Copy · an extra file", "Copy leaves the original in place and creates a second file at the destination.", "Select the file, choose Copy, open the destination and choose Paste. For this example, choose a different folder with no existing file of the same name. There are two separate files afterward.", "Copy Guide.txt from Downloads into My Projects, then check both folders.", ["Downloads · Guide.txt", "Copy and paste", "Both folders have a file"]),
      topic("Move · a new location", "Move changes where a file is stored.", "The file leaves its starting folder and appears in the destination. In many file managers Cut followed by Paste performs a move. Moving to a folder where a file with that name is already present may trigger a prompt.", "Move a completed drawing from Downloads into My Projects and check that it left Downloads.", ["Downloads · Guide.txt", "Move", "My Projects · Guide.txt"]),
      topic("Rename and search", "Rename changes the file's name. Search can help you find it.", "A descriptive name helps you recognize the version. Rename does not create another file. Search from the correct folder or drive to include the expected location.", "Rename a practice copy Guide-draft.txt, then search for it by name.", ["Old file name → new file name", "Same folder and contents"]),
      topic("Delete and restore", "Some deleted items can be restored from the Trash or Recycle Bin.", "Many local deletes go to the Trash or Recycle Bin first. Restore usually returns the item to its original folder. Some devices and locations delete immediately, so practise only on supplied copies and follow your teacher's instructions.", "Delete your practice copy and restore it, then check the original folder.", ["Practice folder", "Trash or Recycle Bin", "Restore to original folder"]),
      topic("Check after every operation", "Look in both folders. Check the file name and the number of copies.", "Dragging can copy or move depending on the system and destination. The written commands make the intention clearer. Verify the result rather than assuming a drag did what you wanted.", "If the original must stay, choose Copy explicitly and check that both files exist.", ["Predict", "Perform the action", "Check both folders"]),
    ],
    watch: { title: "Watch Copy and Move from the same start", before: "Keep your eye on the starting folder.", after: "Which action left an original behind?", alternative: "Run both actions using Reset in the file model." },
    practice: ["Copy a supplied practice file into My Projects and check both folders.", "Move a different practice file, then rename it and search for the new name.", "With the teacher's folder ready, delete and restore a disposable practice copy."],
    exit: "Choose Copy or Move for a new situation and predict which folders will contain the file.",
    quiz: [
      ["Which action leaves a file in both folders?", ["Move", "Copy and paste", "Rename"], 1, "Copy and paste leaves the original and creates another file."],
      ["What happens to the original folder after you move its only file?", ["It still has two files", "It loses its name", "The file is no longer there"], 2, "A move changes where that file lives."],
      ["Does Rename normally produce a second file?", ["No", "Yes", "Only if it is a picture"], 0, "Renaming changes the selected file's name."],
      ["Where do you check for a recently deleted local practice file?", ["The browser address bar", "Trash or Recycle Bin", "The microphone"], 1, "Many local deletes go there before permanent removal."],
      ["A partner needs the original in Downloads. What should you do?", ["Move it", "Delete it", "Copy it"], 2, "Copy gives you a second file while preserving the original."],
    ],
  },
  {
    slug: "cpu-ram-storage",
    title: "CPU, RAM & Storage",
    summary: "Follow an instruction, compare working memory and storage, and recover the saved version.",
    opening: "You edited a saved picture and closed it. Which version should come back?",
    lab: "memory",
    topics: [
      topic("CPU · carries out instructions", "The processor carries out the instructions a program needs to run.", "The CPU can perform calculations, compare values and control what happens next, with other components helping. A CPU chip may be under a cooler and not visible in a photograph of an assembled computer.", "A calculator app asks the computer to add 7 and 3, then displays 10.", "unit1-processor"),
      topic("RAM · temporary working space", "RAM holds information programs are using while they run.", "Programs and current work can be held in working memory so the computer can reach them quickly. Ordinary RAM does not keep that information after power is switched off. Opening a file typically starts with the saved contents from storage.", "Think of RAM as workspace for an open drawing, with the saved file stored separately.", "ram"),
      topic("Storage · keeps saved files", "An SSD or hard drive can keep saved files without power.", "Apps and data may be stored on a device. A removable drive or an online service can also store files. Storage capacity describes how much information fits. Storage and RAM have different jobs even when both are measured in bytes.", "After shutdown, a saved photo can still be on the SSD when you turn the computer on again.", "ssd"),
      topic("Open, edit and save", "Saving updates a saved version. Editing changes the work in progress.", "If you save blue, edit it to pink and close without saving, reopening normally shows blue. If you save pink first, pink can reopen. Some apps automatically save, and others ask before closing.", "Predict the result in both cases, then use the practice file to test it.", ["Storage · blue saved", "RAM · pink edit", "Save to keep pink"]),
      topic("One task, several parts", "A computer task can use input, a processor, RAM, storage and output.", "The mouse supplies an action. The processor follows the app's instructions. Active work is held in RAM. Saving writes a version to storage. The screen displays the result throughout the task.", "Track each part when you open a drawing, change its colour, save it and see the new colour.", ["Open", "Process and edit", "Save", "Display the result"]),
    ],
    watch: { title: "Find the working and saved versions", before: "Watch when the presenter clicks Save.", after: "Which changes should survive a normal close and reopen?", alternative: "Use the restart lab, and track the score in RAM and storage separately." },
    practice: ["Open score 10 into RAM. Process one Add 1 instruction and predict the result of a simulated restart before Save.", "Repeat and save the new score before restarting. Reopen it and verify the difference.", "Draw two labelled traces on paper. Mark the value in RAM before each restart and the value on storage afterward."],
    exit: "Tell a partner what RAM does and why we still need storage.",
    quiz: [
      ["Which part carries out instructions?", ["CPU", "SSD", "Mouse wheel"], 0, "The CPU carries out program instructions."],
      ["Where is active work held temporarily?", ["A printed page", "RAM", "The keyboard"], 1, "RAM holds data in use while a program runs."],
      ["Which part can keep a saved file after shutdown?", ["RAM", "The pointer", "SSD"], 2, "An SSD stores data without needing continuous power."],
      ["Save blue, change to pink, discard the edit. What reopens?", ["Pink", "Blue", "Both colours"], 1, "The saved version stayed blue."],
      ["Why could reopening show pink without a manual Save?", ["The app may autosave", "RAM is the same as storage", "The keyboard remembers the colour"], 0, "An autosave feature can write a saved version automatically."],
    ],
  },
  {
    slug: "browser-downloads",
    title: "Browser, Tabs & Downloads",
    summary: "Open trusted pages, switch tabs and find a file downloaded to your device.",
    opening: "You downloaded a picture. Is it still inside the tab, or can you find a copy on your device?",
    lab: "browser",
    topics: [
      topic("Browser, site and page", "A browser is the app. A site can contain many web pages.", "A web page is a resource you open in a browser. Related pages can form a website. A browser opens and displays them. An address in the address bar can lead straight to a particular page.", "Keep this lesson open and open the teacher's page in another tab.", ["Browser · the application", "Website · the collection", "Tab · one visible page at a time"]),
      topic("Tabs and the address bar", "A tab holds a page inside a browser window.", "The selected tab is the page you are looking at. Switching tabs usually keeps both pages available. The address bar shows the current page address. Keep the teacher's link visible as you check where you are.", "Use two tabs to switch between a lesson and its picture without closing either.", ["Select the resource tab", "Check that tab’s address", "Return to the lesson tab"]),
      topic("Download and upload", "Download brings a copy to your device. Upload sends a copy to a service.", "When you download, the browser can show the file in a download list. The saved file is in a folder, often Downloads. An upload can share or submit work; use only the destination your teacher tells you to use.", "Get a picture from the lesson. You are downloading it, even before you open it.", ["Website", "Download → your device", "Upload → approved service"]),
      topic("Find and organize a download", "Check the name and location, then move the file if needed.", "The browser can show a file's location from the download list. In the file manager, moving a file to a project folder changes where you open it next time. The original online resource stays online.", "Download a teacher-provided image, then move the local copy to My Projects.", ["Download list", "Downloads", "My Projects"]),
      topic("Check before opening or sharing", "Pause when a link or file is unexpected.", "Look at the source and ask the teacher if you were not expecting the download. The icon and extension can provide clues, but they cannot prove a file is safe. Avoid entering personal information or uploading class files without permission.", "If an unfamiliar page asks to send your class photo, stop and ask first.", ["Check the source", "Check the file", "Ask before opening or sharing"]),
    ],
    watch: { title: "Follow a download into its folder", before: "Notice what the browser shows after the download.", after: "Point to the actual file in its folder.", alternative: "Use the Downloads panel in the practice browser." },
    practice: ["Open the resource tab in the activity and check the expected address and filename.", "Download the actual MoonObserverCard.webp from the activity. Find it using your browser’s downloads list or file manager.", "Move the local copy into My Projects and open it there. Close the resource tab and confirm the file still opens."],
    exit: "Explain the route from clicking the download link to opening the saved file in its new folder.",
    quiz: [
      ["Which app opens web pages?", ["A file folder", "A browser", "A speaker"], 1, "The browser is the application used to view webpages."],
      ["What does switching tabs change?", ["The page you are viewing", "Where files are stored", "The computer's hardware"], 0, "Switching changes the visible page inside the browser."],
      ["A file comes from a website to your device. What happened?", ["Upload", "Rename", "Download"], 2, "Downloading brings a copy to the device."],
      ["Where might a downloaded file be saved?", ["The Downloads folder", "The keyboard", "Inside the tab icon"], 0, "Many browsers save local downloads there by default."],
      ["An unexpected page asks you to upload a class photo. What next?", ["Upload it", "Check with the teacher", "Rename it and upload it"], 1, "Ask before sharing work or personal information."],
    ],
  },
  {
    slug: "computer-skills-lab",
    title: "Computer Skills Lab",
    summary: "Complete a real computer mission and explain what happened at each step.",
    opening: "Can you make something, save it, close it, and find it again with only a goal card?",
    lab: "mission",
    topics: [
      topic("Choose the hardware and app", "Pick the controls and app that match the job.", "Use the pointer to choose an application, and the keyboard or pointer for the work itself. A word processor is a good choice for a short note. A drawing app is a good choice for an illustration.", "Write a museum title and a fact about a fictional exhibit.", ["Goal", "Choose a tool", "Create your work"]),
      topic("Plan the place before saving", "A name and folder make a saved file easy to find.", "Create a folder where the teacher can check your work. Choose a specific file name. Read the path before you close the app. A second name may help keep a draft and a finished version separate.", "Save ExhibitionLabel.txt under My Projects → Museum Mission.", ["My Projects", "Museum Mission", "ExhibitionLabel.txt"]),
      topic("Verify the saved version", "Close the app, use the file manager, and reopen the saved work.", "Checking from the file manager proves you know where the file is. Reopen it and compare the visible result with your prediction. If you find the wrong version, check the folder and file name first.", "Find the saved museum label even if you later changed the open draft without saving.", ["Close", "Find by path", "Reopen and compare"]),
      topic("Explain the computer's jobs", "Name the input, the processing and the output you used.", "Your pointer or keys provided input. The app and computer followed instructions to edit the drawing. The screen showed the output. Saving kept a version on storage that you could reopen later.", "Describe what happens when you type a fact and see it appear in an editor.", ["Keyboard supplies input", "Editor updates the text", "Display shows the result"]),
      topic("Fix one problem at a time", "Say what you expected and check the first place things differ.", "Check the focused app if keys do not change your work. If a file is missing, check the folder and name. After one change, repeat the same check to learn which action helped.", "If the label is missing from Museum Mission, check your path and search for ExhibitionLabel.txt.", ["Expected result", "Check one cause", "Try again"]),
    ],
    watch: { title: "Watch a complete save-and-find mission", before: "Write down one action you could do independently.", after: "Retell the steps without looking at the screen.", alternative: "Show the goal only, then let a pupil demonstrate the steps." },
    practice: ["Write a fictional museum title and one fact in the mission editor. Save ExhibitionLabel.txt, close the editor, then use the file manager to reopen it.", "Repeat on your classroom computer in a text editor. Use My Projects → Museum Mission → ExhibitionLabel.txt as your path. Let a partner verify the saved label from that folder.", "Explain one input, one processing action and one output from your mission. Show the document and path as evidence."],
    exit: "Demonstrate the workflow on the actual device. Then explain one problem you could fix yourself.",
    quiz: [
      ["Which tool opens saved folders?", ["File manager", "Calculator", "Headphones"], 0, "The file manager lets you browse saved items."],
      ["You must keep a draft and make a second file. What helps?", ["Close", "Copy or Save a Copy", "Minimize"], 1, "A copy keeps the original in place."],
      ["The app works out which colour to display. What is that?", ["Input", "A folder", "Processing"], 2, "Following the instructions to decide the colour is processing."],
      ["Which first check is useful if you cannot find ExhibitionLabel.txt?", ["Check the saved path and file name", "Pull the power cable", "Delete the folder"], 0, "Verify the location and name before changing anything."],
      ["What is the strongest proof you can find saved work?", ["Remember the file used to be open", "Reopen it independently from the requested folder", "Name the screen"], 1, "The actual save-and-reopen task shows where the work is stored."],
    ],
  },
];

export const previousFoundationSlugs: Record<string, string> = {
  "meet-your-computer": "hardware",
  "mouse-keyboard-desktop": "desktop-taskbar-windows",
  "files-folders-saving": "files-folders-paths",
  "browser-downloads-projects": "browser-downloads",
};
