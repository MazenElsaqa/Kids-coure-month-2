import { lesson, question as q } from "./spec";

export const networks = [
  lesson("Can a printer still work when the internet is down?", [
    ["Local network", "A local network links nearby devices.", "A laptop and printer in one classroom can share data through their local network. A working local service does not need an outside connection. What matters is whether the devices and service are reachable locally.", "Send a drawing to a classroom printer."],
    ["Ethernet and Wi-Fi", "Ethernet can use a cable. Wi-Fi uses radio.", "A switch can connect wired devices. A wireless access point lets devices join by radio. A home box often combines those jobs with a router, which forwards traffic between networks.", "Trace the laptop’s wireless link, then the printer’s wired link."],
    ["A local link and an internet link", "The Wi-Fi icon tells you about the local connection.", "You can stay connected to an access point while its outside connection fails. A local printer may still respond. A new public web page requires an internet route.", "Compare printing a saved document with opening a new website."],
  ], [["Laptop", "Joins by Wi-Fi."], ["Access point", "Carries traffic onto the local network."], ["Printer", "Receives the drawing locally."]],
  ["Draw a laptop, switch, access point and printer.", "Trace the route using a message card; then remove only the outside link.", "Check which local task still works and explain why."],
  [q("Which joins the network by radio?", "Wi-Fi", "A folder", "A power cord", 0, "Wi-Fi provides a local wireless connection."), q("What forwards data between networks?", "Monitor", "Router", "Keyboard", 1, "A router connects networks and forwards packets."), q("Can Wi-Fi work locally without internet?", "Never", "Only after signing out", "Yes", 2, "The local and outside links are separate.")], "Explain why a Wi-Fi icon does not prove a website is reachable.", {photo:"router"}),
  lesson("Can paired headphones play an already saved song with Wi-Fi off?", [
    ["Point-to-point radio", "Bluetooth can send data directly between nearby devices.", "A mouse sends movements to a computer, while headphones receive audio. The source may still require internet if an app streams music. A saved clip removes that requirement.", "Play a downloaded clip through paired headphones."],
    ["Pair the intended device", "Pairing establishes a trusted connection.", "Choose the teacher’s device by name and verify the request. Nearby devices can have similar names. Ask before accepting an unexpected pairing prompt.", "Confirm the label on the classroom speaker."],
    ["Check the selected output", "Pairing and selecting an audio output are distinct.", "Your app may still play through the computer speakers. First check power, then the connection, then the audio output selection. Change one thing and retest.", "Select the headset and replay the same saved audio."],
  ], [["Source","Saved song."],["Paired link","Audio sent over Bluetooth."],["Output","Headphones make sound."]],
  ["Use a teacher-approved headset, device names and pairing settings.", "Send a saved clip to the headset; switch the output back to the internal speakers.", "Explain why streaming a new song may need a separate connection."],
  [q("What links the nearby headset?", "Bluetooth", "A search engine", "A print queue", 0, "Bluetooth carries the audio across the short wireless link."), q("What needs internet in a streamed song?", "The headset battery", "The app obtaining the song", "The headset name", 1, "Fetching the song and playing its sound use different links."), q("Two matching names appear. What first?", "Pair both", "Pick one at random", "Check with your teacher", 2, "Verify the intended device.")], "Separate the audio source, the link and the output device.", {photo:"headphones"}),
  lesson("Can a message travel in pieces and still make sense?", [
    ["Internet and routers", "The internet connects networks.", "A home network is near its devices. Its router forwards packets toward other networks. Further routers help forward toward the destination; the way through may change.", "Follow home → provider → server network."],
    ["Packets", "A packet carries part of the data and information for delivery.", "Breaking a message into pieces lets different transfers share links. Pieces can arrive at different times. The ordering labels in the model demonstrate one idea used when reassembling data.", "Cards 1: HEL and 2: LO stand for pieces of HELLO."],
    ["Reassembly and missing pieces", "Use the relevant protocol to interpret the pieces that arrived.", "Arrival order may not be message order. Depending on the protocol, a missing piece may be requested again or handled another way. Record what was received before drawing conclusions.", "Put card 2 after card 1 even when it arrives first."],
  ], [["Split","HEL and LO get delivery labels."],["Route","Routers forward toward the destination."],["Reassemble","Put the first part before the second."]],
  ["Use the packet lab to reconstruct HELLO.", "Draw two routes and send the parts in reverse arrival order with classmates.", "Hide a card and explain the useful evidence and what is missing."],
  [q("What does the internet connect?", "Networks", "Only websites", "Only headphones", 0, "The internet is a network of networks."),q("Why number practice pieces?", "To make sound", "To recover the intended order", "To increase the font size", 1, "Numbers describe the message order."),q("What helps a router forward a packet?", "Its colour", "The visible monitor", "Destination information", 2, "Address information helps choose where to send it next.")], "Point to a sender, router and receiver in your drawing.", {photo:"router",widget:"packets"}),
  lesson("Is a browser the same thing as the website it opens?", [
    ["Browser, site and page", "A browser displays web resources.", "A browser is an app. A site can contain several linked pages. An individual page can include text, links, pictures and controls.", "A museum site has a front page and a dinosaur page."],
    ["Search versus opening an address", "Search finds possible pages; an address points to a resource.", "An address bar may accept either input. The search service returns links. A direct address can take you to a specific page without making a search.", "Open a provided link and then search the museum’s name."],
    ["Read a URL", "A URL can contain a host and a path.", "In https://example.org/animals, the host is example.org and the path is /animals. Link text can differ from the destination. Check the host on an unfamiliar result.", "Compare two paths on the same host."],
  ], [["App","Browser."],["Host","example.org"],["Page","/animals"]],
  ["Show the address bar on a real browser.", "Open a pair of teacher-approved pages, one by direct link and one through a search.", "Identify the host and path, and explain why the search results page is not the museum."],
  [q("What opens a web page?", "A browser", "A folder", "A speaker", 0, "Your browser application shows the page."),q("What does a search service return?", "Bluetooth devices", "Links to results", "Only saved drawings", 1, "Results link to possible resources."),q("In https://example.org/animals, which is the host?", "https", "/animals", "example.org", 2, "example.org is the host.")], "Use an actual example to name the browser, site and page.", {photo:"browser-ui"}),
  lesson("What happens after you click a link but before the page appears?", [
    ["Client and server", "The browser asks. The web server responds.", "The browser is a client. It uses the address to contact a service. That service can send a saved resource or build one for the request.", "A browser asks for /animals."],
    ["Two directions", "Requests go to the server; responses return to the browser.", "A response can send the page, explain that it is missing, or point to another address. If the network fails, the request might never reach the server at all. Those situations need different checks.", "Compare an unavailable path with a device that is offline."],
    ["Assemble resources", "The browser may request a picture separately from the page.", "The first response can refer to further images or styles. The browser combines resources into a visible page. A single missing image can leave the rest readable.", "A text paragraph appears while the picture still loads."],
  ], [["Request","Browser asks for /animals."],["Response","Server sends page content."],["Display","Browser assembles text and later resources."]],
  ["Role-play a browser requesting a page and a server responding.", "Add a separate card for the image. Play one missing-image case and one missing-page case.", "For each run, use arrows to label which direction every message went."],
  [q("Who asks for the page?", "The browser", "The speaker", "A printer", 0, "The browser makes a request."),q("Who sends the response?", "A mouse", "The server", "A desk", 1, "A web server handles the request."),q("Can a page show text even if a separate image fails?", "Only on paper", "Never", "Yes", 2, "Text and image may be different resources.")], "Draw a request and response and describe one possible network failure.", {photo:"browser-ui"}),
  lesson("What can a local app still do if it cannot reach an online service?", [
    ["Apps and connectivity", "Installed and browser apps can both use online services.", "Some tasks work with saved local resources. Others require new data from a server. Whether an app is installed alone does not tell you which task works offline.", "A drawing app may edit a saved image even when it cannot sync."],
    ["Test one cause", "Compare a local task and an online task.", "Check the active app or selected device first if the immediate action fails. If a saved picture opens but a fresh site does not, test a known connection before changing files.", "Play a saved clip before diagnosing the streaming service."],
    ["Safe sharing", "Check the file and the destination before uploading.", "An upload sends information away from your device. Use practice data and the classroom destination. Stop and ask the teacher before uploading personal information or responding to an unexpected request.", "Verify both the filename and the assignment destination."],
  ], [["Try local","Open a saved image."],["Try online","Ask for a fresh page."],["Compare","Check the part that differs."]],
  ["Pick one local task and one online task in the lab.", "Use an approved classroom setup or a role-play to simulate losing the outside connection.", "Explain what you would check before sending a file to a class service."],
  [q("Does an installed app always work offline?", "No", "Yes", "Only on Monday", 0, "An installed app can still need a service."),q("A saved image opens but a fresh page fails. Check what?", "Image colour", "Connection or site", "Mouse shape", 1, "Local storage can work while the online connection fails."),q("What should you check before uploading?", "Only the file size", "Only the date", "File and destination", 2, "Check what you send and who should receive it.")], "Give one local check and one online check for an app problem.", {photo:"desktop-ui"}),
];

