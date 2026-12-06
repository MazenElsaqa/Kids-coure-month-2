type TopicPhoto = { name: string; label: string; look: string };
type TopicVisual = { arrangement?: "compare" | "tree" | "sequence"; photo?: TopicPhoto; activity?: string };
const photo = (name: string, label: string, look: string): TopicPhoto => ({ name, label, look });

export const unitOneTopicVisuals: Record<number, TopicVisual[]> = {
  1: [
    { photo: photo("unit1-tower", "Front face of a separate desktop computer case", "Find the round power button. The monitor and its cable attach separately.") },
    { photo: photo("laptop", "Laptop with screen, keyboard and pointing controls in one body", "Find the keyboard and the flat pointing surface below it.") },
    { arrangement: "compare", photo: photo("speakers", "Two separate desktop speakers", "Trace the wires back toward the computer. A screen has a separate job.") },
    { arrangement: "compare", photo: photo("online-audio", "Handheld microphone with a metal grille", "Sound reaches the grille. The microphone turns it into an audio signal.") },
    { photo: photo("board", "Motherboard with long memory slots and sockets", "Look for the long slots next to the components. The board connects parts.") },
    {},
  ],
  2: [
    { photo: photo("mouse", "Two mouse buttons with a wheel between them", "Point to the primary button. Use the practice card to test one and two clicks."), activity: "activity" },
    { photo: photo("trackpad", "Laptop trackpad with a flat touch surface and buttons", "Point to the surface your fingers move across. Try drag and scroll in the practice card."), activity: "activity" },
    {},
    {},
    {},
  ],
  3: [
    { arrangement: "compare" },
    {},
    { arrangement: "compare" },
    { arrangement: "tree" },
    { arrangement: "compare", activity: "teach-example" },
  ],
  4: [
    {},
    { arrangement: "compare", photo: photo("unit1-io-keyboard", "Keyboard with rows of physical keys", "Choose a key, then point to where its action enters the computer."), activity: "device-guide" },
    { arrangement: "compare", photo: photo("webcam", "Webcam with a central camera lens", "Find the lens where light enters."), activity: "device-guide" },
    { arrangement: "compare", photo: photo("scanner", "Flatbed scanner with its lid open", "The drawing lies on the glass while the scanner makes a digital image."), activity: "device-guide" },
    { arrangement: "compare", photo: photo("unit1-io-laser", "Laser printer with an output tray", "Find the tray where a printed page appears."), activity: "device-guide" },
    { arrangement: "compare", photo: photo("touchscreen", "Phone displaying a keyboard on a touch-sensitive screen", "The screen displays the keys and also senses your tap."), activity: "device-guide" },
    { arrangement: "tree" },
  ],
  5: [
    { arrangement: "compare", photo: photo("real5-desktop", "Xubuntu screen showing a window over desktop wallpaper", "Use the bottom edge of the open file window to separate the window from the desktop behind it.") },
    {},
    { photo: photo("online-taskbar", "Fedora XFCE desktop with an app launcher and panels", "Look for the row of icons. In the simulator, the status below each name tells you what is open.") },
    { arrangement: "compare" },
    { arrangement: "tree", activity: "study" },
  ],
  6: [
    { photo: photo("files-ui", "Two file manager windows with folders and location bars", "The address is above the icons. Each window can point to a different folder.") },
    { arrangement: "tree" },
    { arrangement: "compare" },
    {},
    { arrangement: "compare" },
  ],
  7: [
    { arrangement: "tree" },
    {},
    { arrangement: "compare" },
    {},
    { arrangement: "compare" },
  ],
  8: [
    { photo: photo("unit1-processor", "Close-up of an Intel CPU with its model printed on top", "The metal top is visible here. A cooler often covers the CPU in a real computer.") },
    { photo: photo("ram", "Red RAM module with a row of gold contacts", "Find the contacts that slot into the motherboard.") },
    { photo: photo("ssd", "An SSD module fitted to a laptop motherboard", "Look for the slim board with a white label and a screw at its end.") },
    { arrangement: "compare" },
    {},
  ],
  9: [
    { arrangement: "tree", photo: photo("real9-browser", "Firefox controls above a Wikipedia page", "Find the tab and address bar above the page. Wikipedia is the site.") },
    { photo: photo("museum-browser", "Firefox on Linux with a tab above the address field", "Check the address field for the selected tab before switching.") },
    { arrangement: "compare" },
    {},
    {},
  ],
  10: [
    { arrangement: "compare" },
    { arrangement: "tree" },
    {},
    {},
    {},
  ],
};
