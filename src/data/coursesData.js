const courses = [
  {
    id: 1,
    title: "HTML Fundamentals",
    description:
      "Learn HTML from scratch and build the structure of modern web pages.",
    category: "Web Development",
    duration: "3 Weeks",
    // price: 299,
  },
  {
    id: 2,
    title: "CSS Mastery",
    description: "Learn how to style websites and create responsive layouts.",
    category: "Web Development",
    duration: "4 Weeks",
    price: 399,
  },
  {
    id: 3,
    title: "JavaScript Basics",
    description:
      "Understand JavaScript fundamentals and add interactivity to websites.",
    category: "Programming",
    duration: "6 Weeks",
    price: 599,
  },
  {
    id: 4,
    title: "React Fundamentals",
    description:
      "Build modern user interfaces using React components and props.",
    category: "Front-End Development",
    duration: "6 Weeks",
    price: 699,
  },
  {
    id: 5,
    title: "Git & GitHub",
    description:
      "Learn version control and manage your projects using Git and GitHub.",
    category: "Development Tools",
    duration: "2 Weeks",
    price: 199,
  },
  {
    id: 6,
    title: "Figma Essentials",
    description:
      "Learn UI design basics and create website designs using Figma.",
    category: "UI/UX Design",
    duration: "3 Weeks",
  },
  {
    id: 7,
    title: "C++ Fundamentals",
    description: "Learn programming basics using C++.",
    category: "Programming",
    // duration: "5 Weeks",
    // price: 499,
  },
  {
    id: 8,
    title: "SQL & Database Fundamentals",
    description: "Learn how to create databases and manage data using SQL.",
    category: "Databases",
    duration: "4 Weeks",
    price: 399,
  },
  {
    id: 9,
    title: "Responsive Web Design",
    description:
      "Learn how to build websites that adapt to different screen sizes using CSS.",
    category: "Web Development",
    duration: "3 Weeks",
    price: 0,
  },
  {
    id: 10,
    title: "JavaScript DOM Manipulation",
    description:
      "Learn how to select, update, and interact with HTML elements using JavaScript.",
    category: "Programming",
    duration: "2 Weeks",
    price: 0,
  },
  {
    id: 11,
    title: "Bootstrap 5",
    description:
      "Build responsive interfaces faster using Bootstrap's grid system and components.",
    category: "Front-End Development",
    duration: "2 Weeks",
    price: 149,
  },
  {
    id: 12,
    title: "React Hooks",
    description:
      "Understand useState, useEffect, and other essential React Hooks.",
    category: "Front-End Development",
    duration: "3 Weeks",
    price: 249,
  },
  {
    id: 13,
    title: "TypeScript Basics",
    description:
      "Add static typing to JavaScript and write more reliable applications.",
    category: "Programming",
    duration: "3 Weeks",
    price: 299,
  },
  {
    id: 14,
    title: "Python for Beginners",
    description:
      "Start programming with Python and practice variables, conditions, loops, and functions.",
    category: "Programming",
    duration: "4 Weeks",
    price: 0,
  },
  {
    id: 15,
    title: "Data Structures & Algorithms",
    description:
      "Explore common data structures and learn the basics of algorithmic problem solving.",
    category: "Computer Science",
    duration: "6 Weeks",
    price: 499,
  },
  {
    id: 16,
    title: "Working with APIs",
    description:
      "Learn the basics of HTTP requests, JSON, and using APIs in front-end applications.",
    category: "Web Development",
    duration: "2 Weeks",
    price: 0,
  },
]

  const courseDetailsData = {
  1: {
    level: "Beginner",
    lessons: 12,
    longDescription:
      "Start your web development journey by learning HTML, the foundation of every website. Understand how to structure content and create accessible web pages.",
    whatYouWillLearn: [
      "HTML document structure",
      "Headings, paragraphs, and links",
      "Images, lists, and tables",
      "Forms and input elements",
      "Semantic HTML elements",
    ],
    requirements: ["No previous experience required"],
    suitableFor: "Complete beginners interested in web development",
  },

  2: {
    level: "Beginner",
    lessons: 18,
    longDescription:
      "Learn how to transform basic HTML pages into beautiful websites using CSS, layouts, and responsive design techniques.",
    whatYouWillLearn: [
      "CSS selectors and properties",
      "Colors, typography, and backgrounds",
      "Box Model",
      "Flexbox and CSS Grid",
      "Responsive layouts",
    ],
    requirements: ["Basic HTML knowledge"],
    suitableFor: "Beginners who want to become front-end developers",
  },

  3: {
    level: "Beginner",
    lessons: 24,
    longDescription:
      "Learn JavaScript fundamentals and understand how programming logic works while building interactive web experiences.",
    whatYouWillLearn: [
      "Variables and data types",
      "Conditions and loops",
      "Functions and scope",
      "Arrays and objects",
      "Basic problem solving",
    ],
    requirements: ["Basic HTML and CSS knowledge"],
    suitableFor: "Anyone starting their programming journey",
  },

  4: {
    level: "Intermediate",
    lessons: 22,
    longDescription:
      "Learn how to build modern and reusable user interfaces using React. Understand component-based development and manage application data.",
    whatYouWillLearn: [
      "React components and JSX",
      "Props and component composition",
      "State management with useState",
      "Handling events",
      "Rendering lists and conditional UI",
    ],
    requirements: ["HTML, CSS, and JavaScript fundamentals"],
    suitableFor: "Front-end developers moving into React",
  },

  5: {
    level: "Beginner",
    lessons: 10,
    longDescription:
      "Understand version control and learn how to track code changes, manage repositories, and collaborate with other developers.",
    whatYouWillLearn: [
      "Git fundamentals",
      "Repositories and commits",
      "Branches and merging",
      "GitHub repositories",
      "Pull requests and collaboration",
    ],
    requirements: ["Basic computer skills"],
    suitableFor: "Students and developers working on coding projects",
  },

  6: {
    level: "Beginner",
    lessons: 12,
    longDescription:
      "Discover the basics of UI/UX design and learn how to create website layouts and interactive prototypes using Figma.",
    whatYouWillLearn: [
      "Figma interface and tools",
      "Frames and components",
      "Typography and colors",
      "Auto Layout",
      "Prototyping basics",
    ],
    requirements: ["No previous design experience required"],
    suitableFor: "Beginners interested in UI/UX design",
  },

  7: {
    level: "Beginner",
    lessons: 20,
    longDescription:
      "Start programming with C++ and understand fundamental programming concepts through practical examples.",
    whatYouWillLearn: [
      "Variables and data types",
      "Input and output",
      "Conditions and loops",
      "Functions",
      "Arrays and basic problem solving",
    ],
    requirements: ["No previous programming experience required"],
    suitableFor: "Students starting computer science",
  },

  8: {
    level: "Beginner",
    lessons: 16,
    longDescription:
      "Learn how databases work and use SQL to create, organize, retrieve, and manage structured data.",
    whatYouWillLearn: [
      "Database fundamentals",
      "Tables and relationships",
      "SELECT and filtering",
      "INSERT, UPDATE, and DELETE",
      "JOIN operations",
    ],
    requirements: ["Basic computer skills"],
    suitableFor: "Beginners interested in databases and backend development",
  },

  9: {
    level: "Beginner",
    lessons: 12,
    longDescription:
      "Build websites that look and work well across mobile phones, tablets, and desktop screens.",
    whatYouWillLearn: [
      "Responsive design principles",
      "Media queries",
      "Flexible layouts",
      "Mobile-first design",
      "Responsive images",
    ],
    requirements: ["Basic HTML and CSS knowledge"],
    suitableFor: "Front-end developers who want to improve their layouts",
  },

  10: {
    level: "Beginner",
    lessons: 10,
    longDescription:
      "Learn how JavaScript interacts with HTML elements and how to create dynamic web pages using the DOM.",
    whatYouWillLearn: [
      "DOM fundamentals",
      "Selecting HTML elements",
      "Changing content and styles",
      "Event listeners",
      "Creating and removing elements",
    ],
    requirements: ["Basic JavaScript and HTML knowledge"],
    suitableFor: "JavaScript beginners",
  },

  11: {
    level: "Beginner",
    lessons: 12,
    longDescription:
      "Build responsive websites faster using Bootstrap's ready-made components, utility classes, and grid system.",
    whatYouWillLearn: [
      "Bootstrap setup",
      "Grid system",
      "Responsive utilities",
      "Navigation bars and cards",
      "Bootstrap components",
    ],
    requirements: ["Basic HTML and CSS knowledge"],
    suitableFor: "Developers who want to build interfaces faster",
  },

  12: {
    level: "Intermediate",
    lessons: 14,
    longDescription:
      "Explore React Hooks and learn how to manage component state, handle side effects, and reuse logic.",
    whatYouWillLearn: [
      "useState",
      "useEffect",
      "useRef",
      "Custom Hooks",
      "Rules of Hooks",
    ],
    requirements: ["React fundamentals"],
    suitableFor: "React developers who want to improve their skills",
  },

  13: {
    level: "Intermediate",
    lessons: 15,
    longDescription:
      "Improve JavaScript code quality by adding static types and learning how TypeScript helps build more reliable applications.",
    whatYouWillLearn: [
      "Basic TypeScript types",
      "Type annotations",
      "Interfaces and type aliases",
      "Functions and object types",
      "Working with arrays",
    ],
    requirements: ["Basic JavaScript knowledge"],
    suitableFor: "JavaScript developers interested in TypeScript",
  },

  14: {
    level: "Beginner",
    lessons: 18,
    longDescription:
      "Start learning Python through simple examples and practical exercises covering essential programming concepts.",
    whatYouWillLearn: [
      "Python syntax",
      "Variables and data types",
      "Conditions and loops",
      "Functions",
      "Lists and dictionaries",
    ],
    requirements: ["No previous programming experience required"],
    suitableFor: "Complete beginners interested in programming",
  },

  15: {
    level: "Intermediate",
    lessons: 24,
    longDescription:
      "Understand how data structures organize information and how algorithms solve computational problems efficiently.",
    whatYouWillLearn: [
      "Arrays and linked lists",
      "Stacks and queues",
      "Searching algorithms",
      "Sorting algorithms",
      "Time and space complexity",
    ],
    requirements: ["Basic programming knowledge"],
    suitableFor: "Programming students preparing for technical interviews",
  },

  16: {
    level: "Intermediate",
    lessons: 10,
    longDescription:
      "Learn how front-end applications communicate with external services and retrieve data using HTTP requests and APIs.",
    whatYouWillLearn: [
      "What APIs are",
      "HTTP methods",
      "JSON data format",
      "Fetch API",
      "Handling API responses and errors",
    ],
    requirements: ["Basic JavaScript knowledge"],
    suitableFor: "Front-end developers learning to work with real-world data",
  },
};

const coursesWithDetails = courses.map((course) => ({
  ...course,
  ...courseDetailsData[course.id],
}));


export default coursesWithDetails;
