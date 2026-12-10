export const education = [
  {
    id: 'nyu',
    school: 'New York University',
    degree: 'Master of Professional Studies',
    program: 'Interactive Telecommunications Program',
    schools: 'Leonard N. Stern School of Business / Tisch School of the Arts',
    location: 'New York, NY',
    date: 'Anticipated May 2027',
    coursework: [
      {
        group: 'ITP',
        items: ['Programming with Data', 'Machine Learning for the Web', 'Introduction to Computational Media'],
      },
      {
        group: 'Stern',
        items: ['Foundations of Finance', 'Business Law', 'The Global Economy', 'Corporate Finance'],
      },
    ],
    honors: ['Asher C. Freeman Foundation Grant Recipient', 'Tisch School of the Arts Graduate Scholarship'],
  },
  {
    id: 'university-of-rwanda',
    school: 'University of Rwanda',
    degree: 'Bachelor of Science, Honors',
    program: 'Mechanical Engineering',
    schools: null,
    location: 'Kigali, Rwanda',
    date: 'July 2025',
    coursework: [],
    honors: [],
  },
]

/** The two places on the Education globe, in the order of the journey. */
export const journey = [
  { id: 'kigali', name: 'Kigali', short: 'University of Rwanda', timeZone: 'Africa/Kigali', lat: -1.9441, lon: 30.0619 },
  { id: 'new-york', name: 'New York', short: 'NYU · ITP & Stern', timeZone: 'America/New_York', lat: 40.7128, lon: -74.006 },
]

/** Great-circle distance between the two cities (haversine, mean Earth radius). */
export const JOURNEY_KM = 11331

/**
 * The scroll story beside the globe. `at` says where the camera is:
 * 'kigali', 'transit' or 'new-york'. Facts only from the résumé.
 */
export const journeyChapters = [
  {
    at: 'kigali',
    label: 'Kigali',
    title: 'An engineering foundation',
    text: 'BSc (Hons) in Mechanical Engineering at the University of Rwanda, completed July 2025. Alongside it, I was elected President of NSBE, leading a 100+ member organization, and interned in mechanical engineering at FabLab Rwanda.',
  },
  {
    at: 'kigali',
    label: 'Kigali',
    title: 'Research, stories and production',
    text: 'At the IRIBA Center for Multimedia Heritage (2022–2025), research on postmemory became my play Inherited Sorrow. As Assistant Producer of The Gift of Time, I managed a $200,000 operational budget for a 140+ member international production.',
  },
  {
    at: 'transit',
    label: 'In transit',
    title: 'East Africa to the East Coast',
    text: 'About 11,331 km along the great circle, and six to seven hours apart, depending on daylight saving time in New York.',
  },
  {
    at: 'new-york',
    label: 'New York',
    title: 'Technology, business, strategy',
    text: 'Master’s in Interactive Telecommunications at NYU Tisch, with business and finance courses at Stern (anticipated May 2027). Next: consulting and strategy, bringing engineering, art, technology, and business together to solve problems.',
  },
]
