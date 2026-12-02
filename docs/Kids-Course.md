# Kids Course updates

## 2026-11-30 · Sessions 1 and 2

Session 1 teaches learners to identify a goal, write precise steps, predict a result, and test whether a robot reaches the treasure. The route builder runs a single command at a time. Learners can replay the same program or clear it and try another route.

Session 2 teaches learners to split a delivery into jobs, write a clear instruction for each move, and debug a route. The robot stops at the first blocked step. Learners replace that step and rerun the full program from the start.

Both lessons include English student-facing content, separate teacher prompts for ages 6 and 9, and a short original example video. The [video update](video-links-and-new-curriculum-2026-11-30.md) records the clip locations and teaching prompts.

The homepage, learning-path header, and Sessions 1–2 introduce the dark Algorithm Adventure theme. The lesson player adds a slide picker, fullscreen, and inline teacher notes. The first two lessons retain their session IDs and 15 individually addressable slide URLs. Progress continues to use existing storage and badge handling.

Verified with a Next.js production build and browser checks for both lesson flows, both clips, the media failure fallback, keyboard interaction, teacher notes, and navigation at a 320 px viewport. All 30 existing slide URLs returned HTTP 200.

## 2026-11-30 · First unit of the Scratch-first curriculum

The homepage and learning path now lead to Unit 1, **My Computer, My First Scratch Project**. Four independent lesson routes introduce a starter Scratch project, desktop and keyboard controls, file saving and reopening, and browser downloads. Each has a one-hour teaching guide, English study notes, a worked example, five quiz questions with explanations, an interactive practice model, and a real Scratch task. The same downloadable starter project carries the practical work across the unit. The prior numeric lesson routes and their progress stay available.

The student-facing homepage and curriculum show the Scratch-first roadmap with 54 planned lesson positions. Unit 1 is available from both entry points. Units 2–13 show their lesson sequence as planned curriculum. Unit 1 uses original practice scenes and an interactive diagram of computer parts.

## Computer Foundations · teaching slides

The ten-hour Computer Foundations unit replaces the Scratch-first opening. Each lesson has a projected slide deck, a 60-minute teaching guide, English study notes, an optional video slide with observation prompts and an alternative activity, a visual lab, classroom practice, and a quiz with feedback. The Input, Processing & Output lesson has a device guide and thirteen classification scenarios, plus a stepped example that compares one key press in two apps. The unit links from the homepage and curriculum. Earlier lesson links redirect to their corresponding foundations topics.

The published roadmap lists the 70 lessons in order. Unit 1 is available. Digital data, networks, pre-programming, Scratch and Python are listed as planned. Scratch starts at lesson 27 and Python at lesson 51. Teaching media credits are recorded in `src/data/foundationCredits.json`. The photographs and screenshots are resized and encoded as WebP, with the source and license identified in the lesson.

## Complete 70-lesson course

All 14 units link to their lessons from the student curriculum. This includes 10 computer foundations lessons, 16 data, network and computational-thinking lessons, 24 Scratch lessons and 20 Python lessons. The last 60 each have three taught concepts with extended English notes, a custom visual worked example, course-specific teacher prompts, three interpreted quiz questions, and guided and independent practical work. Interactive examples include binary switches, an ASCII reference, an 8 × 8 pixel grid, packet reassembly and flowchart decisions. Scratch tasks use the official editor. Python lessons provide executable, downloadable Python 3 examples, followed by variations and verification cases.

The student-facing numeric legacy session URLs redirect to the new curriculum. The separate older course source and its assets are retained in Git for reference. The active lessons share the chapter-based slide player. Unit 1 URLs stay stable. Lesson 10 leads into lesson 11, and each new lesson's review links to its neighbours and the curriculum.

## Teaching and interaction improvements

The shared teacher guide allocates 25 minutes to theory and visual explanation, followed by a seven-minute worked example. The guide includes prompts for each concept. Lessons 12, 23–24, 38 and 51–53 add a worked example, a common mistake, a self-check and a lesson-specific intervention for the teacher.

The curriculum links to its three stages from the top of the page. The course saves the recent slide, practice state and quiz attempt in the learner's browser. A quiz keeps one shuffled order for the current attempt, gives a hint before revealing the answer, and records first-try and retry results. The mobile slide player groups sections into a menu. Learners can print the study notes from the study slide.

The new practice models cover binary place values, branching and repairing a flowchart, scoring in Scratch, and equivalent variable updates in Python. Lesson 38 offers a scoreboard starter project. The first Python activities preview the supplied examples. The downloadable files run and can be edited in a Python 3 editor. The Python capstone uses the tests written in Lesson 68 through building and presenting in Lessons 69–70.

## Unit 1 lesson-by-lesson review

The [Unit 1 development plan](unit-01-development.md) connects each of the ten lessons to its own classroom evidence and lab. The shared hour retains 25 minutes of theory and visual explanation, with a second guided example and a scenario question in each lesson. The unit has ten original lesson illustrations, a distinct overview illustration, and separate licensed photograph selections for hardware, controls, input/output and internal parts.

The labs teach physical setup, text editing, software classification, photographed device scenarios, window management, paths, file operations, CPU/RAM/storage, downloads and the Museum Mission. Learners can reopen and export an actual label from the final mission. Unit 1 can be reviewed independently before the next unit is developed.

## Scored quizzes and animated Unit 1 labs

Every lesson now has a quiz that learners can review and submit for an equal-weight score out of 10. A selection stays neutral until submission. Results show correct and incorrect answers with labels, contrasting colours and an explanation. A new attempt starts with shuffled choices, and progress is saved in the learner's browser.

The Computer Foundations labs connect motion to the task. Learners can drag or tap hardware to connect a workstation, follow an Enter signal to different results, drag a file while comparing Copy and Move, and see which values move between CPU, RAM and storage. The remaining labs show the recording path, the editing and file workspace, window size and focus, folder navigation, the download route and the final saved exhibit label. Keyboard and click controls are available for drag activities, and the animations respect reduced-motion settings.

### Immediate feedback and real-world examples

The shared quiz displays a score out of ten throughout the attempt. Each selected answer is marked and explained immediately, with the correct option identified after a miss. Learners can revisit completed questions or start a fresh attempt from the results.

Unit 1 adds a different attributed real-world example to every lesson. The Photos slide and lesson map give learners a prompt with a reveal control, while the labs use colour and motion to show connected hardware, the input signal and active file drop targets.
