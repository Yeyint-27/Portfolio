/* ============================================================
   CONTENT FILE — edit this file to change your whole site.
   Every page reads from here. You never need to touch the HTML.
   Text in [brackets] is a placeholder: replace it with your own.
   ============================================================ */

const SITE = {
  name: "Zay Ye Yint Thaw",
  shortName: "Zay Thaw",
  headline: "Hi, I'm Zay, a mechanical engineering student.",
  intro:
    "I'm studying at De Anza College and transferring to San José State University in Fall 2027. I focus on mechanical systems, automation and manufacturing. Scroll down to see the projects I've had the most fun building, and thanks for stopping by.",
  location: "San Jose, CA",
  email: "zay.yy.thaw@gmail.com",
  linkedin: "https://www.linkedin.com/in/zay-thaw/",
  github: "https://github.com/Yeyint-27",
  resume: "assets/resume.pdf",
  photo: "assets/img/headshot.jpg", // .jpg, .jpeg, .png or .webp all work

  education: [
    { school: "San José State University", detail: "B.S. Mechanical Engineering · Transfer, Fall 2027" },
    { school: "De Anza College", detail: "Mechanical Engineering · GPA 3.8+" },
  ],

  // Certifications: add "file" to make it a button that opens the PDF
  certifications: [
    { name: "SolidWorks CSWA", file: "assets/certs/cswa.pdf" },
  ],

  skills: {
    "CAD and design": ["SolidWorks", "CAD", "3D modeling", "Tolerance stack-up analysis", "GD&T"],
    "Analysis": ["ANSYS (developing)", "MATLAB (developing)", "Failure analysis"],
    "Manufacturing": ["3D printing (FDM)", "Assembly and testing"],
    "Programming": ["Python", "Arduino"],
  },

  /* ---- Tailoring per application ----
     Visit yoursite.com/?for=robotics to show only those projects, in that order.
     Add as many profiles as you like. "default" is used with no ?for= in the link. */
  profiles: {
    default: ["cycloidal-actuator", "q-rot", "combat-robot", "turbojet"],
    robotics: ["cycloidal-actuator", "q-rot", "combat-robot"],
    aerospace: ["turbojet", "cycloidal-actuator", "q-rot"],
    manufacturing: ["cycloidal-actuator", "combat-robot", "q-rot"],
  },
};

/* ============================================================
   PROJECTS
   Each project gets its own page automatically: project.html?id=<id>
   Put a project's photos, videos and PDFs in projects/<id>/ (img, videos, docs).
   CAD files and code live elsewhere (GitHub etc.): add them under "links".
   Delete any section you do not need — empty sections are hidden.
   ============================================================ */

