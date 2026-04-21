// courses data — two full sample courses
export const COURSES = [
  {
    id: "html-fundamentals",
    code: "WD-101",
    tag: "FRONTEND",
    semester: "Sem 3",
    title: "HTML Fundamentals",
    description:
      "Master the building blocks of the web. Understand document structure, semantic elements, forms, and accessibility from the ground up.",
    chapters: 18,
    resources: 12,
    topicsCompleted: 6,
    totalTopics: 18,
    modules: [
      {
        id: "m1",
        title: "01: Introduction to HTML",
        topics: [
          {
            id: "t1-1",
            title: "1.1: What is HTML?",
            tags: ["Video", "Notes"],
            youtubeId: "UB1O30fR-EE", // Traversy Media HTML Crash Course
            driveFileId: null,
            description:
              "An overview of HTML, how browsers interpret markup, and the role of HTML in the web stack.",
          },
          {
            id: "t1-2",
            title: "1.2: Document Structure",
            tags: ["Video", "Notes"],
            youtubeId: "UB1O30fR-EE",
            driveFileId: null,
            description:
              "DOCTYPE, html, head, body — understanding the skeleton of every web page.",
          },
          {
            id: "t1-3",
            title: "1.3: Text Elements & Headings",
            tags: ["Video"],
            youtubeId: "UB1O30fR-EE",
            driveFileId: null,
            description:
              "h1–h6, p, span, strong, em — how to mark up text content with meaning.",
          },
        ],
      },
      {
        id: "m2",
        title: "02: Semantic HTML",
        topics: [
          {
            id: "t2-1",
            title: "2.1: Semantic Elements",
            tags: ["Video", "Notes"],
            youtubeId: "kGW8Al_cga4", // Kevin Powell Semantic HTML
            driveFileId: null,
            description:
              "header, footer, nav, main, section, article — writing HTML that means something.",
          },
          {
            id: "t2-2",
            title: "2.2: Links & Navigation",
            tags: ["Video"],
            youtubeId: "kGW8Al_cga4",
            driveFileId: null,
            description:
              "Anchor tags, href, target, relative vs absolute paths, and building nav menus.",
          },
          {
            id: "t2-3",
            title: "2.3: Images & Media",
            tags: ["Video", "Notes"],
            youtubeId: "kGW8Al_cga4",
            driveFileId: null,
            description:
              "img, alt attributes, figure, figcaption, audio, video — embedding rich media.",
          },
        ],
      },
      {
        id: "m3",
        title: "03: Forms & Input",
        topics: [
          {
            id: "t3-1",
            title: "3.1: Form Basics",
            tags: ["Video", "Notes"],
            youtubeId: "fNcJuPIZ2WE", // HTML Forms
            driveFileId: null,
            description:
              "form, action, method — building the container for user input.",
          },
          {
            id: "t3-2",
            title: "3.2: Input Types",
            tags: ["Video"],
            youtubeId: "fNcJuPIZ2WE",
            driveFileId: null,
            description:
              "text, email, password, number, date, checkbox, radio — all the input variants.",
          },
          {
            id: "t3-3",
            title: "3.3: Form Validation",
            tags: ["Video"],
            youtubeId: "fNcJuPIZ2WE",
            driveFileId: null,
            description:
              "required, pattern, min, max — native HTML validation before you touch JavaScript.",
          },
        ],
      },
    ],
  },
  {
    id: "javascript-core",
    code: "WD-201",
    tag: "JAVASCRIPT",
    semester: "Sem 3",
    title: "JavaScript Core Concepts",
    description:
      "Deep-dive into the language powering the modern web. From variables and functions to closures, async/await, and the event loop.",
    chapters: 24,
    resources: 20,
    topicsCompleted: 4,
    totalTopics: 24,
    modules: [
      {
        id: "m1",
        title: "01: JS Foundations",
        topics: [
          {
            id: "t1-1",
            title: "1.1: Variables & Data Types",
            tags: ["Video", "Notes"],
            youtubeId: "PkZNo7MFNFg", // freeCodeCamp JS Full Course
            driveFileId: null,
            description:
              "var, let, const — understanding scope, hoisting, and the six primitive types.",
          },
          {
            id: "t1-2",
            title: "1.2: Operators & Expressions",
            tags: ["Video"],
            youtubeId: "PkZNo7MFNFg",
            driveFileId: null,
            description:
              "Arithmetic, comparison, logical, ternary — every operator you'll use daily.",
          },
          {
            id: "t1-3",
            title: "1.3: Control Flow",
            tags: ["Video", "Notes"],
            youtubeId: "PkZNo7MFNFg",
            driveFileId: null,
            description:
              "if/else, switch, for, while — directing the flow of your programs.",
          },
        ],
      },
      {
        id: "m2",
        title: "02: Functions & Scope",
        topics: [
          {
            id: "t2-1",
            title: "2.1: Function Declarations",
            tags: ["Video", "Notes"],
            youtubeId: "e57ReoUn6kM", // JS Functions Traversy
            driveFileId: null,
            description:
              "Function declarations vs expressions, parameters, return values, and default args.",
          },
          {
            id: "t2-2",
            title: "2.2: Arrow Functions",
            tags: ["Video"],
            youtubeId: "e57ReoUn6kM",
            driveFileId: null,
            description:
              "ES6 arrow syntax, implicit returns, and how 'this' behaves differently.",
          },
          {
            id: "t2-3",
            title: "2.3: Closures",
            tags: ["Video", "Notes"],
            youtubeId: "3a0I8ICR1Vg", // Closures explained
            driveFileId: null,
            description:
              "One of JavaScript's most powerful features — functions that remember their environment.",
          },
        ],
      },
      {
        id: "m3",
        title: "03: Async JavaScript",
        topics: [
          {
            id: "t3-1",
            title: "3.1: Callbacks",
            tags: ["Video", "Notes"],
            youtubeId: "PoRJizFvM7s", // Async JS Traversy
            driveFileId: null,
            description:
              "The original async pattern — callbacks, callback hell, and why we moved on.",
          },
          {
            id: "t3-2",
            title: "3.2: Promises",
            tags: ["Video", "Notes"],
            youtubeId: "PoRJizFvM7s",
            driveFileId: null,
            description:
              ".then(), .catch(), Promise.all() — the cleaner way to handle async.",
          },
          {
            id: "t3-3",
            title: "3.3: Async / Await",
            tags: ["Video"],
            youtubeId: "PoRJizFvM7s",
            driveFileId: null,
            description:
              "Writing async code that reads like synchronous — the modern standard.",
          },
        ],
      },
    ],
  },
];

export const getCourseById = (id) => COURSES.find((c) => c.id === id);
export const getTopicById = (course, topicId) => {
  for (const mod of course.modules) {
    const topic = mod.topics.find((t) => t.id === topicId);
    if (topic) return { topic, module: mod };
  }
  return null;
};
