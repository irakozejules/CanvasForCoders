/**
 * Experience, from the résumé (11-1-26).
 * `kind` — 'professional' | 'extracurricular' (drives the filter on the timeline).
 * `project` — optional id from projects.js; shows a link to that project.
 */
export const experience = [
  {
    role: 'Clive Davis Gallery Assistant',
    org: 'New York University',
    location: 'New York, NY',
    period: 'August 2026 – Present',
    tag: 'Arts',
    kind: 'professional',
    points: [
      'Supported daily operations of the Clive Davis Gallery, greeting and engaging visitors, coordinating exhibition schedules, maintaining gallery policies and procedures, and assisting with exhibition installations and events.',
      'Developed and organized digital and print promotional content, including graphics, event flyers, website updates, social media posts, and event photography, while providing technical and logistical support for gallery programs.',
    ],
  },
  {
    role: 'Shift Lead & Camp Counselor',
    org: 'New York University',
    location: 'New York, NY',
    period: 'May – July 2026',
    tag: 'Leadership',
    kind: 'professional',
    points: [
      'Led daily operations for NYU’s summer technology program, managing a team of 10 counselors and coordinating staffing, logistics, and execution for 200+ participants in a fast-paced, high-volume environment.',
      'Oversaw 300+ workshops, project sessions, and large-scale events, managing cross-functional teams and operational risks to deliver a successful public showcase attended by 400+ visitors.',
    ],
  },
  {
    role: 'Researcher and Program Assistant',
    org: 'IRIBA Center for Multimedia Heritage',
    location: 'Kigali, Rwanda',
    period: 'January 2022 – August 2025',
    tag: 'Research',
    kind: 'professional',
    project: 'inherited-sorrow',
    points: [
      'Organized 35+ workshops, engaging 500+ participants in FCDO-funded initiatives on freedom of expression, reconciliation, and intergenerational dialogue; supported embassies in connecting with regional researchers and subject-matter experts to inform policy decisions across East Africa; trained 20 facilitators for nationwide programming.',
      'Conducted research on postmemory and intergenerational trauma that informed the creation of my theater production Inherited Sorrow, which examines the collective memories of generations born after the 1994 Genocide Against the Tutsi.',
    ],
  },
  {
    role: 'Mechanical Engineering Intern',
    org: 'FabLab Rwanda',
    location: 'Kigali, Rwanda',
    period: 'June – September 2024',
    tag: 'Engineering',
    kind: 'professional',
    points: [
      'Applied quantitative modeling and engineering analysis to evaluate design alternatives, improving prototyping efficiency by 50% through data-driven decision making.',
      'Assessed cost-performance trade-offs and presented analytical recommendations to cross-functional stakeholders, supporting informed project decisions.',
    ],
  },
  {
    role: 'President',
    org: 'National Society of Black Engineers (NSBE)',
    location: 'University of Rwanda, Kigali',
    period: 'December 2022 – June 2025',
    tag: 'Leadership',
    kind: 'extracurricular',
    points: [
      'Elected to lead a 100+ member organization; developed and executed a strategic growth plan that increased member engagement by 60% through targeted programming and operational improvements.',
      'Negotiated partnerships with corporate and industry leaders to organize 10+ professional development and networking events, strengthening employer engagement and expanding career opportunities for members.',
    ],
  },
  {
    role: 'Assistant Producer',
    org: 'The Gift of Time International Performance',
    location: 'Government of Rwanda, Kigali',
    period: 'January – April 2024',
    tag: 'Production',
    kind: 'extracurricular',
    points: [
      'Managed a $200,000 operational budget, overseeing procurement, vendor payments, and resource allocation for a 140+ member international production, ensuring cost efficiency and on-time execution.',
      'Directed complex operational logistics for a high-profile international summit attended by 10+ Heads of State, coordinating cross-functional stakeholders and delivering successful execution in a fast-paced, high-pressure environment.',
    ],
  },
]
