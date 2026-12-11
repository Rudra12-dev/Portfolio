import certGoogleCloudGenaiImg from '../assets/images/cert_google_cloud_genai.jpg';
import certHackfest2026Img from '../assets/images/cert_hackfest_2026.jpg';
import certSih2026Img from '../assets/images/cert_sih_2026.jpg';
import editorialWorkspaceImg from '../assets/images/editorial_workspace_1796999109204.jpg';
import projectKisanMandiImg from '../assets/images/project_kisan_mandi_1796999107068.jpg';
import projectKisanSmartArrivalImg from '../assets/images/project_kisan_smart_arrival_1796999107558.jpg';
import projectLandscapeImg from '../assets/images/project_landscape_1796999107182.jpg';

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend' | 'Databases' | 'Tools' | 'Interests';
  scope: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  context: string;
  shortDescription: string;
  problemSolved: string;
  contribution: string;
  technologies: string[];
  keyFeatures: string[];
  liveUrl: string;
  githubUrl?: string;
  image: string;
  imageAlt: string;
  deploymentHost: string;
}

export interface JourneyMilestone {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  category: string;
  title: string;
  organization: string;
  date: string;
  credentialId?: string;
  summary: string;
  details: string;
  certificateImage: string;
  certificateAlt: string;
  referenceUrl?: string;
  referenceLabel?: string;
}

export const PROFILE = {
  name: 'Rudra Pratap',
  role: 'Software Engineer / Full-Stack Developer',
  location: 'Lucknow, India',
  institution: 'AKTU University, Lucknow',
  institutionFull: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow',
  degree: 'B.Tech in Computer Science and Engineering',
  academicLevel: 'First-Year Undergraduate',
  expectedGraduation: '2030',
  email: 'rudrayadav121315@gmail.com',
  githubUrl: 'https://github.com/rudr007a',
  githubHandle: '@rudr007a',
  linkedinUrl: 'https://www.linkedin.com/in/rudra-pratap-43ba67438',
  linkedinHandle: 'in/rudra-pratap-43ba67438',
  heroStatement:
    'Building dependable, real-world web products—from farmer procurement platforms to clean React interfaces—grounded in computer science fundamentals.',
  aboutLead:
    'I am a Computer Science and Engineering undergraduate focused on turning structured problem-solving into practical software that people can use reliably.',
  aboutParagraphs: [
    'Currently pursuing a B.Tech in Computer Science and Engineering at Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow (Class of 2030), I divide my time between strengthening core fundamentals in C and SQL and building full-stack web applications with React and JavaScript that address tangible everyday workflows.',
    'Through hands-on projects such as Kisan Mandi for the Smart India Hackathon and live web deployments across Vercel and GitHub Pages, I approach engineering with clarity: understand the underlying domain problem first, structure clean data and component interfaces, and ship working software rather than abstract concepts.',
    'As I progress through my engineering degree, my focus is expanding deeper into scalable software architecture, full-stack web engineering, and applied Artificial Intelligence—always guided by craftsmanship and real-world impact.',
  ],
  workspaceImage: editorialWorkspaceImg,
  workspaceImageAlt:
    'Minimalist dark architectural engineering workspace with matte black laptop and hardcover notebook under natural angled window shadows',
  profileMetrics: [
    { label: 'Program', value: 'B.Tech CSE' },
    { label: 'University', value: 'AKTU University' },
    { label: 'Expected Graduation', value: '2030' },
    { label: 'Core Focus', value: 'Full-Stack & AI' },
  ],
} as const;

