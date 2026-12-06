import { enhancedNetworks } from "./course/networks";
import type { ImageClue, LessonPresentation } from "./unitTwo";

function photo(
  name: string, alt: string, detail: string, point: ImageClue["point"], ratio: string, prompt: string, answer: string,
): ImageClue {
  return { asset: `network-${name}`, alt, detail, point, ratio, prompt, answer };
}

type TopicDiagram = LessonPresentation["theory"][number];
const route = (...cells: TopicDiagram["cells"]): TopicDiagram => ({ layout: "sequence", cells });
const compare = (...cells: TopicDiagram["cells"]): TopicDiagram => ({ layout: "compare", cells });

type NetworkTeaching = {
  number: number;
  title: string;
  photos: LessonPresentation["photos"];
  theory: TopicDiagram[];
  demo: string;
  predict: string;
  explanation: string;
  check: string;
  host: string;
  homework: LessonPresentation["online"]["homework"];
};

function presentation(data: NetworkTeaching): LessonPresentation {
  const lesson = enhancedNetworks[data.number - 16];
  return {
    title: data.title, photos: data.photos, theory: data.theory,
    teaching: {
      goal: lesson.exit,
      materials: "Screen share, the browser lab, and paper or class chat for predictions.",
      misconception: data.predict,
      check: data.check,
      ifUnsure: "Run both cases from the same starting point, changing only one setting. Ask the class to read the result aloud.",
      example: { title: data.demo, explanation: data.explanation, trace: lesson.practice },
      selfCheck: { question: lesson.opening, answer: data.explanation },
      challenge: data.check,
    },
    online: { cue: data.predict, host: data.host, practice: lesson.practice, homework: data.homework },
  };
}

