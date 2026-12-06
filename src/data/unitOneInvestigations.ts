export type Observation = {
  label: string;
  detail: string;
  image?: { name: string; alt: string; question: string; answer: string; focus: string };
};

export const unitOneInvestigations: Record<number, [Observation, Observation, Observation]> = {
  1: [
    { label: "Find the screen", detail: "A monitor turns a signal into a picture. In a desktop setup with a separate computer, the monitor alone cannot open your drawing or process a key press." },
    { label: "Compare another lab", detail: "Look underneath and around the screens for the case, then look on the tables for input devices. Some setups have the parts fitted into one body. You can identify their jobs even when the parts are in different places.", image: { name: "museum-hardware", alt: "A computing lab with a long row of workstations and chairs", question: "Find a keyboard under a screen. Which part sends your action?", answer: "The keyboard sends the action. A monitor displays the result. Some workstations put the computer case elsewhere on the desk or under it.", focus: "51% 61%" } },
    { label: "Trace a key press", detail: "A keyboard sends an action. The program interprets it on the computer. The monitor shows the change. To investigate a blank screen, first separate the job of displaying an image from the job of running the program." },
  ],
  2: [
    { label: "Find the focus", detail: "Clicking inside a text field puts the keyboard's attention there. Move the mouse away and type a letter. The letter still goes to that field because it has focus." },
    { label: "Spot the caret", detail: "The thin blinking line is the caret. Press Left once and it moves one position in the text. With no selection, a new letter goes where the caret is." },
    { label: "Look at the keys", detail: "Find the keyboard in the photo. Then try holding Shift and pressing an arrow in the online draft to select text. Typing replaces the selection. Use Undo to get the original back.", image: { name: "online-typing", alt: "A learner resting both hands on a laptop keyboard", question: "Which tool sends a typed letter? Where can you see the insertion point when the editor is open?", answer: "The keyboard sends the key action. The caret is visible inside the editor on the screen.", focus: "43% 45%" } },
  ],
  3: [
    { label: "Read the sound", detail: "The waveform is a drawing of how the sound signal changes over time. Zooming in changes what you see on the screen. It does not change what was recorded." },
    { label: "Start at the microphone", detail: "The microphone is the hardware that captures sound. Compare it with the waveform in the app. If the app receives no sound, check which input device the operating system has selected.", image: { name: "online-audio", alt: "A handheld recording microphone with a rounded metal grille", question: "Where does the sound first reach this microphone?", answer: "It reaches the metal grille. Inside, the microphone changes sound into an electrical signal. The pictured microphone uses an audio connector. Other microphones, like the one in the simulation, can connect over USB.", focus: "48% 18%" } },
    { label: "Find the saved work", detail: "The application is the tool. Your saved recording contains your data. You can close the app, open a compatible file later, and use the same editor again." },
  ],
  4: [
    { label: "Spot the reader", detail: "The station reads a code on or inside the book. That code is input. It is enough for the application to look up the book, even though it is not the book's title on its own." },
    { label: "Follow the decision", detail: "Processing is the part where the program looks up the code and works out what to show. If it cannot read the code, it can display a prompt to try again." },
    { label: "Compare the screens", detail: "A checkout screen can display instructions before anyone scans an item, then change to a confirmation after a successful read. At some stations, a touch on the same screen is also input.", image: { name: "museum-input", alt: "Several self-service checkout stations along a counter", question: "Find the device that displays the checkout result. What would the program do after reading a tag?", answer: "Look at the checkout screen. The program uses the read code to find the book and display a result.", focus: "74% 63%" } },
  ],
  5: [
    { label: "Pick the active window", detail: "The window with focus receives keyboard input. With a lesson tab and a notes window open, click your notes before you type. Check which title bar or control has the focus highlight." },
    { label: "Compare another desktop", detail: "Find the row of app icons at the bottom of this desktop. It may be called a taskbar, dock or panel. When you minimize a window, look for its app icon or name to bring it back.", image: { name: "online-taskbar", alt: "An Xfce desktop with an app menu at the top and a row of app icons at the bottom", question: "Find the row of launcher icons. Which clue could tell you an app is already open?", answer: "Look for an open window entry or a running indicator on the panel. The indicator and its position can vary with the desktop.", focus: "50% 95%" } },
    { label: "Close or resize", detail: "Maximize gives the same window more room. Close ends the window and may ask you to save. Try these actions in the practice desktop and check whether the note is still there." },
  ],
  6: [
    { label: "Start at a known folder", detail: "A folder holds files and may contain other folders. Start at a folder you recognize, such as My Projects, then open each folder in order." },
    { label: "Read the breadcrumb", detail: "The location bar shows where the window is. My Projects › Maps › Archive describes a route into two nested folders. A second window can show a different location at the same time." },
    { label: "Compare two windows", detail: "Each file manager window has its own location bar. Two folders can both contain Map.txt. Check the folder route above the icons before opening or saving the map.", image: { name: "online-file-manager", alt: "Two Thunar file manager windows with different folder contents and location bars", question: "Find the location field in each window. Why could two files have the same name?", answer: "Each window has its own location field near the top. A file name can be reused inside a different folder.", focus: "64% 53%" } },
  ],
  7: [
    { label: "Choose Copy", detail: "Copy makes another file at the destination and keeps the source. If you copy a file to a USB drive, you can count one on the laptop and one on the drive." },
    { label: "Choose Move", detail: "Move changes where the file lives. Look for it in the new folder, then check that it is no longer in the original one. This is useful when you are organizing files instead of keeping a backup." },
    { label: "Connect a USB device", detail: "Find the connector going into the laptop. When a USB drive is connected, it can become another place to store a file. Copy keeps the source and adds a second file to the destination.", image: { name: "online-usb", alt: "Close-up of a hand plugging a USB connector into a laptop", question: "Find the USB connector. Where do you look to see whether a connected drive has appeared?", answer: "Look in the file manager for the drive name. A USB connector shows how a device attaches. The file manager tells you whether there is an accessible drive.", focus: "52% 56%" } },
  ],
  8: [
    { label: "Follow the instruction", detail: "The CPU follows the program's instructions. In the score model it adds one to the value being used right now. That action alone does not save an updated file." },
    { label: "Find the working value", detail: "When you open a file, the program brings information into working memory. That working copy can change while the version in storage stays the same. Turning the computer off clears temporary RAM." },
    { label: "Compare persistent storage", detail: "A hard drive keeps data on spinning disks. An SSD stores data electronically. Both can keep saved work when power is off. In the score model, Save writes the current value back to storage.", image: { name: "museum-storage", alt: "A hard drive with its cover removed, showing the disk and reading arm", question: "Find the circular part in this hard drive. What job does this drive share with an SSD?", answer: "The circular disk stores data. Both an HDD and an SSD keep saved work after the computer shuts down.", focus: "46% 49%" } },
  ],
  9: [
    { label: "Read the address", detail: "The address bar belongs to the browser. It shows where the tab is looking. A picture or paragraph inside the page is part of the website, which can be replaced by another page in the same tab." },
    { label: "Find what stays in a tab", detail: "Switching tabs changes which page you see. It does not move anything in your Downloads folder. Compare this browser screenshot with the first one and locate the tab bar and address bar in both.", image: { name: "museum-browser", alt: "Another Firefox window on Linux showing browser tabs and a web page", question: "Can you find the tab, the address and the page in this Firefox window too?", answer: "The tab and address are browser controls above the page. Find downloaded copies in the browser download list or the file manager.", focus: "44% 6%" } },
    { label: "Open a saved copy", detail: "Downloading creates a local file. Use the downloads list to find where it landed. Close the resource tab, then open the file from that folder to prove that it is a separate copy." },
  ],
  10: [
    { label: "Read the title", detail: "A visitor should be able to identify the object quickly. Read the title in the close-up. A short title and a useful fact tell someone where to start." },
    { label: "Save the label", detail: "Write your own label and save it in the Museum Mission folder with the agreed name. Close the editor to make sure you are looking for the saved version rather than an open draft." },
    { label: "Imagine a visitor", detail: "Pick a place in this gallery for your label. During the call, tell a classmate the folder and filename of the practice label. Ask them to find it and read the title and fact.", image: { name: "museum-label", alt: "A museum gallery with several exhibits a visitor can explore", question: "Choose an exhibit in this gallery. Where would you put a label so a visitor could find it?", answer: "A label near its exhibit can help the visitor match the title and a useful detail to the object.", focus: "45% 58%" } },
  ],
};
