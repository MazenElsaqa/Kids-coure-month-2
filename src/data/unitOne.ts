import type { TeachingSupport } from "./course/teaching";

export type UnitVideo = { id: string; title: string; channel: string; start?: number; end?: number; focus: string };

export const unitOneVideos: Partial<Record<number, UnitVideo>> = {
  1: { id: "F-wdTl6-drY", title: "Basic Parts of a Computer", channel: "LearnFree", focus: "Look for the separate case, monitor, keyboard and mouse. Point to their equivalents on the lesson photos or the device you are using." },
  3: { id: "fkGCLIQx1MI", title: "Understanding Operating Systems", channel: "LearnFree", focus: "Listen for a job the operating system does for apps. Name a familiar application that relies on it." },
  4: { id: "NkoS2JXaBuM", title: "Inputs and outputs", channel: "Micro:bit Educational Foundation", focus: "The micro:bit is a tiny computer. Pick a button or sensor and say what output the program produces." },
  5: { id: "2hdBB_oow9Y", title: "Windows 11 Desktop Basics", channel: "Bobology", start: 387, end: 454, focus: "Find minimize and restore on Windows 11. In the model, use the taskbar entry marked Minimized." },
  8: { id: "HB4I2CgkcCo", title: "Basic Computer Parts Explained for Beginners", channel: "LearnFree", start: 24, end: 87, focus: "Identify the CPU, RAM and drive. Use the simulator afterward to test what the drive retains." },
  9: { id: "FxirRVJWUTs", title: "Browser Basics", channel: "LearnFree", focus: "Find the address bar and tab controls. Use the current practice browser afterward for the separate download task." },
};

export const unitOneIllustrations: Record<number, string> = {
  1: "A workstation built from a tower, monitor, keyboard and pointing device",
  2: "A writing area with a pointer, insertion caret and selected letter, with keys for Space, Shift and Enter",
  3: "A layered model showing a physical device, operating system, application and project file",
  4: "A voice recording travels from a microphone through a recorder app to a speaker",
  5: "An example desktop with a main window, title bar and taskbar",
  6: "A folder tree with two files named Map.txt in different paths",
  7: "A file diagram showing the results of copying and moving the same file from the same starting point",
  8: "A CPU processes instructions, RAM holds active work, and an SSD holds the saved version",
  9: "A browser with two tabs, an address bar and a download indicator, next to the local Downloads folder",
  10: "A museum label workflow from writing a draft to saving, finding and proving that the final copy opens",
};

