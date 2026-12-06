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
      topic("Hardware is the physical equipment", "Hardware is the set of physical parts that make a computer work.", "A laptop includes a screen, keyboard and trackpad in its case. A desktop setup often uses a separate monitor, keyboard and mouse connected to the computer. A monitor by itself usually shows information from another device.", "Find the power button on the front of the tower. The monitor connects at the back on many towers. On a laptop the display is already attached.", "unit1-tower"),
      topic("Keyboard and pointing devices", "Keys send actions. A mouse or trackpad controls the pointer.", "A key press can enter a letter, move the cursor or carry out a command. A mouse sends movement and button actions. A trackpad uses finger movements and taps to send similar actions. Their job depends on the application receiving the action.", "Look for the built-in keyboard and trackpad on the laptop. On a tower setup these controls can be separate.", "laptop"),
      topic("Screen and speakers", "A screen shows information. Speakers turn a signal into sound.", "A screen can show text, pictures, video or the pointer. Speakers and headphones play audio. A laptop may have both a screen and speakers built in, while a desktop may use separate equipment.", "Choose a screen when you need to show an image, and speakers if the group needs to hear the sound.", ["Video cable carries picture data → screen shows the picture", "Audio signal reaches the speaker → speaker makes sound"]),
      topic("Camera and microphone", "A camera makes image data from light. A microphone makes an audio signal from sound.", "A webcam supplies pictures or video to a program. A microphone supplies audio. An app may use these for different tasks, and the device settings can control access.", "A recording app can use a microphone to record a story without opening a camera.", ["Light → camera → image data", "Sound → microphone → sound data"]),
      topic("Parts inside the case", "The CPU, RAM and storage do different jobs inside the computer.", "The CPU carries out instructions. RAM is temporary working space. Storage keeps saved files even when the computer is off. A circuit board lets components connect to one another. The usual position and appearance of the parts vary across models.", "Find the long memory slots. In Lesson 8 you will test how the CPU, RAM and storage work together.", "board"),
      topic("Power and safe handling", "Use the system's Shut down command when the class is finished.", "Save important work first. Shut down through the device menu so apps and the operating system can close their work. Handle cables gently and ask the teacher before opening a case or disconnecting equipment.", "Try the controls below in order. Save your drawing, open the system menu, and wait after choosing Shut down.", ["Save your work", "Choose Shut down", "Wait for the device to finish"]),
    ],
    watch: { title: "Spot the computer parts", before: "Look for the case, monitor, keyboard and mouse. Point to the part that displays the picture.", after: "Pick two parts you saw and say one job for each. Explore what is inside the case using the motherboard photo.", alternative: "Use the tower and motherboard photos and ask learners to point to the parts." },
    practice: ["On the classroom device, find the screen, keyboard and mouse or trackpad.", "Choose one part for entering a letter and another for showing the result.", "Point to where to save before a normal shut down."],
    exit: "Choose an unfamiliar device from the photos. Name it and tell someone what it does.",
    quiz: [
      ["You want to record your voice for an exhibit. Which piece of hardware should you add?", ["Speakers", "Microphone", "Webcam without a microphone"], 1, "The microphone captures sound for the recording. Speakers play sound, and this webcam supplies images."],
      ["Which part can show the letter you typed?", ["Microphone", "Mouse", "Monitor"], 2, "A monitor displays text and pictures."],
      ["A laptop has no separate tower. How can it still run a drawing app?", ["The CPU is inside the laptop", "The screen replaces the CPU", "It runs instructions from the charger"], 0, "A laptop has a processor inside its body, along with built-in controls and a screen."],
      ["Which part keeps saved files after shutdown?", ["RAM", "Storage", "CPU"], 1, "Storage keeps saved files when power is off."],
      ["Your drawing is still open when class ends. What comes first?", ["Shut down straight away", "Save your work", "Turn off just the monitor"], 1, "Save first, then shut down through the system menu."],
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
      topic("The pointer and text cursor", "The focused box is the one that receives your keystrokes. Its caret marks where the next letter goes.", "Click inside a writing area or reach it with Tab. The flashing text cursor is separate from the pointer. Arrow keys can move the text cursor within your work.", "In the word PLANET, click between A and N. Type a letter and check where it appears.", ["Point at the box", "Click to focus", "Type at the text cursor"]),
      topic("Keys with different jobs", "Space inserts a gap. Backspace removes the character before the cursor.", "Shift can make a capital when held with a letter. Enter commonly starts a new line in a document; it can confirm a choice in other apps. The current focus and application determine what a key does.", "Type Planet. Press Backspace to remove the t, type s, then press Enter. Try that in the example below.", "keyboard"),
      topic("Selecting and editing", "Select text before replacing or copying it.", "Dragging across text can select a range. Typing while it is selected generally replaces the selection. Undo can reverse a recent edit. Practise with text you can safely change.", "In 'blue planet', select 'blue' and replace it with 'red'.", ["Select blue", "Type red", "Read red planet"]),
    ],
    watch: { title: "Watch the pointer and cursor", before: "Look for one click, one drag and one use of Backspace.", after: "Which action moved an item? Which action edited text?", alternative: "Open the practice draft. Use the exhibit card for click and drag, and the editor for Backspace." },
    practice: ["Fix the title Orbit Mseum in the activity. Add the missing letter at the caret and use Enter to start a second line.", "Open your classroom writing app. Write Orbit Museum and a fictional exhibit fact on separate lines, then deliberately correct one letter with Backspace.", "Select one word and replace it. Move the pointer away and explain why typing still goes to the caret."],
    exit: "Show the difference between dragging an item and scrolling down a page.",
    quiz: [
      ["Which action lets you move an item while holding it?", ["Scroll", "Drag", "Double-click"], 1, "You hold the button as you move, then release at the new location."],
      ["The writing box has focus, with no text selected. Your mouse points at the toolbar. Where will the new letter appear?", ["At the caret in the writing box", "Where the mouse pointer is", "At the end of the document"], 0, "The caret marks the insertion point in the focused box. The pointer can be somewhere else."],
      ["Which key removes the character immediately before the text cursor?", ["Delete", "Left Arrow", "Backspace"], 2, "With no text selected, Backspace removes the character just before the caret in the text."],
      ["What does scrolling usually change?", ["The place where the next letter will be inserted", "The part of the page you can see", "The order of the paragraphs"], 1, "Scrolling moves the view through the content."],
      ["What happens if you type while a word is selected?", ["The new letters replace the selected word", "The new letters appear after the selected word", "The new letters go at the end of the page"], 0, "Typing generally replaces the selected text in an editor."],
    ],
  },
  {
    slug: "software-and-applications",
    title: "Software, Operating Systems & Apps",
    summary: "Separate the equipment, the operating system, the app and the work you create.",
    opening: "The same laptop can record and edit a sound. Which jobs belong to the software?",
    lab: "software",
    topics: [
      topic("Software is made of programs", "Hardware is equipment. Software is the programs and instructions it can run.", "Your computer runs different software on the same equipment. Programs give the computer precise instructions. A web browser, a calculator and a painting app are all examples of software.", "A keyboard is hardware. A calculator app is software. The number you type is data.", ["Equipment · keyboard", "Software · the calculator app has instructions", "Data · a number you type"]),
      topic("The operating system", "The operating system manages the device and supports the apps you use.", "An operating system helps run apps, manage files and work with hardware such as the screen and keyboard. Windows, macOS and Linux are examples. Buttons and menus can look different on each one.", "When you switch from a browser to a drawing app, the operating system helps both run on the same computer.", ["Microphone captures sound", "Operating system checks permission", "Recorder receives audio if allowed"]),
      topic("An app has a purpose", "Choose an app based on the job you want to do.", "A drawing app is designed to make or edit images. A word processor helps manage written text. A browser opens web pages. One tool can do more than one job, but its controls and features may suit some better.", "To write a story with paragraphs, choose a writing app. To paint a poster, choose a drawing app.", ["Write a story → Writer", "Draw a poster → Drawing app", "Open a website → Browser"]),
      topic("A file is work an app can open", "The app is the tool. A document, picture or project is work.", "The same app can open many files. Closing a document does not uninstall the app. Some files can be opened by more than one app, depending on their format and the apps available.", "Close a file called Plan.txt. Open Notes.txt using the same writing app.", ["Writing app", "Plan.txt", "Notes.txt"]),
      topic("Programs respond to actions", "The same control can do something different in another app.", "Pressing Enter in a document commonly adds a new line. In a calculator with a calculation ready, Enter may display the result. Software controls how the event is interpreted.", "Try turning microphone access off and on in the recording model. Writer and Calculator handle Enter differently in Lesson 4.", ["Enter in Writer → a new line", "Enter in Calculator → a result"]),
    ],
    watch: { title: "Watch how an operating system helps", before: "Watch for one thing the operating system helps an app do.", after: "Explain one example in the recording booth: the operating system helps the editor access the microphone.", alternative: "Switch off microphone access in the live model and ask why the editor receives no sound." },
    practice: ["Open one writing app and one calculator on your device.", "Use the calculator for 7 + 3 and write the answer in the writing app.", "Explain which part of the experience is hardware, which is software, and which part is your information."],
    exit: "Name an app, name a file it can open, and give a difference between the two.",
    quiz: [
      ["Which item is software?", ["A trackpad", "A drawing app", "A speaker"], 1, "A drawing app is a program."],
      ["A recorder asks to use the microphone. What helps manage its access?", ["The exported WAV file", "The waveform in the editor", "The operating system"], 2, "The operating system helps manage microphone access for applications."],
      ["Which app best fits a long story?", ["A word processor", "A drawing app", "A voice recorder"], 0, "A word processor handles paragraphs and editing."],
      ["You close Plan.txt. What still exists?", ["The saved file only", "The app and the saved file", "The app only"], 1, "Closing the document does not delete the saved file or uninstall the app."],
      ["Why can Enter do different things in two apps?", ["The operating system changes which physical key was pressed", "The display chooses the action", "The apps follow different instructions"], 2, "Each app decides what to do with the event."],
    ],
  },
  {
    slug: "input-processing-output",
    title: "Input, Processing & Output",
    summary: "Compare real devices and follow information from an action to a result.",
    opening: "You press Enter and something changes. Which part sent the action, and which part showed the result?",
    lab: "io",
    topics: [
      topic("Input, processing and output", "An input supplies information. During processing, the program follows instructions. Output presents the result.", "Input can be a key action, a sound or a camera image. Processing is what the computer does with it using instructions. Output can be visible, audible or printed. Those words describe roles in a task.", "Press a key → a writing app identifies what to insert → the screen shows a letter.", ["Input · key action", "Processing · app uses instructions", "Output · letter on screen"]),
      topic("Keyboards, mice and trackpads", "Keys, clicks and pointer movements are inputs.", "A keyboard supplies key actions. A mouse and a trackpad supply movement and clicks. The device sends information to the computer. The running program decides what those actions mean.", "Choose the mouse to select a file, then choose the keyboard to type its new name.", ["Pointer movement → place the pointer over a file", "Click → select the file"]),
      topic("Microphones, webcams and controllers", "A microphone captures sound. A webcam captures video. A controller sends game actions.", "A microphone responds to changing air pressure. A webcam supplies images from light. A controller sends button or stick movements. All three give information to an app or game to act on.", "A webcam sends your picture to a call. A microphone sends your voice to the same app.", ["Light reaches the camera → the app receives image data", "You speak → microphone sends audio data", "You move the stick → controller sends movement data"]),
      topic("Scanners and paper input", "A scanner captures an image of a page and sends it to the computer.", "Scanning takes something from paper into the computer as data. A print function goes in the other direction. An all-in-one device may do both jobs, so classify its action in the current task.", "A flatbed scanner captures a whole drawing. A barcode reader reads a printed code. Some library pads can read an electronic tag.", ["Scan · paper to computer", "Print · computer to paper"]),
      topic("Screens, headphones, speakers and printers", "Output can be a display, a sound or a paper copy.", "A monitor presents images and text. Speakers and headphones present sound. A printer makes a paper output. Some devices contain extra features, so pay attention to the particular feature you are using.", "A computer can send the same audio to built-in speakers or to headphones.", ["Monitor · visual output", "Speakers or headphones · audio output", "Printer · paper output"]),
      topic("Some devices do both jobs", "A touchscreen displays information and detects touch.", "In a touchscreen, the display produces output and the touch-sensing part receives input. A headset with a microphone combines audio output and audio input. Some game controllers can also give vibration feedback.", "Tap an onscreen button and watch the page change. Touch is input and the image is output.", ["Finger → touch sensor → computer", "Computer → display → eyes"]),
      topic("The same input can produce another output", "The program's instructions affect the result.", "Pressing Enter in a writing app can insert a line break. In a calculator with 7 + 3 ready, Enter may calculate 10. The keyboard sends an action in both cases. The active program carries out different instructions.", "Predict both outputs before running the step-through example.", ["Same input · Enter", "Writer · start a line", "Calculator · show 10"]),
    ],
    watch: { title: "Watch information travel through a device", before: "A micro:bit is a small computer. Watch for a button or sensor sending input, and a light or sound as output.", after: "Name the information that went in, what the program did, and the result.", alternative: "Walk through keyboard → calculator → display in the visual lab." },
    practice: ["Classify each device photo by the job described. Include examples that do both jobs.", "Use Enter in a writing app and in a calculator with a sum ready. Predict the result in each.", "Draw an Input → Processing → Output diagram for a voice recorder or an app that plays music."],
    exit: "You press Play and hear music in headphones. What was the input, and what was the output device?",
    quiz: [
      ["Where does the keyboard send the signal for a key press?", ["Into the computer", "Directly to the monitor, bypassing the computer", "Back to the same key"], 0, "A key action comes into the computer as input."],
      ["Which device captures a face during a video call?", ["Monitor", "Webcam", "Printer"], 1, "A webcam supplies images to the call."],
      ["Which device starts with a paper picture and supplies a digital image?", ["Barcode reader", "Printer", "Flatbed scanner"], 2, "A scanner captures the paper as digital input."],
      ["Which action is processing?", ["Pressing Enter", "Calculating 7 + 3", "Showing 10 on screen"], 1, "Carrying out the calculation is the processing step."],
      ["Why is a touchscreen both input and output?", ["It detects touch and displays pictures", "It receives touch but relies on a separate monitor", "It displays pictures but relies on a mouse for all input"], 0, "Touch sensing is input, and the visible display is output."],
      ["A controller button tells a game to jump. What role is the controller playing now?", ["Processing", "Input", "Output"], 1, "The button supplies an action to the game."],
      ["What device makes a paper output?", ["Flatbed scanner", "Barcode reader", "Printer"], 2, "Printing sends a result out onto paper."],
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
      topic("Focus, windows and tabs", "The window with focus receives keyboard actions. Inside it, the selected field gets the text.", "A window belongs to an app. A browser tab is a page inside a browser window. Choosing another tab changes the visible page, while choosing an app from the taskbar changes the active app.", "Choose the Moon picture tab in the model. Switch to Writer and back to the Browser. Which tab is still selected?", ["Desktop", "Browser window", "One selected tab"]),
    ],
    watch: { title: "Follow a window to the taskbar", before: "Notice which control the presenter clicks first.", after: "How can you get the same window back?", alternative: "Share the practice desktop and minimize Writer after typing a short note. Ask learners to restore it using the taskbar." },
    practice: ["Open a writing app and a calculator. Type a short line in the writing app.", "Minimize the writing app, then restore it. Compare the restored text with what you typed.", "Switch apps twice and explain which one is active. Maximize and restore one window."],
    exit: "Switch away from a window without closing it, then bring it back yourself.",
    quiz: [
      ["Which control hides a window while keeping the app open?", ["Close", "Switch to another tab", "Minimize"], 2, "Minimize hides the window until you restore it."],
      ["Where do you often switch to a running app?", ["The taskbar or dock", "The address bar inside a browser", "The document’s File menu"], 0, "The taskbar or dock commonly shows running apps."],
      ["Which control expands a window to the usable screen?", ["Minimize", "Maximize", "Restore size"], 1, "Maximize expands the window."],
      ["A browser tab is open inside what?", ["The computer’s taskbar", "The website’s folder on your device", "A browser window"], 2, "A browser window can hold more than one tab."],
      ["What might happen if you close a changed document?", ["The app may ask you to save", "The window always minimizes", "The app always saves a separate copy"], 0, "Closing can prompt you to save unsaved work."],
    ],
  },
  {
    slug: "files-folders-paths",
    title: "File System · Files, Folders & Paths",
    summary: "Create, name and save work, then find it using the folder path.",
    opening: "Two folders have a file called Map.txt. How can you tell which is the exhibition map?",
    lab: "save",
    topics: [
      topic("What the file manager shows", "A file holds data. The file system keeps track of where files live. Use the file manager to explore those locations.", "A file manager helps you browse the things stored on a device. The file system keeps track of files and where they live. Folders can hold other folders, working like a tree with branches.", "Open My Projects, then find Maps. Compare that route with Downloads.", "files-ui"),
      topic("A path tells you the location", "Read a path from the broader location toward the file.", "The folder path tells you where to look. Add Map.txt to that path to name the exact file. Two folders can each contain a file with the same name. File managers often show the current folder in an address or breadcrumb bar.", "The folder path is My Projects → Maps. The full file path adds Map.txt.", ["My Projects", "Maps", "Map.txt"]),
      topic("Names and extensions", "Choose a clear name. The extension gives a clue about the file format.", "In Planet.png, Planet is the name part and .png is the extension. The system may hide known extensions from view. Renaming a file ending does not convert its contents to a different format.", "Planet.png can hold a picture, and Notes.txt can hold plain text.", ["Planet + .png", "Notes + .txt"]),
      topic("Save creates a version you can reopen", "Name the file and check which folder you are saving to.", "An app can have a document open before a file has been saved. Save creates or updates a saved file. Save As or Save a Copy may let you choose another name or location; exact labels depend on the app.", "Save Index.txt in My Projects → Maps → Archive, close the editor and reopen it from the folder.", ["Choose Save", "Check folder and name", "Open the saved file"]),
      topic("Files and apps work together", "An app opens a file that it understands.", "A file icon can show which app normally opens it. You can often use Open with to choose another compatible app. Moving a saved file changes its address; it does not change what app can read the format.", "A drawing app and an image viewer may both open the same PNG.", ["Drawing app → edit the image", "Image viewer → read the same file"]),
    ],
    watch: { title: "Follow a file into its folder", before: "Look at the folder name before the presenter clicks Save.", after: "Say the path to the newly saved file.", alternative: "Save a sample file in the model and reopen it from My Projects." },
    practice: ["Find the exhibition Map.txt in the model by reading its breadcrumb, then compare it with the copy in Downloads.", "In your classroom file manager, create My Projects → Maps → Archive. Save a short note called Index.txt in Archive.", "Close the editor. Find Index.txt from its folder path, reopen it, and check that it still contains your note."],
    exit: "Say the name and location of your file, then find it with the app closed.",
    quiz: [
      ["Which one is a file?", ["Pictures folder", "Planet.png", "My Projects folder"], 1, "Planet.png is a named image file."],
      ["What does a path tell you?", ["Where to look for a file", "Which program created the contents", "Whether the file has been backed up"], 0, "A path shows the folders leading to an item."],
      ["Your map is in My Projects → Maps. Which file path points to it?", ["Downloads → Map.txt", "My Projects → Map.txt", "My Projects → Maps → Map.txt"], 2, "The folder route identifies the correct Map.txt even when another file has the same name."],
      ["Does changing .png to .txt convert the image into text?", ["Yes, the image becomes plain text", "No, the contents stay the same", "Only if the file is closed first"], 1, "Renaming the extension leaves the file contents as they were."],
      ["How can you check you really saved to Pictures?", ["Look at the filename alone", "Find and reopen the file in Pictures", "Open the old draft from Recent"], 1, "Finding and reopening the file checks the name, location and saved contents."],
    ],
  },
  {
    slug: "manage-files",
    title: "Copy, Move, Rename, Delete & Restore",
    summary: "Predict where a file will be after each action and check the result.",
    opening: "Your partner needs Guide.txt to stay in Downloads. How can you edit another copy in My Projects?",
    lab: "manage",
    topics: [
      topic("Copy · an extra file", "Copy leaves the original in place and creates a second file at the destination.", "Select the file, choose Copy, open the destination and choose Paste. For this example, choose a different folder with no existing file of the same name. There are two separate files afterward.", "Copy Guide.txt from Downloads into My Projects, then check both folders.", ["Downloads · Guide.txt", "Copy and paste", "Both folders have a file"]),
      topic("Move · a new location", "Move changes where a file is stored.", "The file leaves its starting folder and appears in the destination. In many file managers Cut followed by Paste performs a move. Moving to a folder where a file with that name is already present may trigger a prompt.", "Reset to one Guide.txt. Move it from Downloads to My Projects, then check the starting folder.", ["Downloads · Guide.txt", "Move", "My Projects · Guide.txt"]),
      topic("Rename and search", "Rename changes the file's name. Search can help you find it.", "A descriptive name helps you recognize the version. Rename does not create another file. Search from the correct folder or drive to include the expected location.", "Rename a practice copy Guide-draft.txt, then search for it by name.", ["Old file name → new file name", "Same folder and contents"]),
      topic("Delete and restore", "Some deleted items can be restored from the Trash or Recycle Bin.", "Many local deletes go to the Trash or Recycle Bin first. Restore usually returns the item to its original folder. Some devices and locations delete immediately, so practise only on supplied copies and follow your teacher's instructions.", "In this local model, delete your practice copy into Trash. Restore it and check My Projects.", ["Practice folder", "Trash or Recycle Bin", "Restore to original folder"]),
      topic("Check after every operation", "Look in both folders. Check the file name and the number of copies.", "Dragging can copy or move depending on the system and destination. The written commands make the intention clearer. Verify the result rather than assuming a drag did what you wanted.", "If the original must stay, choose Copy explicitly and check that both files exist.", ["Predict", "Perform the action", "Check both folders"]),
    ],
    watch: { title: "Watch Copy and Move from the same start", before: "Keep your eye on the starting folder.", after: "Which action left an original behind?", alternative: "Run both actions using Reset in the file model." },
    practice: ["Copy a supplied practice file into My Projects and check both folders.", "Move a different practice file, then rename it and search for the new name.", "With the teacher's folder ready, delete and restore a disposable practice copy."],
    exit: "Choose Copy or Move for a new situation and predict which folders will contain the file.",
    quiz: [
      ["Guide.txt is in Downloads. You copy it to My Projects and rename the new file Tour.txt. What is in Downloads?", ["Tour.txt", "Guide.txt", "An empty folder"], 1, "Copy created a separate file. Rename affected only the copy in My Projects."],
      ["What happens to the original folder after you move its only file?", ["The original stays and a copy appears at the destination", "The file is renamed in the original folder", "The file is no longer there"], 2, "A move changes where that file lives."],
      ["Does Rename normally produce a second file?", ["No, it changes the name of the existing file", "Yes, it creates a new file with the new name", "It creates a backup in Trash"], 0, "Renaming changes the selected file's name."],
      ["Where do you check for a recently deleted local practice file?", ["The browser download history", "Trash or Recycle Bin", "The app’s list of recent files"], 1, "Many local deletes go there before permanent removal."],
      ["You delete Tour.txt from My Projects into Trash, then click Restore. Where should you look for Tour.txt?", ["Downloads", "Only in Trash", "My Projects"], 2, "Restore returns the file to the folder it was deleted from in this model."],
    ],
  },
  {
    slug: "cpu-ram-storage",
    title: "CPU, RAM & Storage",
    summary: "Follow an instruction, compare working memory and storage, and recover the saved version.",
    opening: "The saved game score is 10. You add 1 and restart. What number will reopen?",
    lab: "memory",
    topics: [
      topic("CPU · carries out instructions", "The processor carries out the instructions a program needs to run.", "The CPU can perform calculations, compare values and control what happens next, with other components helping. A CPU chip may be under a cooler and not visible in a photograph of an assembled computer.", "A calculator app asks the computer to add 7 and 3, then displays 10.", "unit1-processor"),
      topic("RAM · temporary working space", "RAM holds information programs are using while they run.", "Programs and current work can be held in working memory so the computer can reach them quickly. Ordinary RAM does not keep that information after power is switched off. Opening a file typically starts with the saved contents from storage.", "Think of RAM as workspace for an open drawing, with the saved file stored separately.", "ram"),
      topic("Storage · keeps saved files", "An SSD or hard drive can keep saved files without power.", "Apps and data may be stored on a device. A removable drive or an online service can also store files. Storage capacity describes how much information fits. Storage and RAM have different jobs even when both are measured in bytes.", "After shutdown, a saved photo can still be on the SSD when you turn the computer on again.", "ssd"),
      topic("Open, edit and save", "Saving updates a saved version. Editing changes the work in progress.", "If you save blue, edit it to pink and close without saving, reopening normally shows blue. If you save pink first, pink can reopen. Some apps automatically save, and others ask before closing.", "Try changing the colour below. Compare the screen with storage before and after Save.", ["Storage · blue saved", "RAM · pink edit", "Save to keep pink"]),
      topic("One task, several parts", "A computer task can use input, a processor, RAM, storage and output.", "The mouse supplies an action. The processor follows the app's instructions. Active work is held in RAM. Saving writes a version to storage. The screen displays the result throughout the task.", "Change the colour and notice that the screen updates straight away. Then Save to update the stored version.", ["Open from storage → working copy", "CPU edits RAM → screen updates", "Save → update storage"]),
    ],
    watch: { title: "Find the working and saved versions", before: "Watch for the processor, memory and drive. Point to the corresponding roles in the score model.", after: "Choose a part and say its job. In the example, compare the scores before and after Save.", alternative: "Use the restart lab, and track the score in RAM and storage separately." },
    practice: ["Open score 10 into RAM. Process one Add 1 instruction and predict the result of a simulated restart before Save.", "Repeat and save the new score before restarting. Reopen it and verify the difference.", "Draw two labelled traces on paper. Mark the value in RAM before each restart and the value on storage afterward."],
    exit: "Tell a partner what RAM does and why we still need storage.",
    quiz: [
      ["Which part carries out instructions?", ["CPU", "SSD", "RAM"], 0, "The CPU carries out program instructions."],
      ["Where is active work held temporarily?", ["The CPU instructions list", "RAM", "Only the file on the SSD"], 1, "RAM holds data in use while a program runs."],
      ["Which part can keep a saved file after shutdown?", ["RAM", "An open document on the screen", "SSD"], 2, "An SSD stores data without needing continuous power."],
      ["Save blue, change to pink, discard the edit. What reopens?", ["Pink", "Blue", "Both colours"], 1, "The saved version stayed blue."],
      ["Why could reopening show pink without a manual Save?", ["The app may autosave", "Every unsaved edit immediately goes to the SSD", "Closing a window always preserves every edit"], 0, "An autosave feature can write a saved version automatically."],
    ],
  },
  {
    slug: "browser-downloads",
    title: "Browser, Tabs & Downloads",
    summary: "Open trusted pages, switch tabs and find a file downloaded to your device.",
    opening: "You downloaded a picture. Is it still inside the tab, or can you find a copy on your device?",
    lab: "browser",
    topics: [
      topic("Browser, site and page", "A browser is the app. A website can contain many related pages. A page is the individual document you see.", "A web page is a resource you open in a browser. Related pages can form a website. A browser opens and displays them. An address in the address bar can lead straight to a particular page.", "Keep this lesson open and open the teacher's page in another tab.", ["Browser · Firefox", "Website · Wikipedia", "Page · the Moon article"]),
      topic("Tabs and the address bar", "A tab holds a page inside a browser window.", "The selected tab is the page you are looking at. Switching tabs usually keeps both pages available. The address bar shows the current page address. Keep the teacher's link visible as you check where you are.", "Use two tabs to switch between a lesson and its picture without closing either.", ["Select the resource tab", "Check that tab’s address", "Return to the lesson tab"]),
      topic("Download and upload", "Download brings a copy to your device. Upload sends a copy to a service.", "When you download, the browser can show the file in a download list. The saved file is in a folder, often Downloads. An upload can share or submit work; use only the destination your teacher tells you to use.", "Get a picture from the lesson. You are downloading it, even before you open it.", ["Download · website → your device", "Upload · your device → approved service"]),
      topic("Find and organize a download", "Check the name and location, then move the file if needed.", "The browser can show a file's location from the download list. In the file manager, moving a file to a project folder changes where you open it next time. The original online resource stays online.", "Download a teacher-provided image, then move the local copy to My Projects.", ["Download list", "Downloads", "My Projects"]),
      topic("Check before opening or sharing", "Pause when a link or file is unexpected.", "Look at the source and ask the teacher if you were not expecting the download. The icon and extension can provide clues, but they cannot prove a file is safe. Avoid entering personal information or uploading class files without permission.", "If an unfamiliar page asks to send your class photo, stop and ask first.", ["Check the source", "Check the file", "Ask before opening or sharing"]),
    ],
    watch: { title: "Find the browser controls, then follow a download", before: "In the clip find the address bar and tabs. Then follow the practice download inside the lesson.", after: "In the model, open the downloaded file after closing its resource tab.", alternative: "Download the card in the practice browser, close its tab, and open the copy from Downloads." },
    practice: ["Open the resource tab in the activity and check the expected address and filename.", "Download the actual MoonObserverCard.webp from the activity. Find it using your browser’s downloads list or file manager.", "Move the local copy into My Projects and open it there. Close the resource tab and confirm the file still opens."],
    exit: "Explain the route from clicking the download link to opening the saved file in its new folder.",
    quiz: [
      ["Which app opens web pages?", ["A file manager", "A browser", "A word processor"], 1, "The browser is the application used to view webpages."],
      ["What does switching tabs change?", ["The page you are viewing", "The folder where your download is stored", "Which browser application is installed"], 0, "Switching changes the visible page inside the browser."],
      ["A file comes from a website to your device. What happened?", ["Upload", "Rename", "Download"], 2, "Downloading brings a copy to the device."],
      ["You close the resource tab. Which action can reopen the downloaded copy?", ["Open the file from the Downloads folder", "Read the old web address", "Open the bookmark for the website"], 0, "The browser can list a download. The Downloads folder holds the actual local copy in this example."],
      ["An unexpected page asks you to upload a class photo. What next?", ["Upload it if the page has a familiar logo", "Check with the teacher", "Upload it after renaming the file"], 1, "Ask before sharing work or personal information."],
    ],
  },
  {
    slug: "computer-skills-lab",
    title: "Computer Skills Lab",
    summary: "Use a practice computer to create a label, save it and prove that you can find it again.",
    opening: "A visitor needs a new exhibit label. Can you make it and leave a route they can follow to find it?",
    lab: "mission",
    topics: [
      topic("Choose the hardware and app", "Pick the controls and app that match the job.", "Use the pointer to choose an application, and the keyboard or pointer for the work itself. A word processor is a good choice for a short note. A drawing app is a good choice for an illustration.", "Open Writer in the practice computer. Give your exhibit a title and one useful detail.", ["Goal", "Choose a tool", "Create your work"]),
      topic("Plan the place before saving", "A name and folder make a saved file easy to find.", "Pick the requested folder from the locations in the practice computer. Check the file name before saving. Read the path before you close the app. A second name may help keep a draft and a finished version separate.", "Save ExhibitionLabel.txt under My Projects → Museum Mission.", ["My Projects", "Museum Mission", "ExhibitionLabel.txt"]),
      topic("Verify the saved version", "Close the app, use the file manager, and reopen the saved work.", "Checking from the file manager proves you know where the file is. Reopen it and compare the visible result with your prediction. If you find the wrong version, check the folder and file name first.", "Find the saved museum label even if you later changed the open draft without saving.", ["Close", "Find by path", "Reopen and compare"]),
      topic("Explain the computer's jobs", "Name the input, the processing and the output you used.", "Your pointer or keys provided input. The editor followed its instructions to insert your label text. The screen showed the output. Saving kept a version on storage that you could reopen later.", "Describe what happens when you type a fact and see it appear in an editor.", ["Keyboard supplies input", "Editor updates the text", "Display shows the result"]),
      topic("Fix one problem at a time", "Say what you expected and check the first place things differ.", "Check the focused app if keys do not change your work. If a file is missing, check the folder and name. After one change, repeat the same check to learn which action helped.", "If the label is missing from Museum Mission, check Practice Archive and compare the path with the goal card.", ["Expected result", "Check one cause", "Try again"]),
    ],
    watch: { title: "Watch a complete save-and-find mission", before: "Before watching, point to where you would open the writing tool.", after: "Tell the class which actions prove the label was saved and found from the right place.", alternative: "Use the sample label in the demonstration. For independent practice, give each pupil a new exhibit title to develop." },
    practice: ["Write a fictional museum title and one fact in the mission editor. Save ExhibitionLabel.txt, close the editor, then use the file manager to reopen it.", "Repeat on your classroom computer in a text editor. Use My Projects → Museum Mission → ExhibitionLabel.txt as your path. Let a partner verify the saved label from that folder.", "Explain one input, one processing action and one output from your mission. Show the document and path as evidence."],
    exit: "Demonstrate the workflow on the actual device. Then explain one problem you could fix yourself.",
    quiz: [
      ["Which tool opens saved folders?", ["File manager", "Address bar in a browser", "Writer document editor"], 0, "The file manager lets you browse saved items."],
      ["You must keep a draft and make a second file. What helps?", ["Rename the original", "Copy or Save a Copy", "Save over the original"], 1, "A copy keeps the original in place."],
      ["The app works out which colour to display. What is that?", ["Input", "Output", "Processing"], 2, "Following the instructions to decide the colour is processing."],
      ["Which first check is useful if you cannot find ExhibitionLabel.txt?", ["Check the saved path and file name", "Search for the editor application", "Start writing the label again immediately"], 0, "Verify the location and name before changing anything."],
      ["What is the strongest proof you can find saved work?", ["Show the draft still open in Writer", "Reopen it independently from the requested folder", "Read back just the filename you planned to use"], 1, "The actual save-and-reopen task shows where the work is stored."],
    ],
  },
];

export const previousFoundationSlugs: Record<string, string> = {
  "meet-your-computer": "hardware",
  "mouse-keyboard-desktop": "desktop-taskbar-windows",
  "files-folders-saving": "files-folders-paths",
  "browser-downloads-projects": "browser-downloads",
};
