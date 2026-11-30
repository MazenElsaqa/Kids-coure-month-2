import { SessionData } from "./types";

export const session1: SessionData = {
  id: 1,
  title: "What is an Algorithm?",
  subtitle: "How Computers Think",
  emoji: "🧠",
  description: "Build a route for a treasure robot and see why precise, ordered instructions matter.",
  color: "#3B82F6",
  slides: [
    {
      id: 1,
      title: "Can You Guide the Treasure Robot?",
      emoji: "🤖",
      type: "content",
      content: [
        "Our robot needs instructions to reach the treasure.",
        "Today you’ll put steps in order, predict what happens, and test your plan."
      ],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "What would you tell a robot to do first?"
        ],
        expectedAnswers: [
          "Give one action it can follow, such as ‘move one square right.’"
        ],
        tips: [
          "Lay out a small floor grid. Let one child play the robot and follow only the words given."
        ],
        transition: "Let’s see why the robot needs a plan.",
        age6: [
          "Point to a direction and move one square together."
        ],
        age9: [
          "Ask for an instruction with a clear direction and distance."
        ]
      }
    },
    {
      id: 2,
      title: "How Does the Robot Know What to Do?",
      emoji: "🤔",
      type: "content",
      content: [
        "Our classroom robot follows the instructions in its program.",
        "Tell it only ‘find the treasure’ and it still needs a set of moves to follow.",
      ],
      image: "/images/s1-computer-think.webp",
      mascotMessage: "",
      teacherNotes: {
        questions: ["What’s missing from ‘find the treasure’?"],
        expectedAnswers: ["It gives a goal, but it does not say what moves to make."],
        tips: ["Keep the discussion on this robot model. More complex programs can use information to choose among actions."],
        transition: "Let’s check what a clear instruction sounds like.",
        age6: ["Give the learner a simple move to act out."],
        age9: ["Ask what information a program would need to choose a safe move on its own."],
      },
    },
    {
      id: 3,
      title: "Goal or Instruction?",
      emoji: "📝",
      type: "quiz",
      content: [],
      quiz: {
        question: "Which instruction tells our robot exactly how to move?",
        options: ["Find the treasure", "Go somewhere", "Move one square to the right"],
        correctIndex: 2,
        explanation: "This instruction gives the robot a direction and a distance.",
      },
      mascotMessage: "",
      teacherNotes: {
        questions: ["What does ‘find the treasure’ tell us?"],
        expectedAnswers: ["It tells us the goal. The robot still needs instructions for how to get there."],
        tips: ["Point to the start square and act out the chosen instruction."],
        transition: "Computers need instructions in a form their programs can run.",
      },
    },
    {
      id: 4,
      title: "Humans Have Languages",
      emoji: "🗣️",
      type: "content",
      content: [
        "People around the world speak different languages.",
        "🇸🇦 Arabic — مرحباً",
        "🇬🇧 English — Hello",
        "🇫🇷 French — Bonjour",
        "We use languages to talk to each other!",
      ],
      image: "/images/s1-languages.webp",
      imagePrompt:
        "Diverse group of happy children from different cultures waving and greeting each other in a colorful school hallway, speech bubbles showing Hello in different languages, realistic photography, bright lighting",
      newWord: {
        word: "Language",
        pronunciation: "LANG-gwij",
        meaning: "A way to communicate with others using words",
        example: "I speak Arabic and English — two languages!",
      },
      mascotMessage: "I speak Code! That's my language! 💻",
      teacherNotes: {
        questions: [
          "How many languages do you know?",
          "Can an Arabic speaker understand French?",
          "What if computers had their own language?",
        ],
        expectedAnswers: [
          "Usually 1-2 languages",
          "Not unless they learned it",
          "Great lead-in to next slide!",
        ],
        tips: [
          "Ask students to say hello in different languages",
          "Make the connection: just like people need languages, so do computers",
        ],
        transition:
          "Just like we have languages... computers have their own languages too!",
      },
      bgVariant: "default",
    },
    {
      id: 5,
      title: "Computers Have Languages Too!",
      emoji: "💻",
      type: "content",
      content: [
        "Computers have their own special languages!",
        "🐱 Scratch — uses colorful blocks",
        "🐍 Python — used by real programmers",
        "🌐 JavaScript — makes websites work",
        "We'll learn Scratch soon! 🎮",
      ],
      image: "/images/s1-programming.webp",
      imagePrompt:
        "A modern computer screen showing colorful Scratch programming blocks in a bright classroom, surrounded by fun tech decorations, realistic photography, vibrant colors, clean and modern",
      newWord: {
        word: "Program",
        pronunciation: "PRO-gram",
        meaning: "A set of instructions that tells a computer what to do",
        example: "A game is a program that runs on your computer.",
      },
      mascotMessage: "These are my languages! Soon you'll learn Scratch! 🐱",
      teacherNotes: {
        questions: [
          "Have you heard of Scratch before?",
          "What do you think programming looks like?",
        ],
        expectedAnswers: [
          "Some may have tried it",
          "Most think it's just text — surprise them with Scratch blocks!",
        ],
        tips: [
          "Don't explain each language in detail — just mention them",
          "Build excitement for Scratch — 'We'll learn this soon!'",
          "Keep it brief — the goal is awareness, not depth",
        ],
        transition:
          "But before we can program, we need to learn something very important first...",
      },
      bgVariant: "default",
    },
    {
      id: 6,
      title: "What Is an Algorithm?",
      emoji: "🧭",
      type: "content",
      content: [
        "An algorithm is an ordered set of steps for doing a task or solving a problem.",
        "A program puts instructions into a form a computer can run."
      ],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "Can two different routes reach the same treasure?"
        ],
        expectedAnswers: [
          "Yes. Different valid sets of steps can solve the same task."
        ],
        tips: [
          "Compare two routes on the floor. Ask which route has fewer steps after both routes work."
        ],
        transition: "First, try an algorithm for a familiar task.",
        age6: [
          "Let the learner show two steps with picture cards."
        ],
        age9: [
          "Ask for another valid route and compare the number of steps."
        ]
      },
      newWord: {
        word: "Algorithm",
        pronunciation: "AL-guh-ri-thum",
        meaning: "An ordered set of steps to solve a problem or do a task",
        example: "Follow arrows to reach a treasure."
      }
    },
    {
      id: 7,
      title: "Making a Sandwich 🥪",
      emoji: "🥪",
      type: "content",
      content: [
        "Here's an algorithm for making a sandwich:",
        "Step 1: Get two slices of bread 🍞",
        "Step 2: Put cheese on one slice 🧀",
        "Step 3: Add tomato 🍅",
        "Step 4: Put the other bread on top",
        "Step 5: Eat! 😋",
      ],
      image: "/images/s1-sandwich.webp",
      imagePrompt:
        "Overhead flat-lay photo of sandwich ingredients neatly arranged in numbered steps on a clean white table: bread, cheese, lettuce, tomato, with small number labels, bright natural lighting, food photography style",
      newWord: {
        word: "Step",
        pronunciation: "STEP",
        meaning: "One part of a plan or process",
        example: "The first step is to open the book.",
      },
      mascotMessage: "Yummy! Can I have a sandwich too? 🥪",
      teacherNotes: {
        questions: [
          "Can we eat the sandwich first and then make it?",
          "What happens if we forget the bread?",
          "Can we change the order?",
        ],
        expectedAnswers: [
          "No! We must follow the steps in order!",
          "We won't have a sandwich — just cheese on the table!",
          "Some steps can change, but some must stay in order",
        ],
        tips: [
          "Ask students what happens if you do steps in the wrong order",
          "Make it funny — 'Can we eat it before we make it?'",
          "Emphasize that ORDER matters",
        ],
        transition: "Now let's see if you can put steps in the right order...",
      },
      bgVariant: "default",
    },
    {
      id: 8,
      title: "Put the Steps in Order!",
      emoji: "📝",
      type: "quiz",
      content: ["What is the FIRST step to make a sandwich?"],
      quiz: {
        question: "What should you do FIRST when making a sandwich?",
        options: [
          "🧀 Put cheese on the bread",
          "😋 Eat the sandwich",
          "🍞 Get two slices of bread",
          "🍅 Add tomato",
        ],
        correctIndex: 2,
      },
      newWord: {
        word: "Order",
        pronunciation: "OR-der",
        meaning: "The way things are arranged, first to last",
        example: "The steps must be in the right order!",
      },
      mascotMessage: "What comes first? Think carefully! 🤔",
      teacherNotes: {
        questions: ["Why is this the first step?"],
        expectedAnswers: ["Because we need bread before we can put anything on it!"],
        tips: [
          "If students get it wrong, act it out: 'Let's try putting cheese on... nothing!'",
          "Celebrate when they get it right",
        ],
        transition:
          "Great job! Now let's learn one more thing about computers...",
      },
      bgVariant: "blue",
    },
    {
      id: 9,
      title: "Program the Treasure Robot",
      emoji: "🤖",
      type: "activity",
      content: [
        "Predict the first move. Then add arrows and run them one at a time."
      ],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "If you put Down before the second Right, what might happen?"
        ],
        expectedAnswers: [
          "From the top of column 2, Down hits the wall."
        ],
        tips: [
          "Try Right, Right, Down, Down, Right. Then replay a route with the second Right switched to Down."
        ],
        transition: "Watch how a tiny change can send the robot somewhere else.",
        age6: [
          "Start with just one arrow and ask the learner to point to the next square."
        ],
        age9: [
          "Find two valid routes, then compare their lengths."
        ]
      },
      algorithmDemo: "route-builder"
    },
    {
      id: 10,
      title: "Watch: Same Arrows, Different Order",
      emoji: "🎬",
      type: "video",
      content: [],
      mascotMessage: "",
      teacherNotes: {
        questions: [
          "Which order reached the gold square?"
        ],
        expectedAnswers: [
          "Down followed by Right reached the gold square. Right first hit the wall."
        ],
        tips: [
          "Pause just before the first arrow runs. Ask for a prediction before revealing the result."
        ],
        transition: "Use that idea when you try the next game.",
        age6: [
          "Say each arrow aloud and point to its square."
        ],
        age9: [
          "Explain why using the same commands can still give a different result."
        ]
      },
      videoPrompt: "Both plans use the same arrows. Which plan avoids the wall?",
      localVideo: {
        src: "/lessons/algorithms/order.mp4",
        fallback: "The robot starts in the top-left square. A wall blocks the square to its right. Right → Down stops at the wall. Down → Right reaches the gold square."
      }
    },
    {
      id: 11,
      title: "Rabbit Run! 🎮",
      emoji: "🎮",
      type: "game",
      content: [
        "Help the rabbit reach the carrot! 🥕",
        "Use the arrows to give instructions.",
        "Remember: the rabbit follows your steps EXACTLY!",
      ],
      gameUrl: "https://www.kidlocoding.com/basic-coding/rabbitrun",
      newWord: {
        word: "Game",
        pronunciation: "GAYM",
        meaning: "A fun activity with rules",
        example: "This coding game teaches us how to give instructions!",
      },
      mascotMessage: "Guide me to the carrot! I'm hungry! 🥕",
      teacherNotes: {
        questions: [
          "What direction should the rabbit go?",
          "How many steps does it need?",
        ],
        expectedAnswers: [
          "Let students figure it out",
          "Count the squares together",
        ],
        tips: [
          "Let multiple students try",
          "When they fail, ask: what went wrong?",
          "Connect failures to: wrong algorithm = wrong result",
          "Celebrate successes enthusiastically",
        ],
        transition:
          "Amazing! Let's talk about what we learned from this game...",
      },
      bgVariant: "green",
    },
    {
      id: 12,
      title: "Mini Game: Treasure Hunter 🗺️",
      emoji: "🗺️",
      type: "activity",
      content: [
        "A tiny game, played on paper, with no computer at all.",
        "I hide a treasure somewhere in this room. You write the algorithm that gets me to it.",
        "But here is the catch: I will follow your steps EXACTLY. Nothing else.",
      ],
      activitySteps: [
        "One student hides a small object while the other closes their eyes.",
        "The hider writes an algorithm of exactly 5 steps to reach it (example: 'walk 3 steps forward').",
        "Rules for steps: only 'walk N steps', 'turn left', 'turn right', 'pick up'.",
        "The teacher becomes the robot and follows the 5 steps EXACTLY — no guessing, no kindness.",
        "Did the robot reach the treasure? If not, find the broken step and fix ONLY that step.",
        "Swap roles and play again. Second round must be done in 4 steps.",
      ],
      mascotMessage: "5 steps, no cheating, and I don't guess. Good luck! 🐰",
      teacherNotes: {
        questions: [
          "Which step broke the game?",
          "Why couldn't I just walk to the treasure myself?",
        ],
        expectedAnswers: [
          "The one with the wrong number of steps / the wrong turn!",
          "Because a robot doesn't think — it only follows!",
        ],
        tips: [
          "Be a ruthlessly literal robot. If they write 'walk', walk ONE step and stop. The laughter is the lesson.",
          "Do NOT let them repair the whole algorithm. One step only — this is their first taste of debugging.",
          "The 4-step second round forces them to combine steps. That is decomposition, arriving early.",
          "Keep the whole game under 10 minutes. It is a warm-up for the review, not a main course.",
        ],
        transition: "That was a game AND an algorithm. Now let's name what we learned.",
      },
      bgVariant: "orange",
    },
    {
      id: 13,
      title: "Bug Hunt: The Toothbrush Robot! 🤖",
      emoji: "🔍",
      type: "debug",
      content: [],
      debug: {
        scenario:
          "A robot got an algorithm for brushing teeth. But it did something SILLY! One step is in the wrong place.",
        steps: [
          "Pick up the toothbrush",
          "Brush your teeth",
          "Put toothpaste on the brush",
          "Rinse your mouth with water",
          "Put the toothbrush back",
        ],
        buggyIndex: 1,
        whyItsWrong:
          "The robot brushed with a DRY brush! 'Brush your teeth' must come AFTER putting toothpaste on. In an algorithm, the ORDER of steps matters!",
        fixHint: "Would you brush your teeth before or after putting toothpaste on the brush?",
      },
      mascotMessage: "Eww, the robot brushed with no toothpaste! Can you find the step that's in the wrong place? 🐰",
      teacherNotes: {
        questions: [
          "What silly thing did the robot do?",
          "Why does the order of steps matter?",
        ],
        expectedAnswers: [
          "It brushed its teeth before putting toothpaste on!",
          "Because computers follow steps exactly in order!",
        ],
        tips: [
          "Let students act out the wrong order — the laughter cements the lesson.",
          "This is their first 'debugging' — name the word out loud when they find it.",
        ],
        transition: "You just fixed your first bug! Now let's review everything we learned.",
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
          "How do you know your algorithm works?"
        ],
        expectedAnswers: [
          "I run the steps in order and check whether the robot reaches the goal."
        ],
        tips: [
          "Give a partner a new starting square. Let them describe a plan before testing it."
        ],
        transition: "Make one short algorithm for home.",
        age6: [
          "Point to the correct first arrow and say what happens."
        ],
        age9: [
          "Explain one mistake you found and how testing helped you fix it."
        ]
      },
      reviewPoints: [
        "An algorithm gives ordered steps for a goal.",
        "Changing the order can change the result.",
        "Predict, run, and check the result."
      ]
    },
    {
      id: 15,
      title: "Homework Challenge! 📝",
      emoji: "📝",
      type: "homework",
      content: [
        "Write the steps (algorithm) for ONE of these:",
        "🏫 Going to school in the morning",
        "OR",
        "🥪 Making your favorite sandwich",
        "Write each step on a new line!",
        "Remember: the order matters! 📋",
      ],
      image: "/images/s1-homework.webp",
      imagePrompt:
        "A child sitting at a desk writing in a colorful notebook with a big smile, pencils and crayons around, bright bedroom, realistic photography, warm natural lighting, cozy atmosphere",
      newWord: {
        word: "Homework",
        pronunciation: "HOME-work",
        meaning: "Work you do at home to practice what you learned",
        example: "My homework is to write an algorithm!",
      },
      mascotMessage: "See you next time! Practice your algorithms! 👋🐰",
      teacherNotes: {
        questions: [
          "Which one would you like to write about?",
          "How many steps do you think you'll need?",
        ],
        expectedAnswers: [
          "Let them choose freely",
          "Usually 5-10 steps is good for their age",
        ],
        tips: [
          "Encourage parents to help",
          "Remind them there's no wrong answer — just try!",
          "We'll review their algorithms next session",
        ],
        transition: "See you next session! You did amazing today! 🌟",
      },
      bgVariant: "default",
    },
  ],
};