export const unitOneTeaching: Partial<Record<number, TeachingSupport>> = {
  1: {
    goal: "Identify physical equipment, name the job of each selected part, and compare a laptop with a tower setup.",
    materials: "A classroom computer, a photo of a tower and an example of a laptop with an integrated keyboard. Leave equipment connected.",
    misconception: "The screen is the whole computer, or a laptop needs a separate tower.",
    check: "Point to a standalone monitor, then a laptop. Ask where the instruction is processed in each setup and what the screen does in both.",
    ifUnsure: "Use three cards for the input controls, case and screen. Trace a key action through the setup and ask the class to find the equivalent parts on the laptop.",
    example: { title: "Build a station for the planet exhibition", explanation: "Start with the job you need to do, then choose the physical parts that make the job possible. Some jobs are built into one device and others use equipment that is connected.", trace: ["Choose Show an exhibit. Connect a keyboard, mouse, computer and monitor.", "Choose Record a guide. Predict which extra device the station needs.", "Add the microphone and check the recording station. The app uses its sound and the screen shows the result."] },
    selfCheck: { question: "A separate monitor goes dark but your app keeps running. Which part did you lose, and what evidence would help you tell?", answer: "You lost the visible output. If the computer is still running, its case may show power or a connected second screen may still show the app. Ask the teacher to check the display connection." },
    challenge: "Draw two setups with the same jobs. Label which parts are built in on one and connected separately on the other.",
  },
  2: {
    goal: "Use pointer actions and the keyboard to focus a field, correct text, and put the caret exactly where needed.",
    materials: "A mouse or trackpad, a keyboard, and the practice draft. Show how Tab highlights the next control.",
    misconception: "Typing follows wherever the pointer is hovering.",
    check: "Let the pointer hover over the title while the text caret stays in the draft. Ask where the next character will appear.",
    ifUnsure: "Use one hand for the moving pointer and one finger for the insertion point. Click inside the draft and move the caret with arrow keys before typing.",
    example: { title: "Repair a museum draft", explanation: "Click in the editor. The caret shows where typing goes. If you select a word, typing usually replaces that selection. Dragging and scrolling can look similar but change different things.", trace: ["Click in Orbit Mseum after the M. Insert u to make Museum.", "Place the caret at the end of the title and press Enter.", "Write a second line. Move the pointer away, then type one more letter to check where it appears."] },
    selfCheck: { question: "You select the word blue in blue planet and type red. Then you scroll down. What changes each time?", answer: "Typing replaces the selected word, giving red planet. Scrolling changes the visible part of the page. The phrase is still red planet." },
    challenge: "Reach the editor using only Tab, correct a character with the arrow keys and Backspace, and explain which action changed the text.",
  },
  3: {
    goal: "Distinguish hardware, the operating system, apps and saved files in a familiar computer task.",
    materials: "Four labelled cards for hardware, OS, app and file. Use a fictional audio or drawing project.",
    misconception: "A drawing is the drawing app, or closing a file removes the app.",
    check: "Close a picture and open a second one with the same app. Ask which part changed and which part stayed available.",
    ifUnsure: "Compare a pencil with the work written using it. Use the app as the tool and the file as the work, then name what the operating system helps with.",
    example: { title: "Who does what in the recording booth?", explanation: "Hardware is the physical equipment. The operating system helps the app reach the equipment and stored files. The app follows the instructions for the job. The saved recording is data.", trace: ["A microphone captures the sound.", "The app asks the operating system to let it use the microphone. The editor shows a waveform when it receives the audio.", "The app exports Story.wav. Play the exported file. A recording project and exported audio serve different jobs."] },
    selfCheck: { question: "You have two drawings and two apps that can open PNG. How many files and apps are there, and what helps those apps find the files?", answer: "There are two drawing files and two applications. The operating system provides ways to locate and open the files in accessible folders." },
    challenge: "Explain why the same key can start a new line in one app and confirm a choice in another.",
  },
  4: {
    goal: "Classify a device by what it does in a specific task and trace an input through processing to an output.",
    materials: "The photographed device guide, a calculator and a writing app. Set up the calculation before pressing Enter.",
    misconception: "Each device always belongs to exactly one category.",
    check: "Ask what happens when a student talks into a headset microphone and hears a classmate from its earpieces. Label each direction.",
    ifUnsure: "Draw an arrow pointing in for the voice and out for the sound heard. Name the computer as the reference point before classifying devices.",
    example: { title: "Follow the Enter key to the screen", explanation: "Try the same key in two apps. Follow the key action from the keyboard into the active app, and then watch how each app changes the screen.", trace: ["Input: pressing Enter sends a key action to the computer.", "Processing: Writer starts a new line. Calculator works out 7 + 3.", "Output: Writer shows the caret on a new line. Calculator shows 10."] },
    selfCheck: { question: "The calculator shows 4 + 5 and is waiting. Before pressing Enter, predict the result. Would the exact same action add those numbers in Writer?", answer: "The calculator would show 9. In Writer, Enter starts a new line. The same key signal can have different results because the active app follows different instructions." },
    challenge: "Draw an input, processing and output sequence for tapping a colour on a touchscreen and seeing the drawing change.",
  },
  5: {
    goal: "Launch apps and recover the correct working window using the taskbar or dock.",
    materials: "Two available classroom apps, such as a writing app and calculator, and an empty practice document.",
    misconception: "A window disappeared, so the app is closed and the words were lost.",
    check: "Minimize a note with a short sentence. Let a pupil bring it back and explain why the text survived.",
    ifUnsure: "Show three cards for visible, minimized and closed. Move the Writer card to a different state and ask whether its original document is still open.",
    example: { title: "Switch between a note and a calculation", explanation: "The active window is the one taking keyboard actions. Minimize hides a window so the desktop is less crowded. A taskbar or dock can bring it back. Closing the document may ask what to do with unsaved edits.", trace: ["Type an exhibition title in Writer.", "Minimize Writer and bring Calculator forward.", "Choose Writer on the taskbar. Check that your first title is still in the open document."] },
    selfCheck: { question: "You need more space to read a document and want to restore its size later. Which control should you choose?", answer: "Maximize the document window. It fills the available area, and you can restore the earlier size afterward." },
    challenge: "Compare a tab change in one browser window with opening a different app from the taskbar. Point to the active window in both cases.",
  },
  6: {
    goal: "Read a folder path and use it to save and independently reopen the correct file.",
    materials: "A disposable practice folder in the file manager, paper path cards, and a text editor.",
    misconception: "A matching filename is enough to identify a file.",
    check: "Show a Map.txt in Downloads and another in Maps. Ask which one to use when the instructions give the Maps path.",
    ifUnsure: "Read the breadcrumb one part at a time. Open each folder in turn and stop at the filename. Compare both breadcrumbs side by side.",
    example: { title: "Find the right map", explanation: "A filename identifies a file within one folder. A path tells you which folder contains it. The extension identifies the expected format while the rest of the name helps you recognize the content.", trace: ["Read My Projects → Maps → Map.txt from the broadest location inward.", "Open Maps and compare its breadcrumb with the address in the instructions.", "Open Map.txt and compare its text with the task, even if another Map.txt exists elsewhere."] },
    selfCheck: { question: "What changes if you rename Map.txt to Map.png? Does the text turn into an image?", answer: "Only the filename changes. The actual contents stay as text, and some apps may fail to open it as an image. Use a suitable app to create or export a real image." },
    challenge: "Create an Archive folder inside Maps and write down a full path to an Index.txt file inside Archive.",
  },
  7: {
    goal: "Predict how file operations affect name, location and copy count, then verify each result.",
    materials: "Two disposable teacher-supplied practice files in a classroom folder. Use the simulator before trying the physical file manager.",
    misconception: "Moving always keeps a second copy, or renaming changes the contents.",
    check: "Before any click, ask students to point to all the folders where they expect to find the file afterward.",
    ifUnsure: "Use two folders drawn on paper and a card for the file. Move the card for Move. Duplicate the card for Copy. Change only the label for Rename.",
    example: { title: "Preserve the exhibition original", explanation: "Copy can preserve an original before editing a version. Move changes location. Rename changes the label. A recoverable local delete can send a file to Trash, with Restore returning it to the earlier folder.", trace: ["Copy the supplied guide from Downloads into My Projects.", "Rename only the project copy, then check that Downloads still has the original.", "Delete the project copy in the practice folder and restore it. Verify its name and location."] },
    selfCheck: { question: "You moved a file to My Projects, then renamed it. How many copies exist and what two things have changed?", answer: "There is still one copy. Both its location and its name have changed. Its contents are the same." },
    challenge: "Explain what you would check if a destination already contained the same name. Keep the original and give the practice copy a new name.",
  },
  8: {
    goal: "Explain CPU execution, active work in RAM and the saved copy on storage during one edit.",
    materials: "Three labelled role cards, CPU/RAM/SSD photos and the restart simulator.",
    misconception: "RAM is where tomorrow's saved work is kept, or an SSD runs program instructions.",
    check: "Show a saved score of 10 and a current score of 11. Ask what survives a restart before and after Save.",
    ifUnsure: "Give one learner the instructions, one a wipe-clean working board, and one a keeper envelope. Trace open, edit, save and restart.",
    example: { title: "Follow a score through the computer", explanation: "Opening a saved file makes its data available for work. The processor follows the instruction to update the working value. Saving writes a copy to storage. In this model AutoSave is off.", trace: ["Storage holds a saved score of 10. Open it into RAM.", "The CPU carries out add 1. The active score becomes 11.", "In Without Save, restart and reopen 10. Start With Save from 10, add 1, predict, save 11, restart and reopen 11."] },
    selfCheck: { question: "If a computer has more storage, does that automatically give it more working memory for open apps?", answer: "No. Storage capacity measures what can be kept, while RAM capacity measures how much active data and program state can be held in working memory." },
    challenge: "Repeat the simulation with two edits and one save between them. Predict the exact score after restarting and reopening.",
  },
  9: {
    goal: "Verify an expected source, switch tabs, download a known file, and locate the local copy.",
    materials: "This lesson's MoonObserverCard.webp, a second browser tab and access to the browser's Downloads list.",
    misconception: "A browser tab is the downloaded file, so closing the tab deletes the file.",
    check: "Download the approved card and close the resource tab. Open the local file from Downloads and ask which copy you are seeing.",
    ifUnsure: "Draw one box for the website and one for the computer. Use an arrow to show the direction of Download and name the destination folder.",
    example: { title: "Get the Moon Observer Card", explanation: "The browser shows a page from a website. Download saves a separate copy on your computer. A browser's download list can help you find that copy, and the file manager can move it.", trace: ["Keep this lesson open and use a separate resource tab in the model.", "Confirm the teacher-approved filename before downloading.", "Close the resource tab. Find MoonObserverCard.webp in Downloads and open the local copy. Move it to My Projects and verify it there too."] },
    selfCheck: { question: "The expected resource is a WebP card, but a different page offers an installer. What is the right next action?", answer: "Pause and verify the source with the teacher. Use the expected resource and filename from the approved lesson link." },
    challenge: "Close the original tab, reopen the saved file independently, and explain why the local copy still exists.",
  },
  10: {
    goal: "Create, save, close, locate and verify one project independently, then explain its input, processing and output.",
    materials: "The Museum Mission activity and a classroom text editor. Use fictional label content and a disposable project folder.",
    misconception: "An open draft proves the work is already saved in the requested folder.",
    check: "Have a partner verify the saved label by opening it from its path, then ask the author to show a later edit that was not saved.",
    ifUnsure: "Ask for the expected path first. Check one cause at a time: wrong folder, wrong file name, or the edit was never saved.",
    example: { title: "Hand over an exhibit label someone else can find", explanation: "A completed task has evidence that another person can check. The label's text is your data. The editor processes keyboard actions, the display shows the result, and saving keeps a version that can be opened afterward.", trace: ["Launch Writer from My Projects. Write a title and one detail, or load the sample in the demonstration.", "Check Museum Mission as the save location. Save ExhibitionLabel.txt and close the editor.", "Find and reopen the saved label from the folder. Show the full path and compare the actual text with your goal."] },
    selfCheck: { question: "Your title was changed to Mars Gallery, but reopening shows the old title. What should you check first?", answer: "Check that you opened the right path and the last saved version. If the edit was unsaved, write it again, save, close and reopen to verify." },
    challenge: "Save a second copy for a classmate. Write down both paths and explain why your first version is still present.",
  },
};

