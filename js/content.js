/* ============================================================
   CONTENT FILE — edit this file to change your whole site.
   Every page reads from here. You never need to touch the HTML.
   Text in [brackets] is a placeholder: replace it with your own.
   ============================================================ */

const SITE = {
  name: "Zay Ye Yint Thaw",
  shortName: "Zay Thaw",
  headline: "Mechanical engineer building actuators, robots and automated systems",
  intro:
    "Mechanical engineering student at De Anza College, transferring to San José State University in Fall 2027. I focus on automation, manufacturing and integrated systems, and I like taking designs from CAD to tested hardware.",
  location: "San Jose, CA",
  email: "zay.yy.thaw@gmail.com",
  linkedin: "https://www.linkedin.com/in/[your-handle]", // paste your LinkedIn profile link here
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
   Put the files for a project in projects/<id>/ (img, videos, cad, code, docs).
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
    hero: { type: "video", src: "projects/cycloidal-actuator/videos/hero.mp4", poster: "projects/cycloidal-actuator/img/cover.webp" },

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
      { src: "projects/cycloidal-actuator/img/sketch.webp", caption: "Fig 1. Initial sketch and hand calculations" },
      { src: "projects/cycloidal-actuator/img/exploded.webp", caption: "Fig 2. Exploded CAD assembly" },
      { src: "projects/cycloidal-actuator/img/fea.webp", caption: "Fig 3. ANSYS stress plot of the cycloid disc" },
      { src: "projects/cycloidal-actuator/img/build.webp", caption: "Fig 4. Assembled prototype" },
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

    cad: {
      viewer: "projects/cycloidal-actuator/cad/actuator.glb", // rotatable 3D model in the browser
      onshape: "", // optional: paste an Onshape public embed link instead
      files: [
        { name: "Full assembly", path: "projects/cycloidal-actuator/cad/actuator-assembly.step", format: "STEP" },
        { name: "SolidWorks pack-and-go", path: "projects/cycloidal-actuator/cad/actuator-solidworks.zip", format: "SLDASM / SLDPRT" },
        { name: "Printable parts", path: "projects/cycloidal-actuator/cad/printable-parts.zip", format: "STL" },
      ],
    },

    code: {
      repo: "", // optional: link to a GitHub repo
      files: [
        { name: "cycloid_profile.py", path: "projects/cycloidal-actuator/code/cycloid_profile.py", lang: "python", desc: "Generates the cycloid disc profile points" },
      ],
    },

    drawings: "projects/cycloidal-actuator/docs/drawings.pdf", // shown in an embedded PDF viewer

    documents: [
      { name: "Design report", path: "projects/cycloidal-actuator/docs/design-report.pdf", detail: "PDF · [XX] pages" },
      { name: "FEA summary", path: "projects/cycloidal-actuator/docs/fea-summary.pdf", detail: "PDF · [X] pages" },
      { name: "Raw test data", path: "projects/cycloidal-actuator/docs/test-data.csv", detail: "CSV" },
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
    cad: {
      viewer: "projects/q-rot/cad/q-rot.glb",
      onshape: "",
      files: [{ name: "Current assembly", path: "projects/q-rot/cad/q-rot.step", format: "STEP" }],
    },
    code: {
      repo: "",
      files: [
        { name: "inverse_kinematics.py", path: "projects/q-rot/code/inverse_kinematics.py", lang: "python", desc: "[Placeholder] Joint angles from a target position" },
        { name: "joint_control.ino", path: "projects/q-rot/code/joint_control.ino", lang: "cpp", desc: "[Placeholder] Stepper joint control firmware" },
      ],
    },
    drawings: "",
    documents: [],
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
    cad: null,
    code: null,
    drawings: "",
    documents: [],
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
    cad: null,
    code: null,
    drawings: "",
    documents: [{ name: "Failure analysis report", path: "projects/turbojet/docs/failure-analysis.pdf", detail: "PDF" }],
    lessons: ["[What you would test differently]"],
  },
];
