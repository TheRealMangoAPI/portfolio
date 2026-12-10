import { LINKS } from '@/data/links'

export const PROJECT_ITEMS = [
  {
    title: 'Homelab',
    notice: '[Coming Soon]',
    image: '/projects/homelab.svg',
    description:
      'My self-hosted homelab: a small cluster running my own deployment platform, databases and services, including this website. A full write-up of the hardware and setup is coming soon.',
    projectLink: '/homelab',
  },
  {
    title: 'Mythora.de',
    image: '/projects/mythora.png',
    description:
      'Mythora is a fully self-developed German Minecraft SMP network that welcomes players from all around the world. Built with a focus on community and creativity, Mythora offers a high-quality survival experience featuring custom plugins, optimized performance, and a friendly international player base.',
    projectLink: 'https://mythora.de',
  },
  {
    title: 'Fruity Dev',
    notice: '[Under Development]',
    image: '/projects/fruity-dev.png',
    description:
      'Fruity Dev offers professional web development services, specializing in building high-quality, scalable web applications. We focus on delivering exceptional user experiences and robust solutions tailored to your business needs.',
    projectLink: 'https://fruity.dev',
  },
  {
    title: 'Portfolio Website',
    notice: '[Current]',
    image: '/projects/portfolio.png',
    description:
      'This portfolio website showcases my skills, projects, and experiences. It is built with Next.js and TypeScript, featuring a modern design and responsive layout.',
    projectLink: LINKS.WEBSITE,
    srcLink: LINKS.GITHUB_REPO,
  },
]