// Each item probes a mistake learners can make while doing the unit's real tasks.
export const unitOneApplicationQuestions: Record<number, import("./foundations").Question> = {
  1: ["A tower works with a second monitor, but the first monitor stays dark. Which part should the teacher check first?", ["The first monitor or its connection", "The tower's storage capacity", "The writing app"], 0, "The display worked with another monitor, so compare the first display and its connections.", "Which piece of equipment changed between the two tests?"],
  2: ["The pointer is over a toolbar and the caret is inside the word Map. Where does a typed letter go?", ["In the toolbar", "At the caret in Map", "At the end of the page"], 1, "The caret shows where typing will be inserted in the focused editor.", "Look for the blinking line in the text, then check which control has focus."],
  3: ["You open Story.wav, then close it and open Drum.wav with the same app. What changed?", ["The operating system was replaced", "The audio editor was uninstalled", "The app opened a different file"], 2, "The editor is still available. It now works with the contents of the other file.", "Which tool stayed open, and which item contains the saved recording?"],
  4: ["On a video call, you hear a reply through the headset and speak into its microphone. What roles are involved?", ["Output for hearing and input for speaking", "Input for both actions", "Output for both actions"], 0, "Sound leaving the computer is output. Your microphone supplies sound to the computer as input.", "Draw a separate arrow for speaking and hearing. Where does each arrow point?"],
  5: ["You want the writing app out of the way for a moment, with its current note still open. Which action fits?", ["Close the document", "Minimize the window", "Maximize the window"], 1, "Minimize hides the window while keeping the current document open.", "Which choice hides the window without ending work on that document?"],
  6: ["Downloads and Maps each contain Map.txt. What should you compare to find the exhibition copy?", ["Only the extension", "Only the filename", "Its full path and the contents you expect"], 2, "The filename can match in two folders. Follow the requested path and check the opened contents.", "Both labels say Map.txt. What shows the folder each one belongs to?"],
  7: ["You need Guide.txt to stay in Downloads and also want an editable version in My Projects. What should you do first?", ["Copy it to My Projects", "Move it to My Projects", "Rename the one in Downloads"], 0, "Copy leaves the original and creates a second file in the destination.", "After your action, how many files should you be able to find?"],
  8: ["The saved score is 10, and RAM shows 12. AutoSave is off. Which value opens after an unsaved restart?", ["12", "10", "0"], 1, "Restart clears the active value. The saved value in storage is still 10.", "Which value has actually been written to storage?"],
  9: ["You saved the Moon Observer Card, then closed the resource tab. Where should you look for your copy?", ["The resource tab's close button", "The browser's address bar", "The Downloads list or the folder you saved it to"], 2, "Downloading creates a local file. Closing the page does not remove that copy.", "Follow the download arrow from the website to the computer. Where did the file finish?"],
  10: ["A partner opened the correct file path but saw your old title. You remember editing the title. What should you check first?", ["Whether you saved that edit before closing", "Whether you hid the taskbar", "Whether the computer has a keyboard"], 0, "Editing the open draft and saving a version are separate actions. Verify the latest saved text by reopening it.", "Which action updates the copy your partner can reopen?"],
};

