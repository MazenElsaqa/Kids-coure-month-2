export type Observation = {
  label: string;
  detail: string;
  image?: { name: string; alt: string };
};

export const unitOneInvestigations: Record<number, [Observation, Observation, Observation]> = {
  1: [
    { label: "Find the screen", detail: "A monitor turns a signal into a picture. In a desktop setup with a separate computer, the monitor alone cannot open your drawing or process a key press." },
    { label: "Compare another lab", detail: "Look underneath and around the screens for the case, then look on the tables for input devices. Some setups have the parts fitted into one body. You can identify their jobs even when the parts are in different places.", image: { name: "museum-hardware", alt: "A computing lab with a long row of workstations and chairs" } },
    { label: "Trace a key press", detail: "A keyboard sends an action. The program interprets it on the computer. The monitor shows the change. To investigate a blank screen, first separate the job of displaying an image from the job of running the program." },
  ],
  2: [
    { label: "Find the focus", detail: "Clicking inside a text field puts the keyboard's attention there. Move the mouse away and type a letter. The letter still goes to that field because it has focus." },
    { label: "Spot the caret", detail: "The thin blinking line is the caret. Press Left once and it moves one position in the text. With no selection, a new letter goes where the caret is." },
    { label: "Replace a selection", detail: "Holding Shift and pressing an arrow selects some text in many editors. Type now and your new text replaces the selection. Try this with a practice word and use Undo to see how the original comes back." },
  ],
  3: [
    { label: "Read the sound", detail: "The waveform is a drawing of how the sound signal changes over time. Zooming in changes what you see on the screen. It does not change what was recorded." },
    { label: "Follow the system", detail: "The recording app asks the operating system to use the microphone and play sound. If the wrong microphone is selected, check the chosen input device before changing the recording itself." },
    { label: "Find the saved work", detail: "The application is the tool. Your saved recording contains your data. You can close the app, open a compatible file later, and use the same editor again." },
  ],
  4: [
    { label: "Spot the reader", detail: "The station reads a code on or inside the book. That code is input. It is enough for the application to look up the book, even though it is not the book's title on its own." },
    { label: "Follow the decision", detail: "Processing is the part where the program looks up the code and works out what to show. If it cannot read the code, it can display a prompt to try again." },
    { label: "Compare the screens", detail: "A checkout screen can display instructions before anyone scans an item, then change to a confirmation after a successful read. At some stations, a touch on the same screen is also input.", image: { name: "museum-input", alt: "Several self-service checkout stations along a counter" } },
  ],
  5: [
    { label: "Pick the active window", detail: "The window with focus receives keyboard input. With a lesson tab and a notes window open, click your notes before you type. Check which title bar or control has the focus highlight." },
    { label: "Hide your work safely", detail: "Minimize gets a window out of the way while its contents stay open. Use the taskbar, panel or dock to bring it back. Look for the icon or the app name." },
    { label: "Close or resize", detail: "Maximize gives the same window more room. Close ends the window and may ask you to save. Try these actions in the practice desktop and check whether the note is still there." },
  ],
  6: [
    { label: "Start at a known folder", detail: "A folder holds files and may contain other folders. Start at a folder you recognize, such as My Projects, then open each folder in order." },
    { label: "Read the breadcrumb", detail: "The location bar shows where the window is. My Projects › Maps › Archive describes a route into two nested folders. A second window can show a different location at the same time." },
    { label: "Check the full path", detail: "Two folders can contain Map.txt because the full paths differ. Compare the location bar before opening or saving so you keep the expected copy." },
  ],
  7: [
    { label: "Choose Copy", detail: "Copy makes another file at the destination and keeps the source. To check, count one file on the laptop and one on the USB drive. Editing the copy later does not edit the original." },
    { label: "Choose Move", detail: "Move changes where the file lives. Look for it in the new folder, then check that it is no longer in the original one. This is useful when you are organizing files instead of keeping a backup." },
    { label: "Check the name", detail: "Rename changes how the file is labelled. Its contents stay the same. Search for the new name, then reopen the file to check that you found the expected version." },
  ],
  8: [
    { label: "Follow the instruction", detail: "The CPU follows the program's instructions. In the score model it adds one to the value being used right now. That action alone does not save an updated file." },
    { label: "Find the working value", detail: "When you open a file, the program brings information into working memory. That working copy can change while the version in storage stays the same. Turning the computer off clears temporary RAM." },
    { label: "Compare persistent storage", detail: "A hard drive keeps data on spinning disks. An SSD stores data electronically. Both can keep saved work when power is off. In the score model, Save writes the current value back to storage.", image: { name: "museum-storage", alt: "A hard drive with its cover removed, showing the disk and reading arm" } },
  ],
  9: [
    { label: "Read the address", detail: "The address bar belongs to the browser. It shows where the tab is looking. A picture or paragraph inside the page is part of the website, which can be replaced by another page in the same tab." },
    { label: "Find what stays in a tab", detail: "Switching tabs changes which page you see. It does not move anything in your Downloads folder. Compare this browser screenshot with the first one and locate the tab bar and address bar in both.", image: { name: "museum-browser", alt: "Another Firefox window on Linux showing browser tabs and a web page" } },
    { label: "Open a saved copy", detail: "Downloading creates a local file. Use the downloads list to find where it landed. Close the resource tab, then open the file from that folder to prove that it is a separate copy." },
  ],
  10: [
    { label: "Read the title", detail: "A visitor should be able to identify the object quickly. Compare the close-up label with a gallery view. A short title and a useful fact are enough to tell someone where to start.", image: { name: "museum-label", alt: "A museum gallery with several exhibits a visitor can explore" } },
    { label: "Save the label", detail: "Write your own label and save it in the Museum Mission folder with the agreed name. Close the editor to make sure you are looking for the saved version rather than an open draft." },
    { label: "Test with a partner", detail: "Tell a partner the folder and filename without opening the file for them. Ask them to read the title and fact. If they find a different copy, check the path and the saved version together." },
  ],
};