const plans: NetworkTeaching[] = [
  {
    number: 16, title: "Find the antenna and cable connectors",
    photos: [
      photo("router", "Home network box with an antenna and front status lights", "Antenna", [67, 29], "1320 / 880", "Which part can send and receive radio signals?", "The antenna carries radio signals. The status lights report different connections."),
      photo("ethernet", "Two Ethernet plugs with visible metal contacts", "Metal contacts", [16, 69], "1320 / 771", "Where does the plug make contact with the socket?", "The metal contacts complete the wired connection when the plug fits the port."),
    ],
    theory: [
      route(["Sender", "Laptop"], ["Local network", "Shared link"], ["Receiver", "Classroom printer"]),
      compare(["Ethernet", "Signals along a cable"], ["Wi-Fi", "Signals over radio"]),
      compare(["Local route", "Laptop → printer"], ["Outside route", "Laptop → router → public site"]),
      route(["Switch", "Joins wired devices"], ["Access point", "Joins Wi-Fi devices"], ["Router", "Links different networks"]),
      compare(["Outside link down", "Local printer may still work"], ["Laptop disconnected", "Both test tasks stop"]),
    ],
    demo: "Follow a local and an outside route",
    predict: "Predict what happens to the printer and the website when only the outside link is turned off.",
    explanation: "If the local network and printer are available, the print job stays inside the classroom. A fresh public page uses the router and the outside link.",
    check: "Leave the outside internet off and switch from Wi-Fi to Ethernet. Ask the class which route changed.",
    host: "Ask for two predictions in chat. Turn off only the outside link, click both tasks, then point to the last node each one reaches.",
    homework: { title: "Map a school library network", minutes: 12, steps: ["Draw a laptop, a Wi-Fi access point, a wired printer and a router in a fictional library.", "Draw the print path in one colour and the path to a new website in another.", "Cross out only the outside link and mark the task that still works."], deliverable: "A labelled network map and two short predictions.", check: "Both links start at the laptop, and only the website uses the outside connection." },
  },
  {
    number: 17, title: "Follow sound to two Bluetooth devices",
    photos: [
      photo("earpiece", "Bluetooth earpiece with an ear hook and microphone arm", "Earpiece", [37, 56], "1320 / 753", "Which part sits by the listener’s ear?", "The earpiece turns received audio data into sound; the microphone can send voice back."),
      photo("speaker", "Hand holding a portable JBL Bluetooth speaker", "Speaker grille", [54, 56], "960 / 940", "Where would you hear the sound coming from?", "Air moves through the grille as the speaker plays. Find the matching name before choosing that device."),
    ],
    theory: [
      route(["Saved sound", "Already on device"], ["Bluetooth", "Nearby radio link"], ["Headphones", "Make sound"]),
      compare(["Matching label", "Lab Speaker · 42"], ["Lookalike", "Lab Speaker · 24"]),
      compare(["Paired", "Devices recognize each other"], ["Selected output", "This is where audio goes"]),
      route(["Discover", "See the name"], ["Pair", "Confirm the intended device"], ["Connect", "Ready to send"]),
      route(["Online song", "Internet gets the recording"], ["Computer", "Chooses output"], ["Bluetooth", "Carries audio locally"]),
    ],
    demo: "Pair and then choose the audio output",
    predict: "After pairing, predict where a saved sound will play before you change the output.",
    explanation: "Pairing and output selection are separate. A saved sound can use Bluetooth and a selected headset with Wi-Fi off.",
    check: "Show an unexpected label and ask the child to explain what evidence would confirm the intended device.",
    host: "Compare the 24 and 42 labels aloud. Play the same beep once on each simulated output while students label the two routes.",
    homework: { title: "Make an audio troubleshooting card", minutes: 10, steps: ["Make two device labels that look similar and circle the one your fictional class approved.", "Draw where a saved sound goes before and after switching the audio output.", "Explain what extra link you would need to play a new song from an online service."], deliverable: "Two labels, two signal paths and one troubleshooting rule.", check: "The chosen output appears at the end of each path. Your rule includes checking the label." },
  },
  {
    number: 18, title: "Compare local switch ports and an ocean cable ship",
    photos: [
      photo("switch", "Wired network switch with a row of front Ethernet ports", "Front Ethernet ports", [65, 83], "1024 / 768", "Where would the Ethernet cables plug in?", "The ports link devices within a local network. Routers take responsibility for traffic between networks."),
      photo("ship", "Cable-laying ship René Descartes in a harbour", "Cable installation ship", [52, 61], "1253 / 940", "How might a cable reach the sea floor?", "Special ships can lay and repair underwater cables used to connect networks across oceans."),
    ],
    theory: [
      route(["Home network", "Sends packets"], ["Other networks", "Forward toward destination"], ["Server network", "Receives packets"]),
      compare(["Packet 1", "RAIN"], ["Packet 2", "BOW"]),
      route(["Arrival order", "2 then 1"], ["Put in slots", "1 then 2"], ["Read", "RAINBOW"]),
      compare(["North path", "Available or down"], ["South path", "Different route"]),
      compare(["Piece late", "Leave its slot open"], ["Piece still missing", "Some protocols can retry"]),
    ],
    demo: "Get both packets to the receiver",
    predict: "Send packet 2 first. Predict what the receiver can know before packet 1 arrives.",
    explanation: "In the model the receiver sees slot 1 is missing. When both pieces arrive it uses their numbers to read RAINBOW. Some protocols resend missing data.",
    check: "Stop after the failed attempt and ask the class to name the missing piece and an available path.",
    host: "Have one student keep the arrival list in chat and another read the numbered slots. Compare their records after both pieces arrive.",
    homework: { title: "Deliver a word in three pieces", minutes: 12, steps: ["Split an invented word into three numbered packets and draw two routes to the same receiver.", "Record what arrives when the pieces travel 3, 1, then 2. Mark one route closed and show a replacement path.", "Draw the three receiving slots and reassemble the word."], deliverable: "A two-route drawing, an arrival record and the reassembled word.", check: "Arrival order and message order are both visible, and all three pieces are accounted for." },
  },
  {
    number: 19, title: "Locate the address bar and a search result",
    photos: [
      photo("browser", "Desktop Chromium window showing a web page", "Address bar", [27, 5], "1187 / 713", "Which strip names the address the browser is showing?", "The address bar is part of the browser; the page occupies the area underneath it."),
      photo("search", "Example search results for The Magic Flute opera", "First result title", [23, 32], "1302 / 550", "Which item could take you from the result list to a different site?", "A result is a link with its own title. The address of the page it opens can be different from the title."),
    ],
    theory: [
      route(["Browser", "App"], ["Site", "Related pages"], ["Page", "One resource to view"]),
      compare(["Open an address", "Go to a resource"], ["Search words", "Find possible links"]),
      compare(["Host", "museum.example"], ["Path", "/rocks"]),
      compare(["Internet", "Connects networks"], ["Web", "Linked resources using those networks"]),
      compare(["Result title", "What you see on the list"], ["Actual address", "Where the result leads"]),
    ],
    demo: "Reach a museum page two ways",
    predict: "Predict whether a search will show the museum page or first show a list of choices.",
    explanation: "The address opens a specific practice page. A search gives possible links and the browser opens a page when you choose one.",
    check: "Open both paths on the same host. Ask students to predict which part of the address stays the same.",
    host: "Share the practice browser. Ask learners to say ‘app’, ‘site’ or ‘page’ as you point to each one.",
    homework: { title: "Draw a two-page museum website", minutes: 12, steps: ["Invent a museum on a made-up .example host.", "Draw two different pages and put a unique path in the top bar of each.", "Design one search-result card that links to a page. Point out the difference between its title and destination."], deliverable: "Two page sketches with addresses and one result card.", check: "Both page addresses use the same host and different paths. The search result points to one actual path." },
  },
  {
    number: 20, title: "Compare a modern server rack and the early Web server",
    photos: [
      photo("server", "Rows of Wikimedia computers mounted in server racks", "Stack of server hardware", [42, 51], "1320 / 880", "Can you find a row that could be a different computer?", "Many machines can work together behind a web service. A browser receives responses through the network."),
      photo("first-server", "Early Web server at CERN next to a monitor and keyboard", "Original server computer", [79, 34], "1253 / 940", "Which box housed the computer that served early Web pages?", "The computer by the display ran server software. Server describes a job the computer performs."),
    ],
    theory: [
      route(["Client", "Browser"], ["Request", "GET a page"], ["Server", "Responds"]),
      compare(["Missing", "Server returns 404"], ["Offline", "There can be no reply"]),
      route(["HTML arrives", "Read the heading"], ["Image request", "Another trip"], ["Picture arrives", "Show it separately"]),
      route(["Host name", "Look up an address when needed"], ["URL path", "Ask for the resource"]),
      compare(["200", "This request succeeded"], ["404", "Requested resource not found"]),
    ],
    demo: "Step through a request and a response",
    predict: "Try Missing image. Predict whether the heading will still appear.",
    explanation: "HTML and pictures can arrive as separate responses. If only the picture is missing, the heading can still appear. An offline browser may get no response at all.",
    check: "Switch between Missing page and Offline. Ask what evidence shows that the server actually replied.",
    host: "Assign Browser and Server roles on the call. After each click, ask one role to read what travelled and which direction.",
    homework: { title: "Draw a page request comic", minutes: 15, steps: ["Draw a Browser and a Server. Use opposite arrows for a page request and its successful response.", "Add a separate image request and a missing-image reply.", "Draw what the child sees at the end. Label what the app can show and what it could not get."], deliverable: "A short annotated comic with four arrows and a final browser view.", check: "Every arrow has one clear direction. Text is still visible when the picture request fails." },
  },
  {
    number: 21, title: "Compare the device at your desk and an online service",
    photos: [
      photo("adapter", "Laptop with a small wireless adapter plugged into a USB port", "Adapter in the laptop", [43, 56], "500 / 352", "Does removing a connection erase a locally saved project?", "A connection can stop even though the laptop and its saved project are still there."),
      photo("room", "A portable IBM data centre in a shipping container", "Container housing remote computers", [52, 55], "500 / 333", "What kind of equipment can an online app depend on somewhere else?", "A data centre can house computers that run remote services. Whether a tool works offline depends on the task."),
    ],
    theory: [
      compare(["Local task", "Open a saved picture"], ["Online task", "Fetch or send new information"]),
      compare(["Local check", "Open the saved file"], ["Online check", "Reach class service"]),
      route(["Check contents", "Practice data only"], ["Check destination", "Teacher-approved service"]),
      compare(["Save locally", "Keep a copy on the device"], ["Upload or sync", "Send data to a service"]),
      compare(["Class assignment", "Approved audience"], ["Unfamiliar public link", "Stop and check"]),
    ],
    demo: "Try a saved project and a classroom upload",
    predict: "With the outside link off, predict which action works: open a saved project or submit it to class.",
    explanation: "Opening the saved local file can work offline. A new upload needs a connection, an appropriate file and an approved destination.",
    check: "Turn the internet on and pick an unknown destination. Ask whether a good connection is enough to send.",
    host: "Use the fictional files. Before clicking Send, ask learners to read the file label and audience aloud.",
    homework: { title: "Make a safe hand-in checklist", minutes: 12, steps: ["Invent a fictional poster and draw where it is saved on your device.", "Write a short checklist to verify the file, class destination and confirmation of upload.", "Add two ‘stop and check’ cases, one for a private file and one for a bad connection."], deliverable: "A hand-in diagram and a checklist you can run on an invented assignment.", check: "The checklist treats saving and submitting as separate steps and tells you what to check before sending." },
  },
];

export const unitThreeLessons = Object.fromEntries(plans.map(plan => [plan.number, presentation(plan)]));
