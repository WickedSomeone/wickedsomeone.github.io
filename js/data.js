/*
  PORTFOLIO CONTENT — edit this file only.
  Text containing "[TODO" is a placeholder and is shown with a visible marker.
  Set a link to "" (empty) to hide it. Replace "#TODO" links with real URLs.
*/
window.PORTFOLIO = {
  site: { url: "https://wickedsomeone.github.io/" },

  profile: {
    name: "Lance Harrington",
    role: "Software & Game Developer",
    headline: "I build games and apps with Unity/C# and Java.",
    tagline:
      "B.S. in Simulation & Game Design (University of Baltimore) and Unity Certified Associate Programmer, looking for my first software or game development role.",
    location: "Essex, Maryland",
    availability: "Open to entry-level software and game development roles",
    about: [
      "I'm a software and game developer with a B.S. in Simulation and Game Design from the University of Baltimore, where I specialized in programming and development and minored in mobile app development.",
      "My coursework centered on building games in Unity with C#, and on Java applications that grew into Android apps built in Android Studio. I also hold the Unity Certified Associate: Programmer credential from Unity Technologies.",
      "[TODO: 1–2 sentences in your own voice: what kind of games/software excite you, what you want to work on next, and what teammates can expect from you.]"
    ]
  },

  links: {
    github: "https://github.com/WickedSomeone",
    linkedin: "https://www.linkedin.com/in/lancewharrington/",
    email: "Lancewharrington@gmail.com", // rendered as mailto:
    resume: "#TODO",   // e.g. assets/resume.pdf
    itch: ""           // optional itch.io page
  },

  // Extend: add a group object, or add strings to "items".
  skills: {
    groups: [
      { name: "Game Development", icon: "🎮",
        items: ["Unity", "C#", "Gameplay programming", "Game design"] },
      { name: "Programming Languages", icon: "💻",
        items: ["C#", "Java"] },
      { name: "Mobile", icon: "📱",
        items: ["Android Studio", "Android (Java)"] },
      { name: "Tools & Workflow", icon: "🛠️",
        items: ["[TODO: Git/GitHub]", "[TODO: Visual Studio / Rider]", "[TODO: other tools]"] }
    ]
  },

  education: [
    {
      title: "B.S., Simulation and Game Design",
      org: "University of Baltimore",
      detail: "Specialization in programming and development. Minor in mobile app development. Focus on Unity/C# game development and Java/Android applications.",
      date: "Graduated June 2025"
    }
  ],

  certifications: [
    {
      title: "Unity Certified Associate: Programmer",
      org: "Unity Technologies",
      detail: "Validates foundational Unity programming skills in C#.",
      date: "[TODO: year]",
      link: "" // credential verification URL, if you have one
    }
  ],

  /*
    Project template — copy a block and fill it in.
    Fields: title, type, summary, problem, role, tech[], outcome, links[{label,url}], image (optional path), featured
  */
  projects: [
    {
      title: "Iron Echoes: Zenus Uprising",
      type: "Unity game (playable prototype)",
      featured: true,
      summary: "An unfinished Unity game with a playable prototype. [TODO: one-line description of the game.]",
      problem: "[TODO: What were you building and what challenge did it pose? e.g. boss fights, quests, save system.]",
      role: "[TODO: Your exact role, which systems YOU built vs. teammates, team size.]",
      tech: ["Unity", "C#"],
      outcome: "Reached a playable prototype; development was not completed. [TODO: what you learned / what the prototype demonstrates.]",
      links: [{ label: "Play prototype", url: "#TODO" }, { label: "Source", url: "#TODO" }],
      image: ""
    },
    {
      title: "[TODO: Android app project]",
      type: "Android app",
      featured: true,
      summary: "[TODO: What the app does.]",
      problem: "[TODO: Who is it for and what problem does it solve?]",
      role: "[TODO: Your role.]",
      tech: ["Java", "Android Studio"],
      outcome: "[TODO: Result.]",
      links: [{ label: "Source", url: "#TODO" }],
      image: ""
    },
    {
      title: "[TODO: Third project]",
      type: "[TODO: game / app / tool]",
      featured: false,
      summary: "[TODO]",
      problem: "[TODO]",
      role: "[TODO]",
      tech: ["[TODO]"],
      outcome: "[TODO]",
      links: [],
      image: ""
    }
  ]
};
