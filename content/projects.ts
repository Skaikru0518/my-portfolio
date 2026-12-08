type Link = { label: string; href: string };

const github = (repo: string) => `https://github.com/Skaikru0518/${repo}`;

export const companyWork = [
  {
    name: 'WeChange',
    href: 'https://wechange.com',
    image: '/work/wechange.webp',
    text: 'A crypto exchange that never holds your funds. What you buy goes to your own wallet, what you sell goes to your own bank account.',
  },
  {
    name: 'Eneftro',
    href: 'https://eneftro.com',
    image: '/work/eneftro.webp',
    text: 'A marketplace for tokenised memberships, with smart contracts behind the passes.',
  },
  {
    name: 'Feltámadás',
    href: 'https://feltamadas.hu',
    image: '/work/feltamadas.webp',
    text: 'The website of a Reformed congregation in Budapest, with a custom CMS for its news and events.',
  },
  {
    name: 'Angol Kommunikáció',
    href: 'https://app.angolkommunikacio.hu',
    image: '/work/angolkommunikacio.webp',
    text: 'The learning app of a Hungarian English school. It plans each learner’s week of grammar, vocabulary, pronunciation and listening.',
  },
];

export type ProjectId = 'keywarden' | 'summon' | 'musix' | 'lagoon';

export const projects: {
  id: ProjectId;
  name: string;
  text: string;
  tools?: string;
  links: Link[];
}[] = [
  {
    id: 'summon',
    name: 'Summon.gg',
    text: 'A League of Legends tracker for EUNE and EUW. It keeps a player’s LP history, scores each ranked game from 0 to 100 against others in the same role, and gives streamers a rank widget for OBS.',
    tools: 'Next.js, PostgreSQL, Prisma',
    links: [
      { label: 'Open Summon.gg', href: 'https://summon.vandslab.com' },
    ],
  },
  {
    id: 'keywarden',
    name: 'Keywarden',
    text: 'A password manager for Windows that keeps everything on your own machine. Argon2id turns your master password into a key, and XChaCha20-Poly1305 encrypts every record, down to the name of the service.',
    tools: 'Electron, React, libsodium',
    links: [{ label: 'Download for Windows', href: github('keywarden-releases') }],
  },
  {
    id: 'musix',
    name: 'Musix',
    text: 'A desktop music player built on YouTube. Friends can listen together, and Discord shows what’s playing. Sign-in is limited to testers for now.',
    links: [{ label: 'Releases', href: github('musix-release') }],
  },
  {
    id: 'lagoon',
    name: 'Lagoon',
    text: 'A low-contrast colour theme for VS Code, Visual Studio and JetBrains IDEs. Drag across the code to compare dark and light.',
    links: [
      {
        label: 'VS Code',
        href: 'https://marketplace.visualstudio.com/items?itemName=PeterDobi.lagoon-dive-night',
      },
      {
        label: 'Visual Studio',
        href: 'https://marketplace.visualstudio.com/items?itemName=PeterDobi.lagoon-dive-night-vs',
      },
      { label: 'Code', href: github('lagoon-theme') },
    ],
  },
];

/** How I work, in order. The last step leads back to the first. */
export const approach: {
  id: string;
  label: string;
  title: string;
  text: string;
  tools: string[];
}[] = [
  {
    id: 'understand',
    label: 'Understand',
    title: 'Take it apart first',
    text: 'Before I write code, I want to know who needs it and how they manage without it today.',
    tools: [],
  },
  {
    id: 'data',
    label: 'Data',
    title: 'Get the data right',
    text: 'When the data model makes sense, everything built on it stays simple.',
    tools: ['PostgreSQL', 'Prisma'],
  },
  {
    id: 'api',
    label: 'API',
    title: 'Keep the rules in one place',
    text: 'One API decides who can do what, so no app has to work it out again.',
    tools: ['TypeScript', 'NestJS', 'Express'],
  },
  {
    id: 'apps',
    label: 'Apps',
    title: 'Meet people where they are',
    text: 'In the browser, on the desktop or on a phone. The base is the same, so adding another app is easy.',
    tools: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Electron',
      'React Native',
      'Expo',
      'C#',
      'C++',
      'Turborepo',
    ],
  },
  {
    id: 'ship',
    label: 'Ship',
    title: 'Automate it, then go again',
    text: 'If I’ve set something up twice, a script does it the third time. Then I see what people do with it, and start over.',
    tools: ['Docker', 'k3s', 'Argo', 'TeamCity', 'Semaphore'],
  },
];

/** Newest first, like a git log. A label names the branch at its latest commit. */
export const path = [
  {
    branch: 'hobby',
    label: 'hobby',
    when: 'After hours',
    what: 'Learning C++',
    text: 'For fun, and to see more of the whole picture.',
  },
  {
    branch: 'main',
    label: 'main',
    when: 'Now',
    what: 'Full-stack developer',
    where: 'VandsLAB',
    text: 'I build client products, and the tools that help the team ship them.',
  },
  {
    branch: 'main',
    when: '2024–2026',
    what: 'Software Developer and Tester',
    where: 'Certification',
    text: 'Programming, testing, and everything between the first idea and the release.',
  },
  {
    branch: 'biology',
    label: 'biology',
    when: '2020–2022',
    what: 'MSc in Molecular Biology',
    where: 'University of Debrecen',
    text: 'I specialised in immunology research.',
  },
  {
    branch: 'biology',
    when: '2016–2020',
    what: 'BSc in Pathological Analysis',
    where: 'University of Debrecen',
    text: 'Lab diagnostics and medical science.',
  },
  {
    branch: 'main',
    when: 'Before that',
    what: 'Initial commit',
    text: 'Curious about how everything works.',
  },
];
