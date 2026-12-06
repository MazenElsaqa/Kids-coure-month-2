type Homework = {
  title: string;
  minutes: number;
  steps: [string, string, string];
  deliverable: string;
  check: string;
};

export type OnlineLesson = {
  cue: string;
  host: string;
  practice: [string, string, string];
  homework: Homework;
};

export const unitOneOnline: Record<number, OnlineLesson> = {
  1: {
    cue: "Connect the parts for a station where you can type a label and show an image.",
    host: "Share the workstation photos first. Ask learners to point with their own finger or name the device in chat. Then share the simulated station and connect one device at a time.",
    practice: [
      "In the browser activity, build a station where you can type a label and show an image. Use drag or tap the devices.",
      "Switch to Record a guide. Predict the additional part, connect it and check whether the station can record.",
      "Show the connected station and explain one device that sends information and one that presents a result.",
    ],
    homework: {
      title: "Make a workstation postcard",
      minutes: 12,
      steps: [
        "Draw a computer setup for recording a story. Use paper, a drawing app, or the station in the activity as your starting point.",
        "Label the keyboard, monitor, microphone and computer. Draw an arrow from the microphone to the computer and a second arrow from the computer to the screen.",
        "Add a speech bubble explaining which device your voice reaches first and where you would see the recording.",
      ],
      deliverable: "One drawing, digital postcard or annotated activity screenshot.",
      check: "Check four labels, two arrows and a note that says the microphone captures sound and the screen displays the recording.",
    },
  },
  2: {
    cue: "Put the caret between the M and s in Mseum. Watch where the u lands.",
    host: "Enlarge the draft before screen sharing. Move the pointer away after placing the caret. Have learners predict where the next letter will appear.",
    practice: [
      "Focus the draft in the browser activity. Put the caret at the missing letter, then fix Orbit Museum.",
      "Press Enter after the title and write one short fact. Open the extra controls, click the exhibit card once, then open it and scroll. Try moving the practice file.",
      "Explain the difference between moving the caret and changing the letters. Point to which action moved the file.",
    ],
    homework: {
      title: "Be the museum copy editor",
      minutes: 10,
      steps: [
        "Write Moon Mseum on paper or in any text box. Mark the place where the missing u should go.",
        "Make a corrected version with the title Moon Museum and a fact about the Moon on a new line.",
        "Add two notes about the keys you would use. Say which key moves the caret and which adds a new line.",
      ],
      deliverable: "A before-and-after drawing, a short text with notes, or two cropped screenshots.",
      check: "Check the corrected title and the new line. Explain that an arrow key moves the caret and Enter starts a new line.",
    },
  },
  3: {
    cue: "Follow one or two taps through the recorder. Predict what happens when the app is denied microphone access.",
    host: "Use the waveform screenshot and the recording simulation on screen share. Invite learners to mime a clap and predict the next stage. The activity works without microphone permission.",
    practice: [
      "Use the recording booth to match the microphone, operating system, recording app and recording file to their jobs.",
      "Step through the recording. Compare the one-tap and two-tap waveforms. Export Story.wav and play the example.",
      "Swap two labels on purpose. Explain why they no longer match before correcting them.",
    ],
    homework: {
      title: "Storyboard a recording",
      minutes: 12,
      steps: [
        "Make four panels on paper or in a drawing app. Start with someone clapping or saying hello.",
        "Label a microphone, an operating system, a recording app and a saved audio file. Draw arrows to show the journey.",
        "Circle the panel for the hardware and add one sentence about which item a friend would reopen to hear the recording.",
      ],
      deliverable: "A four-panel drawing or slide. You can also read your storyboard aloud in the next class.",
      check: "Give each part its own job. The microphone captures sound, the system lets the app use it, the app shows and exports the audio, and the exported file can be played.",
    },
  },
  4: {
    cue: "Choose Writer or Calculator. Predict the result, then send Enter.",
    host: "Ask learners to predict the result in chat before running the signal. Step through Keyboard, Computer and Screen, then swap apps and repeat the same key.",
    practice: [
      "Trace Enter in both apps first. Then open Classify the devices and choose a headset, a webcam and a touchscreen to compare their roles.",
      "Run Enter in Writer and Calculator. Step through the signal and record the result for each app.",
      "Tell the class what stayed the same and what changed. Include what the app did between the key and screen.",
    ],
    homework: {
      title: "Draw a machine’s secret journey",
      minutes: 12,
      steps: [
        "Pick a library scanner, a game controller, or a touchscreen ticket machine. Draw or name the action someone takes.",
        "Draw three connected panels for the input, what the program does, and the result someone sees or hears.",
        "Add one alternative input and predict how the result would change. For a library scanner, try a code the app cannot read.",
      ],
      deliverable: "One illustrated signal journey with arrows and a second prediction.",
      check: "Both journeys show an input, a program action and a visible or audible result. For example, the program may look up a title or ask you to try again.",
    },
  },
  5: {
    cue: "Hide the Writer window. Find it on the taskbar and bring it back.",
    host: "Share the simulated desktop while keeping the call open. Ask learners where Writer went after Minimize and collect predictions in chat before restoring it.",
    practice: [
      "Type a practice note in Writer. Open Calculator from the app menu, minimize Writer and use the taskbar to bring it back.",
      "Maximize and restore the window. Point to what changed and read the note to see what stayed the same.",
      "Close the simulation window and use its launcher to open it again. Explain how this differs from restoring an already open window.",
    ],
    homework: {
      title: "Where did the window go?",
      minutes: 10,
      steps: [
        "Show Writer before and after Minimize using two drawings or two cropped screenshots from the practice desktop.",
        "Circle the taskbar button that brings Writer back. Draw or capture the restored window as the third view.",
        "Write one sentence explaining what would be different if you used Close instead.",
      ],
      deliverable: "A three-panel comic or screenshot strip with a sentence underneath.",
      check: "Show the same note before and after restore. Explain how Minimize keeps a window open and Close may ask you to save first.",
    },
  },
  6: {
    cue: "Two files have the same name. Open both and compare their folder paths.",
    host: "Share the browser file manager. Let learners direct you by naming the next folder in chat. Make the breadcrumb large before asking which Map.txt is the exhibition route.",
    practice: [
      "Open Map.txt in Downloads, then open Map.txt in My Projects → Maps. Read each one.",
      "Create Archive under Maps. Use New Index.txt, write a hint, save it, and close the index editor.",
      "Return to Index.txt by following its full path. Read the hint to prove you reopened the saved copy.",
    ],
    homework: {
      title: "Leave a map trail",
      minutes: 12,
      steps: [
        "Draw a folder tree or make practice folders in a place your teacher approves. Create two folders named Maps and Old Maps.",
        "Put a paper Map.txt in each folder, or use the supplied practice text file in the lab and make two digital copies. Give the two maps different titles inside.",
        "Write the path to the new map and a clue a classmate can use to check they found it.",
      ],
      deliverable: "One folder tree or two cropped screenshots, plus the path and the clue.",
      check: "Your path identifies a single Map.txt even though both files share the same name.",
    },
  },
  7: {
    cue: "Send a file to another folder and watch the count at both ends.",
    host: "Use only the practice files in the website. Ask learners to predict both folder counts in chat before choosing Copy or Move.",
    practice: [
      "Copy the practice file from Downloads to My Projects. Check the source and destination counts.",
      "Type Guide-draft as the new name, then open the copy to check its contents. Put it in Trash and restore it to My Projects.",
      "Use Reset trial to return to one Guide.txt in Downloads. Run Move and compare both folder counts with Copy.",
    ],
    homework: {
      title: "Keep an original safe",
      minutes: 12,
      steps: [
        "Start with one practice file in the browser activity or a paper token named Guide.txt. Draw or show two folders.",
        "Copy the guide to the second folder. Rename that copy Guide-draft.txt and record what each folder holds.",
        "Start over and move Guide.txt instead. Record both folders again, then show a practice file going to Trash and being restored.",
      ],
      deliverable: "Two labelled before-and-after drawings or activity screenshots, with one Restore arrow or note.",
      check: "Show both folder counts after Copy and Move. Show the renamed copy and point to the folder where Restore returned it.",
    },
  },
  8: {
    cue: "Change the score in RAM. Predict whether the change will survive a restart.",
    host: "Share the score model and point to CPU, RAM and storage before clicking. Use only the simulation for restarts so everyone stays in the call.",
    practice: [
      "Open the score, run Add 1, and predict what will reopen after a simulated restart without saving.",
      "Reopen the first score. Switch to With Save to start from 10 again. Add 1, predict, save, restart and reopen.",
      "Compare the two results and tell the class which action changed storage.",
    ],
    homework: {
      title: "Run the score experiment",
      minutes: 12,
      steps: [
        "Open the score in the activity and add 1. Predict the number you will see after a restart without Save.",
        "Test it. Repeat with Save before the simulated restart. Write down the actual number after each reopening.",
        "Copy the two rows from Restart results. Include the starting value, your prediction, the saved value before restart and what reopened in both trials.",
      ],
      deliverable: "A two-row prediction and results table on paper or in a message, with a sentence about Save.",
      check: "Your table shows when the CPU changed the working score and when storage changed.",
    },
  },
  9: {
    cue: "Download the Moon card, switch tabs, and find the saved copy again.",
    host: "Share the practice browser first so learners can try without downloading. If demonstrating the real file, share just the relevant window and open the provided Moon card.",
    practice: [
      "Open Resource page. Find the address bar, then choose the source that matches the teacher’s expected resource.",
      "Download in the model. Close the resource tab, open the copy from Downloads and say why the site still has its original.",
      "Move the copy to My Projects and open it there. Try the practice upload, or download the real image if your device allows it.",
    ],
    homework: {
      title: "Deliver the Moon Observer Card",
      minutes: 12,
      steps: [
        "Use the Moon card in the lesson. Follow its route from the resource tab to Downloads in the practice browser or on your device.",
        "Return to the lesson tab. Reopen the saved card or show where it can be reopened in the activity.",
        "Draw three arrows or take cropped screenshots showing the resource, the download, and the saved file named MoonObserverCard.webp.",
      ],
      deliverable: "A short download trail. Show only the practice file and its name if you use screenshots.",
      check: "Someone can tell the web page and the downloaded copy apart from your evidence.",
    },
  },
  10: {
    cue: "Save a label, close the editor, then find and reopen the saved file.",
    host: "Share a new practice label, then hide the editor and let learners direct you using folder names. Invite them to use the browser activity on their own devices.",
    practice: [
      "Open Writer and invent a new exhibit. Add its title and one useful detail. Choose Museum Mission as the save location.",
      "Close the editor and reopen the file by following the path. Read the saved title and fact aloud.",
      "Explain which action provided input, what the editor did, and what the screen showed.",
    ],
    homework: {
      title: "Open your own mini museum",
      minutes: 15,
      steps: [
        "Invent an exhibit. In the mission write its title and one fact, then save it as ExhibitionLabel.txt.",
        "Close the editor, open Museum Mission, and reopen the saved label. Download it if your device allows, or capture the reopened label.",
        "Write the folder path and one sentence about how you checked the saved version. On paper, you can sketch the label and draw the save, close and reopen sequence.",
      ],
      deliverable: "Hand in the reopened text file or a screenshot showing its folder path. For the paper route, show the label and a diagram of where you would save and reopen it.",
      check: "Include a readable title and detail. For digital work, show that you reopened the latest version. For paper work, label the folder and the steps you would follow.",
    },
  },
};
