export const firstUnitPath = "/units/first-computer";

type Question = {
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
};

type Topic = { title: string; text: string; example: string };

type FirstLesson = {
  slug: string;
  title: string;
  summary: string;
  scene: "scratch" | "desktop" | "files" | "browser";
  topics: Topic[];
  teacher: { ask: string; listenFor: string; misconception: string; exit: string };
  worked: string[];
  practice: { title: string; steps: string[]; check: string; stretch: string };
  quiz: Question[];
};

export const firstLessons: FirstLesson[] = [
  {
    slug: "meet-your-computer",
    title: "Meet Your Computer",
    summary: "Make a robot move, then explore the parts that let you control it.",
    scene: "scratch",
    topics: [
      { title: "Hardware is the equipment", text: "Hardware means the physical parts of a computer. The keyboard gives you keys to press. The mouse or trackpad moves a pointer. The screen shows pictures and words. A laptop combines these parts in one case. A desktop computer can have them as separate pieces.", example: "Point to your keyboard, trackpad or mouse, and screen. Tell a partner one job each part does." },
      { title: "Software tells a computer what to do", text: "Software is the programs a computer can run. A drawing app and Scratch are examples. In Scratch, a project contains the pictures, sounds and instructions you put together. The Scratch editor opens the project so you can run it or change it.", example: "The keyboard is hardware. Scratch is software. The robot project is work you can open in Scratch." },
      { title: "A project can wait for a signal", text: "The Scratch stage is where you see your project run. A character on the stage is called a sprite. An event is something that happens, such as a flag click. The green flag starts scripts with the green-flag block. Scratch then follows the blocks attached below it in order.", example: "If a script says to start on the green flag, move 40 steps, and say Hello, the sprite moves before showing its speech bubble." },
    ],
    teacher: { ask: "What will the robot do after the green flag? What part of your computer lets you click it?", listenFor: "The pointer device helps click the flag. The program then runs its flag script and the screen shows the result.", misconception: "Children may call the project the app. Open two different projects in the same Scratch editor to show that the app can open different work.", exit: "Name one part you touched, one program you used, and one thing the sprite did." },
    worked: ["Point to the keyboard, pointer device and screen on the classroom computer.", "In the model, read the flag, move and say blocks from top to bottom. Predict where the robot will end up.", "Click the green flag and compare the movement and speech bubble with your prediction."],
    practice: { title: "Run a project in the real Scratch editor", steps: ["Open the Scratch editor. Download the starter project, then choose File → Load from your computer and select FirstRobot.sb3.", "Press the green flag. Point to the stage, the moving sprite and the script that ran.", "Change the number in the move block. Predict what will happen and press the flag again."], check: "Show a partner two different move values and explain what changed on the stage.", stretch: "Change the words in the speech bubble and predict whether the movement will change." },
    quiz: [
      { prompt: "Which item is hardware?", choices: ["A Scratch script", "A keyboard", "A saved project"], answer: 1, explanation: "The keyboard is a physical part of the computer." },
      { prompt: "What does the Scratch editor let you do?", choices: ["Charge the computer", "Open, change and run a project", "Move paper files"], answer: 1, explanation: "Scratch is the software used to work on the project." },
      { prompt: "Where do you see the sprite perform?", choices: ["On the stage", "In the download list", "On the keyboard"], answer: 0, explanation: "The stage displays the running project." },
      { prompt: "The blocks are flag, move, say Hello. What happens first after clicking the flag?", choices: ["The sprite speaks", "The sprite moves", "The computer saves the file"], answer: 1, explanation: "The move block comes first beneath the flag." },
      { prompt: "You change move 40 to move 80. What should change?", choices: ["The distance the sprite moves", "The words in its bubble", "The keyboard"], answer: 0, explanation: "The number belongs to the move block, so it changes the movement distance." },
    ],
  },
  {
    slug: "mouse-keyboard-desktop",
    title: "Mouse, Keyboard & Desktop",
    summary: "Control the pointer, manage a window and type a message for your sprite.",
    scene: "desktop",
    topics: [
      { title: "The pointer and the keyboard have different jobs", text: "Moving a mouse or sliding a finger on a trackpad moves the pointer. A click selects something or activates a button. Dragging means pressing and holding while moving. Scrolling moves through content that does not all fit on screen. The keyboard can enter text and send actions.", example: "Click the text box, type Go robot, then use Backspace to remove the last letter and type it again." },
      { title: "The desktop is your workspace", text: "The desktop is the main screen where you can see app shortcuts and open windows. A window displays an app or document. The taskbar or dock helps you switch between apps. Your classroom device may put these controls in a different place from the practice desktop.", example: "Open Scratch and switch to a drawing app. Both apps can stay open at the same time." },
      { title: "Minimize, switch and close", text: "Minimize hides the window while the app stays open. Switch to it to see it again. Close ends that window and may ask whether to save your changes. Clicking a text box gives it focus, which means it receives the keys you type.", example: "If the Scratch window disappears after you minimize it, select its taskbar icon to bring it back." },
    ],
    teacher: { ask: "What can you try when you type but nothing appears? How would you bring back a minimized window?", listenFor: "Click or tab to the text box for focus. Use the taskbar or dock to bring back the running app.", misconception: "Minimizing does not delete the project or close the app. Demonstrate by hiding a window and restoring the same typed message.", exit: "Show how to hide and restore a window without closing it." },
    worked: ["Open the practice Scratch window. Point out the title bar and its close and minimize buttons.", "Click inside the message field, type Go robot!, and use Backspace and Space while editing it.", "Minimize the window, then restore it from the taskbar and check the message."],
    practice: { title: "Manage a window and edit real Scratch text", steps: ["Open the Scratch project and edit the text in its say block. Try Space and Backspace.", "Open a second app window. Switch to it and then back to Scratch using your taskbar or dock.", "Minimize Scratch, restore it, then run the project to check the new text."], check: "Show exactly where the cursor must be for the typing to change the block.", stretch: "Use Tab to reach a control and Enter or Space to activate a focused button." },
    quiz: [
      { prompt: "Which action moves a block while you hold it?", choices: ["Scroll", "Drag", "Type"], answer: 1, explanation: "Dragging moves the object while the pointer button is held." },
      { prompt: "What should you do before typing into a text field?", choices: ["Close its window", "Click or tab into the field", "Minimize the app"], answer: 1, explanation: "The field needs focus to receive your keystrokes." },
      { prompt: "What does Minimize do?", choices: ["Hides the window temporarily", "Deletes the project", "Exits the computer"], answer: 0, explanation: "The app stays open and you can usually restore it from the taskbar or dock." },
      { prompt: "You want to fix the character just before the cursor. Which key helps?", choices: ["Space", "Shift", "Backspace"], answer: 2, explanation: "Backspace removes the character immediately before the text cursor." },
      { prompt: "You need to read lower down a long web page. Which action helps?", choices: ["Scroll", "Close", "Rename"], answer: 0, explanation: "Scrolling changes the part of the page you can see." },
    ],
  },
  {
    slug: "files-folders-saving",
    title: "Files, Folders, Save & Reopen",
    summary: "Save a project in the right folder, close it, and find the same version again.",
    scene: "files",
    topics: [
      { title: "A file is a piece of saved work", text: "A file is a named piece of information your computer can store. A folder holds files and sometimes other folders. An app opens the file so you can look at it or change it. The ending of the file name is called the extension. Scratch project files use .sb3.", example: "In My Projects → Robot.sb3, My Projects is the folder. Robot.sb3 is a file inside it." },
      { title: "A name and a location work together", text: "A clear name helps you recognize work. A location tells you which folder to look in. Two folders can each contain a different file with the same name. In a browser, Scratch might download a project to Downloads first, depending on the browser settings.", example: "A project named Robot.sb3 in Downloads can be moved to My Projects after you save it." },
      { title: "Editing and saving are different actions", text: "Editing changes the project you are working on. Saving creates or updates a saved version. When you reopen from a saved file, the editor loads that version. Some apps save automatically. In our practice model, changes only reach the folder when you use Save.", example: "Save a project while its badge is blue. Change the badge to pink without saving. If you close and reopen the saved copy, its badge is blue." },
    ],
    teacher: { ask: "Two places show Robot.sb3. What else do you need to know to pick the correct file?", listenFor: "Check its folder and, if needed, open the file and check what is in it.", misconception: "A pupil may assume editing always changes the saved copy. Compare the two badge colors on screen and explicitly say the simulator uses manual saving.", exit: "Given a file name and a folder, show where you would open the file." },
    worked: ["Create My Projects in the practice file manager. Name the project Robot.sb3.", "Save while the badge is blue. Change it to pink and compare the open project with the saved file.", "Close without saving. Open Robot.sb3 from My Projects and explain why its badge is blue."],
    practice: { title: "Save and reopen a Scratch project file", steps: ["Create a My Projects folder in the classroom file manager.", "In Scratch choose File → Save to your computer. If it lands in Downloads, move the .sb3 file to My Projects and give it a clear name.", "Use File → Load from your computer to open the saved file. Run it and check that it is the version you expected."], check: "Point to the folder and file, reopen the saved project, and show a change that you know was saved.", stretch: "Save a second version with a different name and show how to tell the two copies apart." },
    quiz: [
      { prompt: "Which one is the Scratch project file?", choices: ["My Projects", "Robot.sb3", "The taskbar"], answer: 1, explanation: "The .sb3 extension identifies a Scratch project file in this example." },
      { prompt: "Why use a folder?", choices: ["To keep related files together", "To run the green flag", "To type faster"], answer: 0, explanation: "Folders help you organize and find saved work." },
      { prompt: "You saved a blue badge, changed it to pink and closed without saving. What color returns when you reopen?", choices: ["Pink", "Blue", "Neither color"], answer: 1, explanation: "The last saved version still has the blue badge." },
      { prompt: "Where might a browser put an exported file first?", choices: ["The Scratch stage", "The camera", "Downloads"], answer: 2, explanation: "Many browsers use Downloads unless another location is chosen." },
      { prompt: "Two files have the same name. What helps you tell them apart?", choices: ["Their folder locations and contents", "The keyboard color", "The number of open tabs"], answer: 0, explanation: "The file name alone does not tell you which folder or version you have." },
    ],
  },
  {
    slug: "browser-downloads-projects",
    title: "Browser, Downloads & Projects",
    summary: "Follow a project from a browser tab to Downloads and into your project folder.",
    scene: "browser",
    topics: [
      { title: "Browsers open web pages", text: "A browser is an app that opens pages on the web. A website is a group of related pages. A tab keeps a page available inside a browser window. The address bar displays the page address. You can use different tabs to keep the lesson and the Scratch editor open together.", example: "Switch from the lesson tab to Scratch and back. The tabs show different pages inside the same browser window." },
      { title: "Downloads and uploads move in different directions", text: "A download brings a copy from a website to your device. An upload sends a file from your device to a service. Opening a file locally in the classroom editor is a different action from choosing to publish or share it. Only share work when your teacher tells you where it can go.", example: "Getting a teacher's starter file is a download. Sending your project to a classroom assignment service is an upload." },
      { title: "Keep project files where you can find them", text: "Check the name and extension before opening a download, and use files from a source your teacher approved. Move changes where a file lives. Copy makes a second file and the original stays put. The download list can help you find the copy that landed on your computer.", example: "Move FirstRobot.sb3 from Downloads to My Projects. Then open it from My Projects instead of searching the browser tab." },
    ],
    teacher: { ask: "Which way did the file move? What would you do if the file name or source looked unfamiliar?", listenFor: "A download goes to the device. Pause and check with the teacher when the source or file is unexpected.", misconception: "The learner may think a downloaded file lives in the tab. Close the practice tab and find the file by its folder instead.", exit: "Explain the steps from a link to a project you can open again." },
    worked: ["Switch between the two practice tabs and point to the address bar.", "Download the example into the practice Downloads folder and locate it by name.", "Move it to My Projects, open it and describe which folder holds the file now."],
    practice: { title: "Download and organize a real Scratch project", steps: ["Keep this lesson open and open the Scratch editor in another tab.", "Download the starter file from the lesson. Find FirstRobot.sb3 using your browser’s download list or the Downloads folder.", "Move it into My Projects. Open Scratch and load the file from My Projects, then press the green flag."], check: "Show the project inside the folder and then show it running in Scratch.", stretch: "Make a copy for a second experiment and check that the original is still in its folder." },
    quiz: [
      { prompt: "What app opens web pages?", choices: ["A web browser", "A folder", "A keyboard"], answer: 0, explanation: "The browser is the software that opens and displays web pages." },
      { prompt: "You bring a starter file from a website to your computer. What is that action?", choices: ["Upload", "Download", "Rename"], answer: 1, explanation: "In a download, a copy arrives on your device." },
      { prompt: "What does Move do to a file?", choices: ["Makes two copies", "Changes which folder holds it", "Publishes it online"], answer: 1, explanation: "Moving relocates the file. Copying keeps the original and makes another copy." },
      { prompt: "You see an unexpected download from a site you do not know. What should you do first?", choices: ["Open it", "Send it to a friend", "Ask your teacher before opening it"], answer: 2, explanation: "Check unfamiliar sources and files before opening them." },
      { prompt: "Where can you look for FirstRobot.sb3 just after downloading it?", choices: ["On the Scratch stage", "The browser’s download list or Downloads folder", "The Scratch blocks palette"], answer: 1, explanation: "Both places can help you locate the downloaded copy." },
    ],
  },
];
