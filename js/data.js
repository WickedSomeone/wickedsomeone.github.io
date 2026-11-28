/*
  PORTFOLIO CONTENT — edit this file only.
  Text containing "[TODO" is a placeholder and is shown with a visible marker.
  Set a link to "" (empty) to hide it. Replace "#TODO" links with real URLs.
*/
window.PORTFOLIO = {
  site: { url: "https://wickedsomeone.github.io/" },

  profile: {
    name: "Lance William Harrington",
    role: "Software & Game Developer",
    headline: "I build modular Unity gameplay systems and Java/Android apps.",
    tagline:
      "B.S. in Simulation and Game Design from the University of Baltimore. Unity Certified Associate: Programmer. Open to entry-level game and software development roles.",
    location: "Essex, Maryland",
    availability: "Open to entry-level software and game development roles",
    about: [
      "I'm a software and game developer with a B.S. in Simulation and Game Design from the University of Baltimore, where I specialized in programming and development and minored in mobile app development.",
      "My coursework centered on building games in Unity with C# and Java applications for Android. I enjoy creating interactive systems and am looking for an entry-level role where I can keep learning while contributing to a development team."
    ]
  },

  links: {
    github: "https://github.com/WickedSomeone",
    linkedin: "https://www.linkedin.com/in/lancewharrington/",
    email: "Lancewharrington@gmail.com", // rendered as mailto:
    resume: "assets/Lance-Harrington-Resume.pdf",
    itch: "https://wickedsomeone.itch.io/"
  },

  // Extend: add a group object, or add strings to "items".
  skills: {
    groups: [
      { name: "Game Development", icon: "🎮",
        items: ["Unity 6", "C#", "Gameplay programming", "State machines", "ScriptableObjects"] },
      { name: "Programming Languages", icon: "💻",
        items: ["C#", "Java"] },
      { name: "Mobile", icon: "📱",
        items: ["Android Studio", "Android (Java)"] },
      { name: "Tools & Workflow", icon: "🛠️",
        items: ["Git", "GitHub", "Universal Render Pipeline", "Input System", "Cinemachine"] }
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
      title: "Modular Boss Fight System",
      type: "Unity 6 gameplay systems",
      featured: true,
      summary: "An early-stage Unity 6 project exploring reusable character architecture for action combat.",
      problem: "How can character behavior be composed from small, swappable systems rather than one monolithic controller?",
      role: "Personal development project. [TODO: confirm the specific systems you implemented.]",
      tech: ["Unity 6", "C#", "URP", "Input System", "Cinemachine"],
      outcome: "README documents a playable character and BossFight test scene. Player rig/operator architecture and player states are implemented; boss AI and enemy states are explicitly not implemented.",
      links: [{ label: "GitHub source (private)", url: "https://github.com/WickedSomeone/Modular_Boss_Fight_System" }],
      image: ""
    },
    {
      title: "Iron Echoes: Zenus Uprising",
      type: "Unity team capstone · playable prototype",
      featured: true,
      summary: "An unfinished team capstone action RPG that reached a playable prototype.",
      problem: "[TODO: Briefly describe the game and the main development challenge.]",
      role: "The previous portfolio lists contributions to a modular quest/dialogue system, enemy AI/audio, boss mechanics, a Shader Graph outline shader, and character art. [TODO: confirm your exact ownership and team size.]",
      tech: ["Unity", "C#", "Shader Graph"],
      outcome: "Reached a playable prototype; the game remains unfinished. [TODO: what the prototype demonstrates and what you learned.]",
      links: [
        { label: "GitHub source (private)", url: "https://github.com/WickedSomeone/Iron-Echoes-Capstone" },
        { label: "itch.io profile", url: "https://wickedsomeone.itch.io/" },
        { label: "Play prototype", url: "#TODO: project-specific playable URL" }
      ],
      image: ""
    },
    {
      title: "Ethereal Armageddon",
      type: "Unity · Game 370 team project",
      featured: false,
      summary: "A University of Baltimore Game 370 final project. [TODO: describe the game from the previous portfolio.]",
      problem: "[TODO: project challenge]",
      role: "[TODO: your role and specific contributions]",
      tech: ["Unity", "C#"],
      outcome: "[TODO: verified project outcome]",
      links: [{ label: "GitHub source (private)", url: "https://github.com/WickedSomeone/SchoolProject_Game370_EtherialArmageddon" }, { label: "itch.io profile", url: "https://wickedsomeone.itch.io/" }],
      image: ""
    },
    {
      title: "Echoes of Chaos",
      type: "Unity · Game 445 project",
      featured: false,
      summary: "[TODO: describe the game from the previous portfolio.]",
      problem: "[TODO: project challenge]",
      role: "[TODO: your role and specific contributions]",
      tech: ["Unity", "C#"],
      outcome: "[TODO: verified project outcome]",
      links: [{ label: "GitHub source (private)", url: "https://github.com/WickedSomeone/SchoolProjectWorkspace_Game445_EchosOfChaos" }, { label: "itch.io profile", url: "https://wickedsomeone.itch.io/" }],
      image: ""
    },
    {
      title: "Influence Game Dev Kit",
      type: "Unity · Game 445 project",
      featured: false,
      summary: "[TODO: describe the project's purpose from the previous portfolio.]",
      problem: "[TODO: project challenge]",
      role: "[TODO: your role and specific contributions]",
      tech: ["Unity", "C#"],
      outcome: "[TODO: verified project outcome]",
      links: [{ label: "GitHub source (private)", url: "https://github.com/WickedSomeone/SchoolProject_Game445_InfluenceGameDevKit" }],
      image: ""
    },
    {
      title: "The Last Bastion",
      type: "Unity game · additional project",
      featured: false,
      summary: "[TODO: describe the game from the previous portfolio.]",
      problem: "[TODO: project challenge]",
      role: "[TODO: your role and specific contributions]",
      tech: ["Unity", "C#"],
      outcome: "[TODO: verified project outcome]",
      links: [{ label: "itch.io profile", url: "https://wickedsomeone.itch.io/" }],
      image: ""
    },
    {
      title: "Photogrammetry Game",
      type: "Unity game · additional project",
      featured: false,
      summary: "[TODO: describe the project from the previous portfolio.]",
      problem: "[TODO: project challenge]",
      role: "[TODO: your role and specific contributions]",
      tech: ["Unity", "C#"],
      outcome: "[TODO: verified project outcome]",
      links: [{ label: "itch.io profile", url: "https://wickedsomeone.itch.io/" }],
      image: ""
    },
    {
      title: "Unity 2D Pickup and Drop-Off Assignment",
      type: "Unity coursework",
      featured: false,
      summary: "A Unity 2D assignment named for pickup and drop-off gameplay. [TODO: summarize the implementation.]",
      problem: "[TODO: gameplay challenge]",
      role: "[TODO: confirm your implementation and role]",
      tech: ["Unity", "C#"],
      outcome: "[TODO: verified result]",
      links: [{ label: "GitHub source (private)", url: "https://github.com/WickedSomeone/SchoolAssingment_Unity_2DPickupAndDropOff" }],
      image: ""
    },
    {
      title: "Unity 2D Sight Raycast Assignment",
      type: "Unity coursework",
      featured: false,
      summary: "A Unity 2D assignment named for sight/raycast behavior. [TODO: summarize the implementation.]",
      problem: "[TODO: gameplay challenge]",
      role: "[TODO: confirm your implementation and role]",
      tech: ["Unity", "C#"],
      outcome: "[TODO: verified result]",
      links: [{ label: "GitHub source (private)", url: "https://github.com/WickedSomeone/SchoolAssignment_Unity2DSightRaycast" }],
      image: ""
    },
    {
      title: "Universal Record Backend",
      type: "Software/mobile case study draft",
      featured: false,
      summary: "[TODO: explain the product and current completion status.]",
      problem: "[TODO: user problem]",
      role: "[TODO: exact individual role and contributions]",
      tech: ["[TODO: confirmed technologies]"],
      outcome: "[TODO: verified outcome; do not imply completion]",
      links: [],
      image: ""
    },
    {
      title: "AITC457 Group Project",
      type: "Software/mobile case study draft",
      featured: false,
      summary: "[TODO: explain the project and current completion status.]",
      problem: "[TODO: user problem]",
      role: "[TODO: exact individual role and contributions]",
      tech: ["[TODO: confirmed technologies]"],
      outcome: "[TODO: verified outcome; do not imply completion]",
      links: [],
      image: ""
    }
  ]
};