export type RealWorldScene = {
  image: string;
  alt: string;
  title: string;
  prompt: string;
  answer: string;
  focus: string;
};

export const unitOneRealWorld: Record<number, RealWorldScene> = {
  1: {
    image: "real1-lab",
    focus: "53% 60%",
    alt: "Rows of desktop computers and monitors in a computer lab",
    title: "Inside a room full of computers",
    prompt: "Point to the part that shows you your work. Is the dark screen the whole computer?",
    answer: "The monitor shows the work. A separate desktop computer sends the picture to the monitor. A laptop fits its screen, keyboard and computer together.",
  },
  2: {
    image: "real2-editing",
    focus: "45% 50%",
    alt: "A hand above the keys of a lighted keyboard",
    title: "Find the physical keyboard",
    prompt: "Which tool is the hand using? In the model, find where the next letter will go.",
    answer: "It goes at the blinking caret inside the focused text box. Moving the mouse pointer away does not move that caret.",
  },
  3: {
    image: "real3-editor",
    focus: "24% 33%",
    alt: "Audacity recording software with audio waveforms and editing controls",
    title: "A recording app you can use",
    prompt: "Find the picture of a sound wave. Which part is the app, and which part is the sound data?",
    answer: "Audacity is the editing app. The waveform shows the sound data the app is working with. Saving creates a file you can open again.",
  },
  4: {
    image: "real4-checkout",
    focus: "53% 39%",
    alt: "A library self-checkout station with a screen and a reading pad",
    title: "Check out a book at the library",
    prompt: "The station reads a book tag and then shows a confirmation. Which thing goes in, and which thing comes out?",
    answer: "The reader gives the computer the book's code as input. The app works out which book it is. The confirmation on the screen is the output.",
  },
  5: {
    image: "real5-desktop",
    focus: "55% 6%",
    alt: "An Xubuntu desktop with a top panel, an open menu and a file manager window",
    title: "Find a window on a real desktop",
    prompt: "Find the open file window and its entry in the top panel. Where could you look for it after minimizing it?",
    answer: "The panel or taskbar can help you bring the file window back. Minimize hides the window and leaves your work open.",
  },
  6: {
    image: "real6-folders",
    focus: "63% 46%",
    alt: "Two Thunar file manager windows with folder icons and a location bar",
    title: "Read the location in a file manager",
    prompt: "Look at the folder icons and the top of a window. If two folders contain Map.txt, what helps you find the correct one?",
    answer: "Follow the folder path in the location bar and open the file from that folder. Two files can have the same name in different folders.",
  },
  7: {
    image: "real7-drive",
    focus: "44% 73%",
    alt: "A small USB flash drive plugged into the side of a laptop",
    title: "Take a copy on a USB drive",
    prompt: "You want the file on the laptop to stay where it is, and you want a version on the USB drive. Choose Copy or Move.",
    answer: "Choose Copy. Check one file on the laptop and one on the USB drive. Move would change the location of the file.",
  },
  8: {
    image: "real8-inside",
    focus: "57% 64%",
    alt: "An open laptop case showing the motherboard, cooling fan and electronic components",
    title: "Inside a real laptop",
    prompt: "Find the fan and circuit board in this open laptop. Then compare the storage devices below.",
    answer: "The fan is in the lower-left area. Most of the other parts connect through the circuit board. Storage may be hidden under the cover or other components.",
  },
  9: {
    image: "real9-browser",
    focus: "49% 7%",
    alt: "Firefox showing a Wikipedia page, with the browser controls and address bar above it",
    title: "Find the browser and the website",
    prompt: "Find the address near the top, then point to what belongs to Wikipedia.",
    answer: "The address bar is part of the browser. The Wikipedia heading and articles belong to the web page.",
  },
  10: {
    image: "real10-label",
    focus: "55% 46%",
    alt: "A title and identifying details printed on a museum label at the Louvre",
    title: "Make something a visitor can read",
    prompt: "This museum label is in French. Find the large title and the smaller detail underneath. What two things will you put on yours?",
    answer: "Give it a clear title and at least one fact about the exhibit. Save the file, close it and reopen it from the folder to check that another person can find it.",
  },
};
