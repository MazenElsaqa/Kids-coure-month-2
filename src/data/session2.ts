import { SessionData } from "./types";

export const session2: SessionData = {
  id: 2,
  title: "Think Like a Programmer",
  subtitle: "Writing Good Algorithms",
  emoji: "🧠",
  description: "Plan a robot delivery, write clearer instructions, and debug a route one step at a time.",
  color: "#8B5CF6",
  slides: [
    {
      id: 1,
      title: "The Robot Has a Delivery",
      emoji: "📦",
      type: "content",
      content: [
        "The robot has a parcel to deliver. Its only instruction is ‘Take it there!’",
        "Help it make a clear plan, test one part, and fix the first step that goes wrong."
      ],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "What does ‘there’ leave out?"
        ],
        expectedAnswers: [
          "It does not say which door or how to get there."
        ],
        tips: [
          "Put two labeled doors on a floor map. Let children point to different doors while hearing the same vague instruction."
        ],
        transition: "Look for the details the robot needs.",
        age6: [
          "Ask which door, then point to it."
        ],
        age9: [
          "Name two different actions a robot could take if the instruction is unclear."
        ]
      }
    },
    {
      id: 2,
      title: "Give the Robot a Clear Step",
      emoji: "🎯",
      type: "content",
      content: [
        "‘Go there’ leaves the destination and direction unclear.",
        "‘From START, move one square right’ gives a starting point, a direction, and a distance."
      ],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "Can your partner follow the instruction without asking where to go?"
        ],
        expectedAnswers: [
          "They can start at the marked square and move one square right."
        ],
        tips: [
          "Use the robot’s map to give the words physical meaning."
        ],
        transition: "Test someone else’s instructions next.",
        age6: [
          "Compare ‘move’ with ‘move one square right’ while pointing to the map."
        ],
        age9: [
          "Write an instruction that still works when the robot starts facing another way."
        ]
      }
    },
    {
      id: 3,
      title: "Is this correct?",
      emoji: "📝",
      type: "quiz",
      content: ["Look at this algorithm for brushing teeth:"],
      quiz: {
        question: "Is this algorithm correct? 1) Put toothpaste on brush 2) Brush teeth 3) Wash mouth 4) Get toothbrush",
        options: [
          "✅ Yes, it's perfect!",
          "❌ No, it's in the wrong order!",
        ],
        correctIndex: 1,
      },
      newWord: {
        word: "Correct",
        pronunciation: "co-RECT",
        meaning: "Right, with no mistakes",
        example: "Is the order of these steps correct?",
      },
      mascotMessage: "Think carefully! Read every step! 🤔",
      teacherNotes: {
        questions: ["Why is it wrong?"],
        expectedAnswers: ["You have to get the toothbrush FIRST!"],
        tips: [
          "Act it out — try to put toothpaste on your hand because you don't have a brush yet",
        ],
        transition: "Exactly! The order is wrong. Let's play a game...",
      },
      bgVariant: "blue",
    },
    {
      id: 4,
      title: "Find The Mistake! 🔍",
      emoji: "🔍",
      type: "debug",
      content: [],
      debug: {
        scenario:
          "We have an algorithm for Waking Up in the morning. But one step is in the WRONG place!",
        steps: [
          "Wake up 😴",
          "Put on shoes 👟",
          "Put on socks 🧦",
          "Eat breakfast 🥞",
        ],
        buggyIndex: 1,
        whyItsWrong:
          "Shoes went on BEFORE socks — imagine putting socks over your shoes! Socks must come first. Finding mistakes like this is called DEBUGGING.",
        fixHint: "Look at your feet: what do you put on first, socks or shoes?",
      },
      newWord: {
        word: "Mistake",
        pronunciation: "mis-TAKE",
        meaning: "Something done wrong",
        example: "Programmers look for mistakes to fix them.",
      },
      mascotMessage: "Can you find the mistake? 🕵️",
      teacherNotes: {
        questions: ["What is the mistake here?"],
        expectedAnswers: ["Socks go BEFORE shoes!"],
        tips: [
          "Let the kids laugh at the funny image",
          "Explain that in programming, finding mistakes is called 'Debugging'",
        ],
        transition: "Great job debugging! Now let's learn a programmer trick.",
      },
      bgVariant: "orange",
    },
    {
      id: 5,
      title: "Break the Delivery Into Jobs",
      emoji: "🤖",
      type: "activity",
      content: [
        "Pick three smaller jobs the robot needs to finish the delivery."
      ],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "What must be true before the robot hands over the parcel?"
        ],
        expectedAnswers: [
          "It has picked up the parcel and arrived at the right door."
        ],
        tips: [
          "Read jobs aloud. After checking the plan, split one job into smaller steps on a floor map."
        ],
        transition: "Test what happens when one of those directions is wrong.",
        age6: [
          "Use the picture on each job and ask which one comes first."
        ],
        age9: [
          "Name each job's goal and say how you would check it separately."
        ]
      },
      algorithmDemo: "mission-plan"
    },
    {
      id: 6,
      title: "Break Down the Party!",
      emoji: "📝",
      type: "quiz",
      content: ["We want to have a Birthday Party! 🎂"],
      quiz: {
        question: "Which of these are good SMALL steps for a birthday party?",
        options: [
          "A) Have a party!",
          "B) 1. Buy cake 2. Invite friends 3. Decorate",
        ],
        correctIndex: 1,
      },
      newWord: {
        word: "Plan",
        pronunciation: "PLAN",
        meaning: "To decide how to do something before you do it",
        example: "We need to plan the party steps.",
      },
      mascotMessage: "Party time! Let's plan it! 🎈",
      teacherNotes: {
        questions: ["Can you think of any other steps for a party?"],
        expectedAnswers: ["Play games, open presents, sing happy birthday"],
        tips: [
          "Acknowledge their ideas and add them to the 'algorithm'",
        ],
        transition: "Awesome! Now let's learn another trick.",
      },
      bgVariant: "blue",
    },
    {
      id: 7,
      title: "Some Steps Repeat 🔁",
      emoji: "🔁",
      type: "content",
      content: [
        "Sometimes we do the same thing many times.",
        "Instead of writing: Walk, Walk, Walk...",
        "We can write: REPEAT Walk 3 times!",
        "This is called a Loop. 🔄",
        "It makes our algorithms shorter and better!",
      ],
      image: "/images/s2-repeat.webp",
      imagePrompt:
        "A child skipping happily on a path of colorful stepping stones, showing repetitive motion, bright park setting, realistic photography, dynamic angle",
      newWord: {
        word: "Repeat",
        pronunciation: "re-PEET",
        meaning: "To do something again",
        example: "I repeat the steps until I am finished.",
      },
      mascotMessage: "Again and again! That's a loop! 🔄",
      teacherNotes: {
        questions: [
          "If I want to eat 10 fries, do I write 'eat fry' 10 times?",
        ],
        expectedAnswers: [
          "No! Just 'Repeat eat fry 10 times!'",
        ],
        tips: [
          "Demonstrate physically: jump 3 times",
          "Connect this to Scratch: they will use 'Repeat' blocks later",
        ],
        transition: "There's one more cool trick!",
      },
      bgVariant: "default",
    },
    {
      id: 8,
      title: "What If...? ❓",
      emoji: "❓",
      type: "content",
      content: [
        "Computers can make choices IF we tell them how.",
        "IF the door is closed ➡️ Open it.",
        "IF the door is open ➡️ Walk in.",
        "This is called a Condition.",
        "It helps the computer know what to do!",
      ],
      image: "/images/s2-what-if.webp",
      imagePrompt:
        "A child standing in front of two colorful doors (one open, one closed) looking thoughtful, holding a key, bright lighting, realistic photography, playful atmosphere",
      newWord: {
        word: "If",
        pronunciation: "IF",
        meaning: "On the condition that",
        example: "If it rains, I will take an umbrella.",
      },
      mascotMessage: "What would you do? 🤔",
      teacherNotes: {
        questions: [
          "If it is raining outside, what do you do?",
          "If you are hungry, what do you do?",
        ],
        expectedAnswers: [
          "Use an umbrella / Stay inside",
          "Eat food",
        ],
        tips: [
          "Make it a game: 'If I clap my hands, you clap yours!'",
          "This prepares them for 'If/Then' blocks in Scratch",
        ],
        transition: "Now let's write a real algorithm together!",
      },
      bgVariant: "green",
    },
    {
      id: 9,
      title: "Test and Repair the Route",
      emoji: "🤖",
      type: "activity",
      content: [
        "Run the robot’s route. Find the first wrong step, replace it, and run the whole route again."
      ],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "What happened first that was different from the plan?"
        ],
        expectedAnswers: [
          "Step 2 turned Down into the wall. Change it to Right and retest."
        ],
        tips: [
          "Stop the run at the first failure. Ask for one change and a prediction before trying it."
        ],
        transition: "Try a human robot with a partner.",
        age6: [
          "Point to the wall and pick one replacement arrow together."
        ],
        age9: [
          "Show why fixing step 2 works and check the rest of the route from START."
        ]
      },
      algorithmDemo: "route-repair"
    },
    {
      id: 10,
      title: "Be The Robot! 🤖",
      emoji: "🤖",
      type: "activity",
      content: [
        "Time for a fun activity!",
        "The Teacher is the Robot.",
        "You are the Programmers.",
        "Give me instructions to walk to the door.",
        "Warning: I will do EXACTLY what you say! 😂",
      ],
      image: "/images/s2-be-robot.webp",
      imagePrompt:
        "A fun silly classroom scene where a teacher is walking rigidly like a robot while laughing children point and give instructions, realistic photography, bright and energetic",
      newWord: {
        word: "Robot",
        pronunciation: "RO-bot",
        meaning: "A machine controlled by a computer",
        example: "The robot follows my algorithm.",
      },
      mascotMessage: "Beep boop! Give instructions carefully! 🤖",
      teacherNotes: {
        questions: ["What's the first step?"],
        expectedAnswers: ["Stand up, turn right, walk forward..."],
        tips: [
          "Be overly literal. If they say 'walk', keep walking until you hit a wall unless they say 'Stop'.",
          "If they say 'turn', spin around in circles until they say 'Stop'.",
          "This is usually the most memorable part of the lesson!",
        ],
        transition: "That was hilarious! Being a programmer is fun but requires care.",
      },
      bgVariant: "purple",
    },
    {
      id: 11,
      title: "Build Your Own 🏗️",
      emoji: "🏗️",
      type: "content",
      content: [
        "Now you know the secrets!",
        "1. Write clear steps.",
        "2. Put them in order.",
        "3. Break big problems into small ones.",
        "4. Use 'Repeat' and 'If' to be smart.",
        "You are ready to code!",
      ],
      image: "/images/s2-build.webp",
      imagePrompt:
        "A proud young child sitting at a desk with a notebook full of drawings and notes, holding up a pencil like a wand, bright room, realistic photography, inspiring mood",
      newWord: {
        word: "Create",
        pronunciation: "cree-ATE",
        meaning: "To make something new",
        example: "I can create my own algorithms!",
      },
      mascotMessage: "You can do it! You're a creator now! ✨",
      teacherNotes: {
        questions: ["Who feels ready to write their own programs?"],
        expectedAnswers: ["Me! Me!"],
        tips: [
          "Empower the students",
          "Remind them that every great game started as a simple algorithm",
        ],
        transition: "Why are we learning all this?",
      },
      bgVariant: "default",
    },
    {
      id: 12,
      title: "Watch: Find the First Wrong Step",
      emoji: "🎬",
      type: "video",
      content: [],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "Why do we run the whole route again after fixing it?"
        ],
        expectedAnswers: [
          "To check both the changed step and all the steps after it."
        ],
        tips: [
          "Pause on the wall. Let students suggest exactly one change before the reveal."
        ],
        transition: "Build a short route for someone else to test.",
        age6: [
          "Point to the wall and name the arrow that hit it."
        ],
        age9: [
          "Describe the steps as test, locate, change, and retest."
        ]
      },
      videoPrompt: "Watch the wall. What one change lets the robot finish?",
      localVideo: {
        src: "/lessons/algorithms/repair.mp4",
        fallback: "The program says Right → Right. The first move hits the wall. It changes its first instruction to Down. Starting again, it goes Down and then Right to the gold square."
      }
    },
    {
      id: 13,
      title: "Mini Game: Level Designer 🎮",
      emoji: "🎮",
      type: "activity",
      content: [
        "Today you are not a player. You are the person who DESIGNS the game.",
        "Every game you love was broken into small steps by somebody first.",
        "Your game: a cat has to cross a road full of cars and reach a fish.",
      ],
      activitySteps: [
        "On paper, draw the game: where the cat starts, the road, the cars, the fish.",
        "Now BREAK IT DOWN — write the small steps the cat must do, in order.",
        "Find one step that happens again and again. Write REPEAT next to it. 🔁",
        "Find one moment where something could go wrong. Write IF next to it. ❓",
        "Read your design out loud to your partner. Can they play it exactly as written?",
        "Fix the one step your partner got confused by.",
      ],
      mascotMessage: "You just designed a game before writing a single line of code! 🐰",
      teacherNotes: {
        questions: [
          "Which step in your game repeats?",
          "What is the IF in your game?",
          "Why do designers plan on paper before touching a computer?",
        ],
        expectedAnswers: [
          "The cars moving! The cat stepping forward!",
          "IF the car touches the cat, the cat loses!",
          "Because it is easier to fix paper than to fix code!",
        ],
        tips: [
          "This is the same maze/road game they will actually BUILD in Session 10. Say that out loud — it makes today feel important.",
          "Don't correct their drawing. Correct only the steps that a robot could not follow.",
          "If they write 'the cat wins' with no condition, ask 'HOW does the game know?' That question is the whole point.",
          "Keep it to 10-12 minutes. Paper only — no computers open.",
        ],
        transition: "Keep that paper safe. We will build this game for real later!",
      },
      bgVariant: "orange",
    },
    {
      id: 14,
      title: "Show What You Know",
      emoji: "🏆",
      type: "review",
      content: [],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "How could you make ‘go to the door’ easier to test?"
        ],
        expectedAnswers: [
          "Break it into clear moves, run them in order, and check where the robot stops."
        ],
        tips: [
          "Ask the learner to show a fix, then explain why they reran the whole plan."
        ],
        transition: "Write and test a short set of directions at home.",
        age6: [
          "Give one clear direction and show the result."
        ],
        age9: [
          "Predict the failing step in a new plan and verify a single fix."
        ]
      },
      reviewPoints: [
        "Break a big goal into smaller jobs.",
        "Give each job instructions someone can test.",
        "Find the first wrong step, make a fix, and run the plan again."
      ]
    },
    {
      id: 15,
      title: "Homework Challenge! 📝",
      emoji: "📝",
      type: "homework",
      content: [
        "Write an algorithm for a NEW activity.",
        "Examples: Playing a game, making breakfast, or drawing a cat.",
        "Challenge: Try to use the word 'REPEAT' or 'IF' in your steps!",
      ],
      image: "/images/s2-homework.webp",
      imagePrompt:
        "A child enthusiastically writing on a large colorful piece of paper on the floor, surrounded by markers, bright room, realistic photography, creative mood",
      newWord: {
        word: "Challenge",
        pronunciation: "CHAL-enj",
        meaning: "Something difficult but fun to try",
        example: "I am ready for the homework challenge!",
      },
      mascotMessage: "Show me what you got! You can do it! 🌟",
      teacherNotes: {
        questions: ["What are you going to write your algorithm about?"],
        expectedAnswers: ["Various creative answers"],
        tips: [
          "Remind them to use Repeat or If",
          "Tell them they are officially ready to start programming next time",
        ],
        transition: "Great job today! See you next time!",
      },
      bgVariant: "default",
    },
  ],
};
