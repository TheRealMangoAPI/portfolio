import { LINKS } from '@/data/links'

export const PROJECT_ITEMS = [
  {
    title: 'Homelab',
    notice: '[Coming Soon]',
    image: '/projects/homelab.svg',
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      'My self-hosted homelab: a small cluster running my own deployment platform, databases and services, including this website. A full write-up of the hardware and setup is coming soon.',
    projectLink: '/homelab',
  },
  {
    title: 'Mythora.de',
    image: '/projects/mythora.png',
    imageWidth: 1024,
    imageHeight: 945,
    description:
      'Mythora is a fully self-developed German Minecraft SMP network that welcomes players from all around the world. Built with a focus on community and creativity, Mythora offers a high-quality survival experience featuring custom plugins, optimized performance, and a friendly international player base.',
    projectLink: 'https://mythora.de',
  },
  {
    title: 'Fruity Bio',
    image: '/projects/fruity-bio.png',
    imageWidth: 1680,
    imageHeight: 945,
    description:
      'Fruity Bio lets anyone create a free bio page with their links, music, Discord presence and widgets. Every customization feature is included, no paywalls, no premium tier.',
    projectLink: 'https://fruity.bio',
  },
  {
    title: 'Portfolio Website',
    notice: '[Current]',
    image: '/projects/portfolio.png',
    imageWidth: 1640,
    imageHeight: 950,
    description:
      'This portfolio website showcases my skills, projects, and experiences. It is built with Next.js and TypeScript, featuring a modern design and responsive layout.',
    projectLink: LINKS.WEBSITE,
    srcLink: LINKS.GITHUB_REPO,
  },
]
