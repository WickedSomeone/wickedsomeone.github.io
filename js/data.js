/*
  PORTFOLIO CONTENT — edit this file only.
  Text containing "[TODO" is a placeholder and is shown with a visible marker.
  Set a link to "" (empty) to hide it. Replace "#TODO" links with real URLs.
*/
window.PORTFOLIO = {
  site: { url: "https://wickedsomeone.github.io/" },

  profile: {
    name: "Lance William Harrington",
    role: "Gameplay Programmer",
    headline: "Unity 6 / C# | Gameplay systems, AI, and player interactions.",
    tagline:
      "B.S. in Simulation and Game Design from the University of Baltimore. Unity Certified Associate: Programmer. Seeking an entry-level gameplay or gameplay-systems role.",
    location: "Essex, Maryland",
    availability: "Seeking entry-level gameplay and gameplay-systems roles",
    about: [
      "I'm an early-career gameplay programmer with a B.S. in Simulation and Game Design from the University of Baltimore, where I specialized in programming and development and minored in mobile app development.",
      "My path started with experimenting with basic HTML and coursework in Simulation and Digital Entertainment at the Community College of Baltimore County. After returning to school in 2022, I refreshed C# and focused on Unity game development, completing my B.S. in 2025.",
      "My Unity/C# projects include state-machine enemy behaviors, A* navigation, quest and dialogue systems, player controllers, and combat interactions. I also studied Java application development for Android and am focused on bringing my gameplay-systems experience to an entry-level game development team."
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
        items: ["Unity 6", "C#", "Gameplay programming", "State machines", "Enemy AI", "A* pathfinding", "Field-of-view sensing", "ScriptableObjects"] },
      { name: "Programming Languages", icon: "💻",
        items: ["C#", "Java"] },
      { name: "Mobile", icon: "📱",
        items: ["Android Studio", "Android (Java)"] },
      { name: "Tools & Workflow", icon: "🛠️",
        items: ["Git", "GitHub", "Universal Render Pipeline", "Input System", "Cinemachine", "Shader Graph", "VFX Graph", "Blender"] }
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
      date: "June 11, 2025",
      linkLabel: "Unity credential verification portal",
      link: "https://cp.certmetrics.com/Unity/en/public/verify/credential"
    }
  ],

  /*
    Project template — copy a block and fill it in.
    Fields: title, type, summary, problem, role, team, contributions[], tech[], outcome,
    links[{label,url}], image (optional path), gallery (optional image array), featured
  */
  projects: [
    {
      title: "Modular Boss Fight System",
      type: "Unity 6 gameplay systems",
      featured: false,
      summary: "An early-stage Unity 6 project exploring reusable character architecture for action combat.",
      problem: "How can character behavior be composed from small, swappable systems rather than one monolithic controller?",
      role: "Gameplay systems developer · individual project",
      team: "",
      contributions: [
        "Organized character behavior around a CharacterRig and interface-based operators for movement, animation, camera, input, weapon, and state.",
        "Built a state factory and player states for free-look, strafe, jumping, falling, and attacks."
      ],
      tech: ["Unity 6", "C#", "URP", "Input System", "Cinemachine"],
      outcome: "README documents a playable character and BossFight test scene. Player rig/operator architecture and player states are implemented; boss AI and enemy states are explicitly not implemented.",
      links: [{ label: "GitHub source (private)", url: "https://github.com/WickedSomeone/Modular_Boss_Fight_System" }],
      image: ""
    },
    {
      title: "Echoes of Chaos",
      type: "First-person stealth horror · released",
      featured: true,
      summary: "A short first-person stealth dungeon-crawler horror game set in an abandoned castle, with three environments, environmental storytelling, and monsters that hunt the player.",
      problem: "Create tension through stealth, enemy pursuit, and distinct ways to navigate or confront threats, including banishing ghosts with light.",
      role: "Programmer",
      team: "2 developers",
      contributions: [
        "Programmed zombie enemy behavior with state machines and field-of-view sensing to hunt the player.",
        "Implemented A* pathfinding for a tank enemy to navigate and pursue the player in the third environment.",
        "Built a configurable player controller with Inspector-exposed parameters for iteration.",
        "Implemented key pickups, bomb throwing, and light-based combat interactions."
      ],
      tech: ["Unity", "C#", "A* pathfinding", "State machines", "Field of View"],
      outcome: "Released for Windows, macOS, and Linux.",
      links: [
        { label: "Play on itch.io", url: "https://strayife.itch.io/echos-of-chaos" },
        { label: "GitHub source (private)", url: "https://github.com/WickedSomeone/SchoolProjectWorkspace_Game445_EchosOfChaos" }
      ],
      image: ""
    },
    {
      title: "Ethereal Armageddon",
      type: "RPG / action-adventure vertical slice · Game 370",
      featured: true,
      summary: "An early RPG vertical slice about completing quests and exploring the wilderness, built to demonstrate foundational combat, quest, and dialogue systems.",
      problem: "Bring core RPG interactions together in a short quest-and-exploration experience.",
      role: "Lead Programmer",
      team: "2 developers",
      contributions: [
        "Developed a modular quest and dialogue system using ScriptableObjects to support content expansion.",
        "Built a third-person controller with Cinemachine camera tracking and state-based movement.",
        "Implemented target lock-on and enemy AI using state machines.",
        "Developed terrain, water systems, and mountain geometry."
      ],
      tech: ["Unity", "C#", "Cinemachine", "ScriptableObjects"],
      outcome: "The itch.io page describes an early-stage project with simple mechanics, quests, and exploration; currently in development.",
      links: [
        { label: "itch.io project page", url: "https://wickedsomeone.itch.io/etherial-armageddon" },
        { label: "GitHub source (private)", url: "https://github.com/WickedSomeone/SchoolProject_Game370_EtherialArmageddon" }
      ],
      image: ""
    },
    {
      title: "Iron Echoes: Zenith's Uprising",
      type: "Post-apocalyptic action RPG · team capstone prototype",
      featured: true,
      summary: "An unfinished action RPG about Zenith, a robotic wanderer who awakens after a devastating war and sets out to piece together a lost past.",
      problem: "Develop a quest-based story, combat, and character progression for an action-RPG prototype.",
      role: "Programmer & 3D Character Artist",
      team: "5 developers",
      contributions: [
        "Created a modular quest and dialogue system designed to let designers add narrative content without code changes.",
        "Implemented enemy AI and audio systems; designed and developed final-boss mechanics, AI behavior, and combat flow.",
        "Modeled character assets in Blender and created a Shader Graph outline effect for selected characters.",
        "Project documentation also describes a JSON save system for quests, player stats and level, sound settings, environmental state, and inventory, plus scene transitions and player interactions."
      ],
      tech: ["Unity", "C#", "Blender", "Shader Graph", "Git"],
      outcome: "Reached a playable prototype; the capstone remains unfinished.",
      gallery: [
        { src: "assets/iron-echoes-character-sample-1.png", alt: "3D character model sample 1" },
        { src: "assets/iron-echoes-character-sample-2.png", alt: "3D character model sample 2" }
      ],
      galleryNote: "Character model samples created in Blender for Iron Echoes.",
      links: [
        { label: "itch.io project page", url: "https://strayife.itch.io/iron-echos" },
        { label: "GitHub source (private)", url: "https://github.com/WickedSomeone/Iron-Echoes-Capstone" },
        { label: "Project overview video", url: "https://youtu.be/hOvUJcbdLDA" },
        { label: "Animation test video", url: "https://youtu.be/3NLYj2RbAJ4" },
        { label: "Private-scene gameplay test", url: "https://youtu.be/ZBH18KIC5IM" },
        { label: "Quest-system test", url: "https://youtu.be/0AzWA-kEvyI" },
        { label: "Boss battle test", url: "https://youtu.be/u0To27jlDU0" },
        { label: "Incomplete intro cinematic", url: "https://youtu.be/2KNUMmTJu3Y" }
      ],
      image: ""
    },
    {
      title: "The Last Bastion",
      type: "Tower defense · GameDev.tv Game Jam 2024",
      featured: false,
      summary: "A tower-defense game created by a three-person team during a 10-day game jam.",
      problem: "Rapidly prototype a playable tower-defense experience, including a readable map and visual feedback for combat.",
      role: "3D Artist, Level Designer & VFX",
      team: "3 developers",
      contributions: [
        "Created all 3D art assets used in the game during the jam.",
        "Designed the map layout to balance difficulty and tower placement.",
        "Built custom particle effects and shaders to communicate attacks and destruction."
      ],
      tech: ["Unity", "Blender / Maya", "VFX Graph", "Shader Graph"],
      outcome: "Completed for GameDev.tv Game Jam 2024; the itch.io page identifies it as the team's first game jam.",
      links: [{ label: "Play on itch.io", url: "https://strayife.itch.io/thelastbaston" }],
      image: ""
    },
    {
      title: "Blender Rig Control Demo",
      type: "Animation / technical demo",
      featured: false,
      summary: "A video demonstration of using one rig in Blender to control another rig.",
      problem: "Explore a rig-to-rig control workflow in Blender.",
      role: "Technical animation test",
      team: "",
      contributions: [],
      tech: ["Blender", "Rigging"],
      outcome: "Video demonstration.",
      links: [{ label: "Watch rig-control demo", url: "https://youtu.be/SG3LWgd1pFU" }],
      image: ""
    },
    {
      title: "Photogrammetry Game",
      type: "Interactive technical showcase",
      featured: false,
      summary: "A short interactive experience by two University of Baltimore students, built around cellphone-scanned real-world assets.",
      problem: "Turn a photogrammetry-scanned hallway into an explorable environment with interactive challenges.",
      role: "Lead Programmer",
      team: "2 developers",
      contributions: [
        "Captured and implemented the main hallway environment using cellphone photogrammetry.",
        "Scripted jumping puzzles, particle-avoidance challenges, and item-placement logic.",
        "Developed the primary movement and interaction scripts."
      ],
      tech: ["Unity", "Photogrammetry", "C#"],
      outcome: "Released for Windows, macOS, and Linux.",
      links: [{ label: "Play on itch.io", url: "https://wickedsomeone.itch.io/photogrammetry-game" }],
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