const PROJECTS = [
  {
    id: "cycloidal-actuator",
    title: "Cycloidal gear actuator",
    status: "Complete", // "Complete" or "In development"
    dates: "[Month Year – Month Year]",
    role: "Solo project · design, analysis, fabrication, testing",
    summary: "Compact, low-backlash cycloidal reducer for robot arm joints.",
    tags: ["SolidWorks", "ANSYS", "GD&T", "3D printing"],
    cover: "projects/cycloidal-actuator/img/cover.webp",
    hero: { type: "image", src: "projects/cycloidal-actuator/img/cover.webp" },

    stats: [
      { label: "Reduction ratio", value: "[XX : 1]" },
      { label: "Peak torque", value: "[XX N·m]" },
      { label: "Backlash", value: "[X.X°]" },
      { label: "Mass", value: "[XXX g]" },
    ],

    overview:
      "[2–3 sentences: what it is, why you built it, and what you did. Example: A single-stage cycloidal reducer designed to replace off-the-shelf planetary gearboxes that had too much backlash for precise arm positioning.]",

    constraints: [
      "[Backlash target, e.g. under 0.5°]",
      "[Torque target from your motor]",
      "[Size and cost limits]",
      "[Manufacturing limit, e.g. printable on a hobby FDM printer]",
    ],

    decisions: [
      { q: "Why cycloidal instead of planetary?", a: "[Your reasoning: ratio per stage, backlash, load sharing across lobes.]" },
      { q: "[Another decision you made]", a: "[What the analysis or testing showed, and what you changed.]" },
    ],

    figures: [
      // In chronological order, top to bottom. title = short name, caption = one line of detail.
      { src: "projects/cycloidal-actuator/img/01-parts.webp", title: "Parts layout", caption: "Printed housing with pin ring, two cycloid discs, output plate, steel dowel pins, main bearing and NEMA 17 motor before assembly." },
      { src: "projects/cycloidal-actuator/img/02-internals.webp", title: "Cycloid stage", caption: "Cycloid disc seated inside the ring of steel pins, with the output pins through the disc and the eccentric cam at the center." },
      { src: "projects/cycloidal-actuator/img/03-output-face.webp", title: "Assembled output", caption: "Closed actuator: output face on the main bearing, with brass threaded inserts for mounting." },
      { src: "projects/cycloidal-actuator/img/04-electronics.webp", title: "Control electronics", caption: "Test setup: ESP32 dev board driving a TMC2209 stepper driver on a breadboard." },
    ],

    videos: [
      // type "youtube": src is the video ID from the YouTube link (the part after v=)
      { type: "youtube", src: "[YOUTUBE_VIDEO_ID]", title: "Full test run" },
      // type "file": an MP4 in the project's videos folder (keep each under ~10 MB)
      { type: "file", src: "projects/cycloidal-actuator/videos/assembly.mp4", poster: "projects/cycloidal-actuator/img/assembly-thumb.webp", title: "Assembly timelapse" },
      { type: "file", src: "projects/cycloidal-actuator/videos/backlash-test.mp4", poster: "", title: "Backlash test with dial indicator" },
      { type: "file", src: "projects/cycloidal-actuator/videos/failure.mp4", poster: "", title: "V1 failure" },
    ],

    results: {
      rows: [
        // [metric, target, measured, "pass" | "close" | "miss"]
        ["Backlash", "[target]", "[measured]", "pass"],
        ["Peak torque", "[target]", "[measured]", "pass"],
        ["Efficiency", "[target]", "[measured]", "close"],
      ],
      note: "[Explain any missed target and what you would change.]",
    },



    drawings: "", // later: "projects/cycloidal-actuator/docs/drawings.pdf" (shown in a PDF viewer)

    documents: [], // later: { name: "Design report", path: "projects/cycloidal-actuator/docs/design-report.pdf", detail: "PDF" }
    links: [
      { name: "GitHub repository", url: "https://github.com/Yeyint-27/3d-printed-Cycloidal-Drive-Actuator-23-1", detail: "CAD files and code" },
    ],

    lessons: [
      "[A specific thing you learned]",
      "[Something that mattered more than you expected]",
      "[What the next version will change]",
    ],
  },

  {
    id: "q-rot",
    title: "Q-rot robotic arm",
    status: "In development",
    dates: "[Month Year – present]",
    role: "Project lead · all mechanical design · team of 4",
    summary: "Robotic arm project where I lead the team and own the mechanical design.",
    tags: ["SolidWorks", "Kinematics", "Leadership"],
    cover: "projects/q-rot/img/cover.webp",
    hero: { type: "image", src: "projects/q-rot/img/cover.webp" },
    stats: [
      { label: "Degrees of freedom", value: "[X]" },
      { label: "Reach", value: "[XXX mm]" },
      { label: "Payload", value: "[X kg]" },
      { label: "Team", value: "4" },
    ],
    overview:
      "[What Q-rot is and its goal. Mention that you lead the project and do all mechanical design, while three teammates help with assembly.]",
    constraints: ["[Constraint]", "[Constraint]"],
    decisions: [{ q: "[Design question]", a: "[Your answer]" }],
    figures: [{ src: "projects/q-rot/img/render.webp", caption: "Fig 1. Current CAD render" }],
    videos: [],
    results: null,
    drawings: "",
    documents: [],
    links: [
      // { name: "GitHub repository", url: "https://github.com/Yeyint-27/ ...", detail: "CAD files and code" },
    ],
    lessons: ["[Leadership or design lesson so far]"],
  },

  {
    id: "combat-robot",
    title: "Combat robot",
    status: "Complete",
    dates: "[Month Year]",
    role: "Team member · Berkeley Mini Killer Robot Competition",
    summary: "Competition combat robot built with a team for the Berkeley competition.",
    tags: ["Fabrication", "Teamwork", "Testing"],
    cover: "projects/combat-robot/img/cover.webp",
    hero: { type: "image", src: "projects/combat-robot/img/cover.webp" },
    stats: [
      { label: "Weight class", value: "[X lb]" },
      { label: "Result", value: "[placement]" },
    ],
    overview: "[What the robot did, and exactly which parts you designed or built.]",
    constraints: ["[Weight limit]", "[Rules or budget]"],
    decisions: [],
    figures: [],
    videos: [{ type: "youtube", src: "[YOUTUBE_VIDEO_ID]", title: "Best match highlights" }],
    results: null,
    drawings: "",
    documents: [],
    links: [
      { name: "GitHub repository", url: "https://github.com/Yeyint-27/Berkeley-Battle-Bot-Competition", detail: "Project files" },
    ],
    lessons: ["[Lesson from competing]"],
  },

  {
    id: "turbojet",
    title: "DIY turbojet testing and failure analysis",
    status: "Complete",
    dates: "[Month Year]",
    role: "Test support and failure analysis · friend's engine",
    summary: "Helped run a friend's DIY turbojet test and analyzed the failure.",
    tags: ["Failure analysis", "Testing", "Thermal"],
    cover: "projects/turbojet/img/cover.webp",
    hero: { type: "image", src: "projects/turbojet/img/cover.webp" },
    stats: [],
    overview: "[The engine, the test, what failed, and how you worked out why.]",
    constraints: [],
    decisions: [{ q: "What caused the failure?", a: "[Your root-cause reasoning and the evidence.]" }],
    figures: [{ src: "projects/turbojet/img/damage.webp", caption: "Fig 1. Post-test damage" }],
    videos: [{ type: "file", src: "projects/turbojet/videos/test-run.mp4", poster: "", title: "Test run" }],
    results: null,
    drawings: "",
    documents: [], // later: { name: "Failure analysis report", path: "projects/turbojet/docs/failure-analysis.pdf", detail: "PDF" }
    links: [],
    lessons: ["[What you would test differently]"],
  },
];
