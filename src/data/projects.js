/**
 * Selected projects. Text is taken from the material Jean Jules supplied;
 * nothing has been invented.
 *
 * IMAGES — no code needed: drop photos into
 *   src/assets/projects/<project id>/
 * They appear automatically, sorted by file name. The first one becomes the
 * cover on the Work list; all of them appear in the project's detail view.
 * (Name them 01-cover.jpg, 02-detail.jpg… to control the order.)
 *
 * `imageAlt` — a description of the project's images for screen readers.
 * `details` — extra labelled blocks in the detail view. `body` is a paragraph
 *   (string) or a list (array of strings).
 * `links` — add { label, href } objects when a project has public links.
 * `video` — optional { youtubeId, url, title, poster }: a click-to-play film in
 *   the detail view (poster = image file name; YouTube loads only on play).
 */
export const projects = [
  {
    id: 'harmony-and-disruption',
    index: '01',
    title: 'Harmony and Disruption',
    subtitle: 'The Colonial Echo in Rwanda',
    category: 'Interactive Installation',
    summary:
      "This project explores Rwanda's cultural transformation under colonization, blending traditional heritage with the echoes of colonial influence through interactive digital experiences.",
    description: [
      'This interactive project delves into the profound impact of colonization on Rwandan culture and identity. Through a crafted Unity environment, I invite viewers to explore a symbolic space that intertwines traditional Rwandan artifacts with the imprints of colonial influence.',
      'Within this digital space, traditional objects such as drums (Ingoma), baskets (uduseke), and other cultural symbols come to life, each accompanied by sounds that evoke Rwanda’s rich heritage. As viewers interact, they trigger traditional melodies, fostering a deep connection to Rwanda’s past.',
      'Above this cultural tableau float symbols of colonization: Bibles and guns. The church bells resonate, reflecting the profound religious influence, while the sound of cries highlights the sorrow and turmoil brought by colonial rule.',
      '“Harmony and Disruption: The Colonial Echo in Rwanda” is a poignant exploration of cultural resilience and transformation. It invites viewers to reflect on the complex legacy of colonization and the enduring spirit of Rwandan culture.',
    ],
    details: [
      {
        label: 'What it does',
        body: 'This project uses Unity to create an interactive environment where users can engage with traditional Rwandan artifacts and experience the cultural and colonial impacts through sound and visual interactions.',
      },
      {
        label: 'How people engage',
        body: 'Viewers interact with traditional Rwandan objects within the Unity environment. Each click triggers cultural sounds, immersing the user in Rwanda’s heritage. Over time, the introduction of Bibles and guns symbolizes colonial influence, creating a dynamic narrative of cultural transformation.',
      },
      {
        label: 'The scene',
        body: 'A Cornell box displays traditional Rwandan objects like baskets and a drum. Above it, Bibles and guns float in a row, symbolizing colonial influence. The scene is shown in a simple 3D Unity environment.',
      },
    ],
    technologies: ['Unity', 'C#', 'Interactive Media', 'Sound Design'],
    visual: 'artifacts',
    ratio: 'wide',
    imageAlt:
      'Screenshot of the Unity scene: a box lined with Rwandan geometric patterns in black, white and red ochre, holding a drum at the centre, lidded baskets and gourds on either side.',
    images: [],
    links: [],
  },
  {
    id: 'inherited-sorrow',
    index: '02',
    title: 'Inherited Sorrow',
    subtitle: 'Postmemory and the Post-Genocide Generation',
    category: 'Theater',
    summary:
      'A theater project exploring “postmemory”: how the post-genocide generation in Rwanda inherits memories and traumas they know only through the stories, images, and behaviors they grew up among.',
    description: [
      'Inherited Sorrow explores a concept called “postmemory”. According to Marianne Hirsch, postmemory describes the relationship that the “generation after” bears to the personal, collective, and cultural trauma of those who came before — experiences they “remember” only by means of the stories, images, and behaviors among which they grew up.',
      'The project unravels the human experience of inheriting memories, particularly within the context of the post-genocide generation. It delves into the dimensions of memory, empathy, and identity, illustrating how individuals often vividly recall the stories and traumas of others more than their own. It illuminates the interconnected narratives that mold our existence, highlights the resilience of the human spirit and its ability to collectively heal, and endeavors to foster intergenerational dialogue among Rwanda’s post-genocide generation.',
      'The production intertwines acting performances, live musical interludes, and visual artistry to convey postmemory. It also explores different archives, notably the Arusha Peace Agreement — a pivotal aspect of the events surrounding the 1994 Genocide against the Tutsi, and one often overlooked within the Rwandan education system. Engaging with these archives demanded extensive research, which played an integral role in shaping the creative process.',
    ],
    details: [
      {
        label: 'Research',
        body: 'The production grew out of research on postmemory and intergenerational trauma conducted at the IRIBA Center for Multimedia Heritage in Kigali, examining the collective memories of generations born after the 1994 Genocide Against the Tutsi.',
      },
      {
        label: 'Objectives',
        body: [
          'Provide a platform for expression — a safe and creative outlet for the post-genocide generation to explore their experiences and challenges.',
          'Facilitate healing — acknowledging the painful topic of the 1994 Genocide against the Tutsi, the project can act as a catalyst for healing, enabling participants to share their stories and emotions.',
          'Promote dialogue — cultivate open intergenerational dialogue through performances and discussions, nurturing a deeper understanding of experiences within the post-genocide generation.',
        ],
      },
      {
        label: 'Key themes',
        body: 'Memory, empathy, identity, intergenerational trauma, resilience, and the human capacity for healing.',
      },
      {
        label: 'Artistic medium',
        body: 'Theater: a fusion of scripted narratives and improvised performances, incorporating live painting, musical elements, and visual artistry, and integrating the historical significance of the Arusha Peace Agreement.',
      },
      {
        label: 'Key elements',
        body: [
          'Narrative exploration — storytelling, dialogue, and visual symbolism navigate a web of inherited memories, seen through a central character’s perspective.',
          'Character dynamics — interconnected lives reveal how characters inherit the memories and traumas of others.',
          'Visual and auditory elements — lighting, soundscapes, and multimedia effects immerse the audience in the emotional landscape of the characters.',
          'Interactivity — Q&A sessions and post-performance discussions invite viewers to reflect and share their own experiences.',
        ],
      },
      {
        label: 'Social and cultural relevance',
        body: 'Following the Health and Human Rights Journal’s multisystematic approach to mental health and healing in Rwanda’s post-genocide generation, Inherited Sorrow delves into inherited trauma and nurtures empathy and collective healing, creating room for intergenerational dialogue — an essential part of the healing journey.',
      },
    ],
    technologies: ['Theater', 'Scripted & Improvised Performance', 'Live Painting', 'Music', 'Archival Research'],
    visual: 'stage',
    ratio: 'portrait',
    imageAlts: {
      '01-monologue': 'Black-and-white photo: a performer in a patterned shirt speaks on a misty stage while a violinist plays behind him.',
      '02-ensemble': 'Black-and-white photo: three performers stand hand in hand in front of large paintings.',
      '03-movement': 'Black-and-white photo: a performer moves with arms outstretched in front of a projected image.',
      '04-pages': 'Black-and-white photo: a performer reads from loose pages under stage light and haze.',
      '05-seated': 'Black-and-white photo: a performer sits on a chair, speaking toward the audience.',
      '06-audience': 'Black-and-white photo: the audience, seen from behind, watches a performer on stage between two projection screens.',
      '08-stage-wide': 'Black-and-white photo: a wide view of the stage with performers and a painting, framed by the silhouettes of the audience.',
    },
    // A video summary of the play; it plays in the project view and links out to YouTube.
    video: {
      youtubeId: '2kqVVZYiHB8',
      url: 'https://www.youtube.com/watch?v=2kqVVZYiHB8',
      title: 'Inherited Sorrow — summary of the play',
      poster: '02-ensemble',
    },
    images: [],
    links: [{ label: 'Watch the summary on YouTube', href: 'https://www.youtube.com/watch?v=2kqVVZYiHB8' }],
  },
  {
    id: 'creative-coding',
    index: '03',
    title: 'Creative Coding Experiments',
    subtitle: 'Generative & Computational Studies',
    category: 'Creative Code',
    summary:
      'A collection of creative coding experiments, generative visuals, interactive 3D environments, and computational explorations.',
    description: [
      'A collection of creative coding experiments, generative visuals, interactive 3D environments, and computational explorations.',
      'This site is part of that practice: the hero scene, the Kigali to New York globe in Education, and the data field in Experience are all built with Three.js and React Three Fiber.',
    ],
    technologies: ['JavaScript', 'React', 'Three.js', 'WebGL'],
    visual: 'waves',
    ratio: 'landscape',
    images: [],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/irakozejules' }],
  },
  {
    id: 'software-development',
    index: '04',
    title: 'Software Development',
    subtitle: 'Selected Technical Explorations',
    category: 'Software',
    summary: 'Selected software development projects and technical explorations.',
    description: ['Selected software development projects and technical explorations.'],
    technologies: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
    visual: 'network',
    ratio: 'square',
    images: [],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/irakozejules' }],
  },
  {
    id: 'data-financial-analysis',
    index: '05',
    title: 'Data and Financial Analysis',
    subtitle: 'Research, Modeling & Visualization',
    category: 'Research',
    summary:
      'Selected research and analytical work involving data, financial modeling, investment analysis, and visualization.',
    description: [
      'Selected research and analytical work involving data, financial modeling, investment analysis, and visualization.',
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Excel', 'Power BI'],
    visual: 'surface',
    ratio: 'wide',
    images: [],
    links: [],
  },
]