const additions = [
  {
    concepts: [
      ["Switch, access point and router", "One box can do three jobs.", "A switch joins wired devices on a local network. An access point joins wireless devices to that network. A router links different networks. At home these jobs often share one box; in a school they may be separate.", "Point to the job that still lets a wireless laptop reach a wired printer."],
      ["Find the link that failed", "Change one connection and run two checks.", "A local printer needs the laptop and printer to share a reachable network, and the printer must be on. A new public page also needs a working connection out of that network. Comparing the tasks helps you find where the problem is.", "Switch off only the outside link and try both tasks."],
    ],
    practice: ["Connect the laptop by Wi-Fi and run both tasks.", "Switch off the outside link. Retest printing and the fresh website. Then try Ethernet with the outside link still off.", "Disconnect the laptop entirely. Explain why this time the local printer also stops."],
    quiz: [q("The website stopped opening but the local printer works. Which check comes next?", "Rename the drawing", "Check the outside link", "Change the printer ink", 1, "The local path already worked. Check the connection used only by the website."),
      q("A classroom access point lets a tablet join by radio. Where is the tablet first connected?", "The local network", "Every website", "A cellular tower", 0, "Wi-Fi connects it to this local network first.")],
  },
  {
    concepts: [
      ["Discovery, pairing and connection", "Seeing a name is just the first step.", "Discovery lists a nearby device. Pairing sets up information the devices can use to recognize each other. A paired device may be powered off and disconnected. On some devices you can compare a name and a matching code before confirming.", "Read the classroom device label before choosing the matching pairing request."],
      ["Two links during streaming", "Fetching music and playing it are separate jobs.", "An online service can send a song over the internet to the laptop, then the laptop sends audio over Bluetooth. A saved song already lives on the laptop, so the second link can work by itself. If the headset is out of range, the first link may still work.", "Say which link you would check if a downloaded song plays through the laptop speaker."],
    ],
    practice: ["Compare both device labels and pair only the teacher's unit, 42.", "Play the saved sound before changing the audio output. Select Lab Speaker · 42 and play it again.", "Explain what pairing changed, then name the separate change that sent sound to the speaker."],
    quiz: [q("A device is paired but turned off. What can be true?", "It is still sending audio", "Its battery is never used", "It is remembered but not connected", 2, "A stored pairing does not guarantee a live connection."),
      q("The headset works with a saved song. What additional link might streaming require?", "Internet access", "A USB printer", "A second headset", 0, "The app still has to fetch audio from its streaming service.")],
  },
  {
    concepts: [
      ["Routes can differ", "Routers forward toward a destination.", "A route is the path through links and networking equipment. Internet traffic can go through buildings and across oceans. When a path changes, a different route can be available. There may also be no reachable path for a while.", "Send one piece through the north route and one through the south route."],
      ["A model of reliable delivery", "Missing and out-of-order pieces are different problems.", "In our numbered model, a receiver can put pieces back in order and detect an empty slot. Some transport protocols handle missing data by sending it again. Other systems can accept a missing piece. The practice routes are choices for this model; real routers make forwarding decisions.", "Let one link fail. Retry the missing piece using the working path."],
    ],
    practice: ["Send packet 2 first. Read the arrival order and identify the empty slot.", "Turn off the north link, select that route and send packet 1. Compare the arrival list before and after.", "Send packet 1 by the south route. Read the whole word and explain how delivery order differs from message order."],
    quiz: [q("Packet 2 arrives before packet 1. Which should the receiver read first once both arrive?", "The most recent packet", "The first-numbered piece", "Whichever took the shorter route", 1, "The message order comes from the sequence information."),
      q("The receiver has piece 2 but slot 1 is empty. What do we know?", "The message was printed", "It arrived in full", "Piece 1 has not been recorded", 2, "An empty slot is evidence that the receiver still lacks that piece.")],
  },
  {
    concepts: [
      ["The web uses the internet", "The internet carries data for many services.", "The web is a system of pages and resources that browsers request and display. Other internet services, such as many online games and voice calls, can use the same network without being web pages. Search helps locate pages on the web.", "Give one example of using the internet outside a browser."],
      ["Check where a result leads", "Read the actual host and path.", "The host tells you which site you are contacting. The path can identify a particular page on it. A result title can be similar to the site you wanted even if its host is different. Use teacher-provided links for class work and ask if an unfamiliar page requests information.", "Compare museum.example/rocks with shop.example/rocks."],
    ],
    practice: ["Open museum.example/dinosaurs directly and point out its host and path.", "Search the practice index for museum and follow the rocks result.", "Say what changed in the address and what stayed the same. Explain why the result list was a separate page."],
    quiz: [q("Which pair is on the same host?", "museum.example/rocks and museum.example/dinosaurs", "museum.example/rocks and shop.example/rocks", "shop.example and museum.example", 0, "The text before the first slash after the hostname is museum.example in both addresses."),
      q("A title says Museum but the link leads to an unfamiliar host. What is the next classroom step?", "Enter your details", "Ignore the address", "Check the teacher's link", 2, "Verify the destination before using an unfamiliar result.")],
  },
  {
    concepts: [
      ["Finding the server", "A host name usually needs an address lookup.", "When needed, the browser or device uses DNS to look up network addresses for a name, such as museum.example in our model. It may reuse a stored answer and a connection. The site path describes what to request after reaching the service.", "Say which part of museum.example/rocks is looked up and which part describes the page."],
      ["Read what the browser learned", "A reply and a failed trip give different clues.", "HTTP is the set of rules for these requests and responses. A 200 response can report that a request succeeded. A 404 response says the server could not provide the resource at that address. Being offline can prevent any reply. Our model starts after address lookup.", "Compare the browser view after a missing page with a missing picture."],
    ],
    practice: ["Step through Complete page. Name the sender and receiver of each request and response.", "Compare Missing image with Missing page. Note whether the main heading appears in both cases.", "Run Offline and explain why there is no 404 response."],
    quiz: [q("Which service usually helps find a network address for a host name?", "Bluetooth", "DNS", "The printer queue", 1, "DNS can help the device look up where the host can be reached."),
      q("Which outcome proves a web server replied in our model?", "Laptop is offline", "A blank screen by itself", "A 404 for the picture", 2, "A 404 is a response. An offline connection can prevent a response.")],
  },
  {
    concepts: [
      ["Save, sync and share", "These actions have different destinations.", "Saving can store a copy on the device. Sync keeps copies or changes up to date across a service and devices when allowed. Sharing gives other people or a service access. Some apps keep edits queued while offline; read the task's status to see what actually happened.", "Compare a design labelled Saved locally with a design labelled Uploaded."],
      ["Choose what you send and who receives it", "Check both the file and its destination.", "A public link and a class assignment have different audiences. Look at the contents and filename before sharing, and ask the teacher if the audience is unclear. Use invented practice material here. The activity never reads or sends a personal file.", "Find the approved classroom destination before using the simulated send button."],
    ],
    practice: ["Turn off the outside connection. Open the saved project and try submitting it to class.", "Reconnect. Try the practice file with the unknown link, then with the approved class assignment.", "Explain what blocked each attempt. Point to the evidence that the final simulated upload reached class."],
    quiz: [q("Your project says Saved locally. Can the teacher see it through the class service yet?", "Yes, always", "Only if the screen is bright", "Check whether a separate upload or sync succeeded", 2, "A local save does not establish that the class service received it."),
      q("You are online and an unknown public form asks for a private file. What should you do?", "Stop and check with the teacher", "Send it to check the connection", "Use the same form twice", 0, "A working connection does not make a destination appropriate.")],
  },
] satisfies { concepts: import("./spec").Concept[]; practice: import("./spec").CourseSpec["practice"]; quiz: ReturnType<typeof q>[] }[];

export const enhancedNetworks = networks.map((base, i) => ({
  ...base,
  concepts: [...base.concepts, ...additions[i].concepts],
  practice: additions[i].practice,
  quiz: [...base.quiz, ...additions[i].quiz],
}));
