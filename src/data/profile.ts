import type { Profile } from './types'

export const profile: Profile = {
  name: 'Fitra Pradipta',
  greeting: 'Hi, I’m Fitra Pradipta',
  roleLead: "I'm",
  roles: ['Software Developer', 'Full-Stack Developer'],
  location: 'Indonesia',
  startYear: 2025,
  introduction: [
    { text: 'I build ' },
    { text: 'fast, responsive websites and web apps', emphasis: true },
    {
      text: ' for small businesses and personal brands, from landing pages to custom tools, using Next.js, React, and TypeScript.',
    },
  ],
  biography: [
    [
      { text: 'I am a PPLG student at ' },
      { text: 'SMK Wikrama Bogor', emphasis: true },
      { text: ' who focuses on software and web development. I learn by building complete projects, starting from interface design and implementation through to testing and deployment.' },
    ],
  ],
  actions: { about: 'About Me' },
  repository: {
    name: 'feylxs',
    href: 'https://github.com/feylxs',
  },
  headings: {
    about: 'More About Me',
    experience: 'My Experience',
    skills: 'Tech Stack That I Use',
    education: 'My Education',
    projects: 'Selected Projects',
    contact: 'Let’s Work Together',
  },
}