export const SKILLS: SkillItem[] = [
  {
    name: 'C',
    category: 'Languages',
    scope: 'Systems & Fundamentals',
    detail: 'Procedural programming, algorithmic thinking, memory-aware problem solving, and core computer science foundations.',
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    scope: 'Web Application Logic',
    detail: 'Interactive client-side behavior, modular application logic, state handling, and dynamic user workflows.',
  },
  {
    name: 'React',
    category: 'Frontend',
    scope: 'Component UI Architecture',
    detail: 'Building modular, reusable component trees, responsive interfaces, and stateful interactive web applications.',
  },
  {
    name: 'HTML',
    category: 'Frontend',
    scope: 'Semantic Document Structure',
    detail: 'Accessible, semantic page architecture built for clarity, searchability, and reliable cross-browser rendering.',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    scope: 'Layout & Visual Craft',
    detail: 'Responsive multi-device layouts, typographic precision, clean visual spacing, and cohesive interface styling.',
  },
  {
    name: 'Frontend Development',
    category: 'Frontend',
    scope: 'Interactive Web Interfaces',
    detail: 'Translating domain workflows into intuitive, responsive web experiences built for desktop and mobile users.',
  },
  {
    name: 'Backend Development',
    category: 'Backend',
    scope: 'Application & Data Workflows',
    detail: 'Structuring server-side logic, data processing flows, and end-to-end integration supporting real-world applications.',
  },
  {
    name: 'SQL',
    category: 'Databases',
    scope: 'Relational Data & Queries',
    detail: 'Relational table modeling, structured querying, and maintaining clean, consistent application records.',
  },
  {
    name: 'GitHub & GitHub Pages',
    category: 'Tools',
    scope: 'Source Hosting & Publishing',
    detail: 'Managing project repositories and publishing static frontend builds directly for public web access.',
  },
  {
    name: 'Vercel',
    category: 'Tools',
    scope: 'Web Deployment Platform',
    detail: 'Deploying and hosting production web applications such as Kisan Mandi and Kisan Smart Arrival.',
  },
  {
    name: 'Software Engineering',
    category: 'Interests',
    scope: 'Discipline & Craft',
    detail: 'Writing maintainable code, decomposing complex real-world problems cleanly, and shipping dependable digital tools.',
  },
  {
    name: 'Artificial Intelligence',
    category: 'Interests',
    scope: 'Emerging Focus Area',
    detail: 'Exploring how intelligent software systems can elevate real-world decision making and product usability.',
  },
  {
    name: 'Real-World Product Building',
    category: 'Interests',
    scope: 'Applied Web Development',
    detail: 'Taking ideas from problem statement to live deployment with a strong bias toward practical user utility.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kisan-mandi',
    index: '01',
    title: 'Kisan Mandi',
    subtitle: 'Farmer Procurement Platform',
    category: 'Smart India Hackathon · Full-Stack Web',
    context: 'Smart India Hackathon Project',
    shortDescription:
      'A web platform built around agricultural market procurement, designed to make farmer-to-mandi workflows more transparent, structured, and accessible.',
    problemSolved:
      'Agricultural procurement often suffers from fragmented communication, manual record-keeping, and limited visibility for farmers navigating local mandi operations.',
    contribution:
      'Contributed to designing and implementing the web platform experience, structuring frontend workflows and full-stack procurement concepts for live web deployment.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Frontend Development', 'Backend Development'],
    keyFeatures: [
      'Structured procurement interface tailored for farmer and mandi interactions',
      'Clean, straightforward navigation designed for practical real-world usability',
      'Live web deployment accessible across desktop and mobile browsers',
    ],
    liveUrl: 'https://kisan-mandi-tau.vercel.app/',
    githubUrl: 'https://github.com/rudr007a',
    image: projectKisanMandiImg,
    imageAlt:
      'Editorial still-life of harvested wheat stalks alongside a brushed brass balance weight on dark honed basalt stone representing Kisan Mandi',
    deploymentHost: 'Vercel',
  },
  {
    id: 'kisan-smart-arrival',
    index: '02',
    title: 'Kisan Smart Arrival',
    subtitle: 'Agricultural Mandi Arrival System',
    category: 'AgriTech Workflow · Web Application',
    context: 'Real-World Agricultural Workflow',
    shortDescription:
      'A focused web application exploring organized arrival management for agricultural produce at mandi collection points.',
    problemSolved:
      'Uncoordinated crop arrivals create congestion, delays, and manual bottlenecks at agricultural markets during peak harvest periods.',
    contribution:
      'Developed and deployed the live web interface enabling structured arrival tracking and clear operational flow for agricultural market participants.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
    keyFeatures: [
      'Streamlined arrival-focused workflow built for clarity under real-world constraints',
      'Responsive web layout suitable for on-the-go access',
      'Publicly hosted live deployment for direct hands-on evaluation',
    ],
    liveUrl: 'https://kisan-smart-arrival.vercel.app/',
    githubUrl: 'https://github.com/rudr007a',
    image: projectKisanSmartArrivalImg,
    imageAlt:
      'Architectural twilight view of a minimalist agricultural logistics pavilion and structured concrete lanes in soft golden mist',
    deploymentHost: 'Vercel',
  },
  {
    id: 'landscape',
    index: '03',
    title: 'Landscape',
    subtitle: 'Visual Web Design & Frontend Showcase',
    category: 'Frontend Craft · Static Web',
    context: 'Frontend Interface Exploration',
    shortDescription:
      'A clean frontend web showcase centered on visual composition, responsive layout control, and foundational HTML/CSS craftsmanship.',
    problemSolved:
      'Demonstrates how restrained layout hierarchy, imagery, and responsive styling combine to produce a calm, cohesive web presentation.',
    contribution:
      'Independently designed, coded, and published the complete frontend site directly via GitHub Pages.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    keyFeatures: [
      'Clean visual presentation emphasizing layout balance and readability',
      'Lightweight implementation built on core web standards',
      'Hosted live on GitHub Pages with fast load performance',
    ],
    liveUrl: 'https://rudr007a.github.io/landscape1/',
    githubUrl: 'https://github.com/rudr007a',
    image: projectLandscapeImg,
    imageAlt:
      'Fine-art twilight alpine landscape reflected across dark mirror-calm water representing the Landscape frontend showcase',
    deploymentHost: 'GitHub Pages',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: '2026 — 2030',
    role: 'B.Tech in Computer Science & Engineering',
    organization: 'AKTU University, Lucknow',
    location: 'Lucknow, India',
    summary:
      'First-year engineering undergraduate at Dr. A.P.J. Abdul Kalam Technical University (AKTU) building strong foundations in computer science, C programming, relational databases with SQL, React, and modern web development.',
    highlights: [
      'Developing disciplined problem-solving habits through structured programming in C and SQL',
      'Bridging classroom theory with independently shipped full-stack web applications',
    ],
  },
  {
    period: 'October 2026',
    role: 'Hackfest 2026 Participant',
    organization: 'OSEN, Craftora & Google Developer Group',
    location: 'India',
    summary:
      'Participated in Hackfest 2026 collaborating on problem-solving, rapid prototyping, and modern developer tooling alongside community builders.',
    highlights: [
      'Recognized with Certificate of Participation (ID: VAS5-KPNH-WAC2-NZ7Z)',
      'Engaged with developer communities supported by OSEN, Craftora, Google Developer Group, Render, and ElevenLabs',
    ],
  },
  {
    period: 'October 2026',
    role: 'Shortlisted Participant — Team FIELDNERVE_S9N6',
    organization: 'Smart India Internal Hackathon 2026',
    location: 'India',
    summary:
      'Recognized among shortlisted participants in the Smart India Internal Hackathon 2026 while building the Kisan Mandi farmer procurement platform.',
    highlights: [
      'Translated real agricultural procurement pain points into working web interfaces',
      'Shipped live web prototypes (Kisan Mandi and Kisan Smart Arrival) deployed on Vercel',
    ],
  },
  {
    period: 'September 2026',
    role: 'Generative AI Studio Coursework',
    organization: 'Google Cloud · Simplilearn SkillUp',
    location: 'Online',
    summary:
      'Completed the Introduction to Generative AI Studio program powered by Google Cloud to deepen practical foundations in Artificial Intelligence and cloud workflows.',
    highlights: [
      'Earned Declaration of Completion (Certificate Code: 10725552)',
      'Applying AI concepts alongside full-stack web development to build useful products',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sih-2026-shortlisted',
    index: '01',
    category: 'Hackathon Recognition',
    title: 'Smart India Internal Hackathon 2026 — Shortlisted',
    organization: 'MoE Innovation Cell & AICTE · Team FIELDNERVE_S9N6',
    date: '06 Oct 2026',
    credentialId: 'Team FIELDNERVE_S9N6',
    summary:
      'Recognized among the shortlisted participants of Smart India Internal Hackathon 2026 for innovative problem-solving on farmer procurement workflows.',
    details:
      'Awarded Certificate of Recognition as a member of Team FIELDNERVE_S9N6 for innovative approach, collaborative spirit, and dedication to solving real-world agricultural procurement challenges through Kisan Mandi.',
    certificateImage: certSih2026Img,
    certificateAlt:
      'Certificate of Recognition awarded to Rudra Pratap as a shortlisted participant of Smart India Internal Hackathon 2026 with Team FIELDNERVE_S9N6',
    referenceUrl: 'https://lnkd.in/p/gJA-UEDs',
    referenceLabel: 'View LinkedIn Post',
  },
  {
    id: 'google-cloud-genai-studio',
    index: '02',
    category: 'Certification',
    title: 'Introduction to Generative AI Studio',
    organization: 'Google Cloud · Simplilearn SkillUp',
    date: '12 Sep 2026',
    credentialId: 'Code: 10725552',
    summary:
      'Completed online certification powered by Google Cloud covering Generative AI Studio fundamentals and applied AI workflows.',
    details:
      'Successfully completed the Introduction to Generative AI Studio course powered by Google Cloud on Simplilearn SkillUp, strengthening practical understanding of Generative AI and cloud-backed application development.',
    certificateImage: certGoogleCloudGenaiImg,
    certificateAlt:
      'Declaration of Completion awarded to Rudra Pratap for Introduction to Generative AI Studio powered by Google Cloud on Simplilearn SkillUp',
    referenceUrl: 'https://lnkd.in/p/gXuZ3nWN',
    referenceLabel: 'View LinkedIn Post',
  },
  {
    id: 'hackfest-2026',
    index: '03',
    category: 'Hackathon',
    title: 'Hackfest 2026 — Certificate of Participation',
    organization: 'OSEN, Craftora & Google Developer Group',
    date: '28 Oct 2026',
    credentialId: 'ID: VAS5-KPNH-WAC2-NZ7Z',
    summary:
      'Participated in Hackfest 2026, collaborating on rapid software engineering and product innovation with developer communities.',
    details:
      'Awarded Certificate of Participation for dedication, creativity, collaboration, and technical contribution during Hackfest 2026, organized by OSEN, Craftora, and Google Developer Group with support from Render and ElevenLabs.',
    certificateImage: certHackfest2026Img,
    certificateAlt:
      'Certificate of Participation awarded to Rudra Pratap for Hackfest 2026 organized by OSEN, Craftora, and Google Developer Group',
    referenceUrl: 'https://lnkd.in/p/gETd9ZRA',
    referenceLabel: 'View LinkedIn Post',
  },
];
