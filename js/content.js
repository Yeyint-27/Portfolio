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
    title: "Cycloidal drive actuator",
    status: "Complete", // "Complete" or "In development"
    dates: "August 2026 – September 2026",
    role: "Summer project, design, analysis, fabrication, testing",
    summary: "Compact, low-backlash cycloidal reducer for robot arm joints.",
    tags: ["SolidWorks", "ANSYS", "GD&T", "Assembly", "3D printing"],
    cover: "projects/cycloidal-actuator/img/cover.webp",
    hero: { type: "image", src: "projects/cycloidal-actuator/img/cover.webp" },

    // One continuous write-up. Use a list of strings for several paragraphs.
    overview: [
      "I designed and built a modular cycloidal actuator from scratch for my robotic arm. I wanted a joint I could assemble, take apart, and modify as the arm developed. In SolidWorks, I planned the assembly sequence alongside the geometry, thinking through how the discs, rollers, bearings, and output shaft would fit into the housing and how I would reach the fasteners once the parts were in place. I 3D-printed the custom components, assembled the gearbox by hand, and tested it under load and during changes in direction. The modular design let me remove and revise individual parts, then reassemble the actuator and test each change.",
    ],

    // A few key numbers or facts (label + value) 
    data: [
      { label: "Torque test peak reading", value: "3.49 Nm" },
      { label: "Theoretical reduction ratio", value: "23 : 1" },
      { label: "Efficiency", value: "60%" },
      { label: "Hardware", value: "NEMA 17, TMC2209 driver, ESP32, PSU LRS 350-24" },
      { label: "Manufacturing", value: "FDM printed parts, steel dowel pins, M3 fasteners, bearings, brass inserts" },
    ],

    // Photo sections, stacked in chronological order. Each shows its first photo;
    // "View all" expands the rest. Sections with no photos are hidden.
    photoGroups: [
      { title: "CAD model", photos: [
        { src: "projects/cycloidal-actuator/img/cad-assembly.webp", title: "Full assembly", caption: "SolidWorks model of the actuator on its NEMA 17 motor." },
        { src: "projects/cycloidal-actuator/img/cad-exploded.webp", title: "Exploded view", caption: "What's inside the actuator." },
        { src: "projects/cycloidal-actuator/img/cad-section.webp", title: "Cross section", caption: "Cross section of the actuator." },
        { src: "projects/cycloidal-actuator/img/cycloidal-disk.webp", title: "Under the lid", caption: "View of cycloidal disc inside the housing." },
      ] },
      { title: "Analysis", photos: [
        // { src: "projects/cycloidal-actuator/img/fea-disc.webp", title: "ANSYS stress on the cycloid disc" },
      ] },
      { title: "Physical assembly", photos: [
        { src: "projects/cycloidal-actuator/img/01-parts.webp", title: "Parts layout", caption: "Printed housing with pin ring, two cycloid discs, output plate, steel dowel pins, main bearing and NEMA 17 motor before assembly." },
        { src: "projects/cycloidal-actuator/img/02-internals.webp", title: "Cycloid stage", caption: "Cycloid disc seated inside the ring of steel pins, with the output pins through the disc and the eccentric cam at the center." },
        { src: "projects/cycloidal-actuator/img/03-output-face.webp", title: "Assembled output", caption: "Output face on the main bearing, with brass threaded inserts for mounting." },
        { src: "projects/cycloidal-actuator/img/cover.webp", title: "Finished actuator", caption: "Closed actuator mounted on the NEMA 17 motor." },
      ] },
      { title: "Electronics", photos: [
        { src: "projects/cycloidal-actuator/img/04-electronics.webp", title: "Control electronics", caption: "ESP32 dev board driving a TMC2209 stepper driver on a breadboard." },
      ] },
    ],

    videos: [
      // type "file": an MP4 in this project's videos folder (under ~20 MB)
      // type "youtube": src is the video ID from the YouTube link (the part after v=)
      { type: "youtube", src: "au-p88gxFvg", shape: "1080 / 1208", title: "Torque test · 4 000 g on the scale" },
      { type: "youtube", src: "9wg3slhuDts", shape: "portrait", title: "Cycloidal mechanism" },
      { type: "youtube", src: "bUauHHagNB8", shape: "portrait", title: "Endurance test" },
      { type: "youtube", src: "B4fOHamVVTY", shape: "1080 / 1208", title: "CAD model of the cycloidal mechanism" },
    ],

    drawings: "", // later: "projects/cycloidal-actuator/docs/drawings.pdf" (shown in a PDF viewer)

    documents: [], // later: { name: "Design report", path: "projects/cycloidal-actuator/docs/design-report.pdf", detail: "PDF" }
    conclusion: "The actuator exceeded the initial efficiency target of 50% and exhibited low backlash during directional changes. Testing under load showed that the gearbox could increase output torque, although mechanical losses remained significant. The modular design made it easy to replace worn components and upgrade parts. Further testing is needed to evaluate dynamics loading, repeatability, accuracy, and long-term durability.",
    links: [
      { name: "GitHub repository", url: "https://github.com/Yeyint-27/3d-printed-Cycloidal-Drive-Actuator-23-1", detail: "CAD files and code" },
    ],

  },

  {
    id: "q-rot",
    title: "Q-rot robotic arm",
    status: "In development",
    dates: "N/A",
    role: "N/A",
    summary: "Robotic arm project where I am leading my team and responsible for overall design and development.",
    tags: ["N/A"],
    cover: "projects/q-rot/img/cover.webp",
    hero: { type: "image", src: "projects/q-rot/img/cover.webp" },
    overview:
      "N/A",
    data: [], // e.g. { label: "Reach", value: "450 mm" }
    figures: [{ src: "projects/q-rot/img/render.webp", title: "Current CAD render", caption: "" }],
    videos: [],
    drawings: "",
    documents: [],
    conclusion: "N/A",
    links: [
      // { name: "GitHub repository", url: "https://github.com/Yeyint-27/...", detail: "CAD files and code" },
    ],
  },

  {
    id: "combat-robot",
    title: "Combat robot",
    status: "Complete",
    dates: "Oct 2025 – Nov 2025",
    role: "Team member · Berkeley Mini Killer Robot Competition",
    summary: "Competition combat robot built with a team for the Berkeley competition.",
    tags: ["3D modeling", "Electronics","Fabrication", "Teamwork", "Testing"],
    cover: "projects/combat-robot/img/cover.webp",
    hero: { type: "image", src: "projects/combat-robot/img/cover.webp" },
    overview: "We designed and built a mini 3D-printed combat robot for the Berkeley competition, focusing on a lightweight chassis, efficient drive system, and a spinning weapon for competitive performance.",
    data: [
      { label: "Weight", value: "0.985 lb" },
    ],
    photoGroups: [
      { title: "CAD model", photos: [
        { src: "projects/combat-robot/img/cad-chassis.webp", title: "Chassis", caption: "Main chassis with the battery and electronics bays and the drive wheel slots." },
        { src: "projects/combat-robot/img/cad-lid.webp", title: "Top plate", caption: "Top plate with cutouts for the drive wheels." },
        { src: "projects/combat-robot/img/cad-weapon.webp", title: "Weapon", caption: "Toothed spinning weapon with lightening pockets." },
        { src: "projects/combat-robot/img/cad-gear.webp", title: "Helical gear", caption: "" },
        { src: "projects/combat-robot/img/cad-pinion.webp", title: "Helical pinion", caption: "" },
      ] },
      { title: "Physical assembly", photos: [
        { src: "projects/combat-robot/img/01-top.webp", title: "Top view", caption: "Finished robot with the battery and electronics visible through the top plate." },
        { src: "projects/combat-robot/img/02-weight.webp", title: "Weigh-in", caption: "0.985 lb on the scale." },
        { src: "projects/combat-robot/img/cover.webp", title: "Finished robot", caption: "Side view of the finished robot." },
      ] },
    ],
    videos: [
      { type: "youtube", src: "vXqZoFZXSPo", shape: "portrait", title: "Video 1" },
      { type: "youtube", src: "IDeQalLwS7E", shape: "portrait", title: "Video 2" },
    ],
    drawings: "",
    documents: [],
    conclusion: "The robot performed well for the competition but unfortunately we were eliminated in the early rounds due to power loss.",
    links: [
      { name: "GitHub repository", url: "https://github.com/Yeyint-27/Berkeley-Battle-Bot-Competition", detail: "Project files" },
    ],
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
    overview: "[The engine, the test, what failed, and how you worked out why.]",
    data: [], // e.g. { label: "Peak EGT", value: "750 °C" }
    photoGroups: [
      { title: "Test setup", photos: [
        { src: "projects/turbojet/img/cover.webp", title: "Engine on the test stand", caption: "Turbocharger-based turbojet with combustion chamber, exhaust nozzle, propane supply and instrument panel, with the leaf blower attached to the compressor inlet." },
        { src: "projects/turbojet/img/01-starter.webp", title: "Starter", caption: "Electric leaf blower with a taped extension, used to spin up the compressor for start." },
        { src: "projects/turbojet/img/03-team.webp", title: "After the test", caption: "With the engine after the test run." },
      ] },
    ],
    videos: [
      { type: "youtube", src: "AOq6XCfLLe4", shape: "portrait", title: "Video 1" },
      { type: "youtube", src: "fYz9MdrIO0c", shape: "portrait", title: "Video 2" },
    ],
    drawings: "",
    documents: [], // later: { name: "Failure analysis report", path: "projects/turbojet/docs/failure-analysis.pdf", detail: "PDF" }
    conclusion: "[Outcomes: what the tests showed (numbers vs. targets), the main failure or limit and its cause, and what the next iteration changes.]",
    links: [],
  },
];
