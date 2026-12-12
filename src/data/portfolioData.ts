export type ProjectCategory = 'Hardware & IoT' | 'AI & AR' | 'Full-Stack Web';

export interface SubProject {
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  badge?: string;
  date: string;
  description: string;
  tags: string[];
  githubUrl: string;
  subProjects?: SubProject[];
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'cpu' | 'globe' | 'terminal';
  accent: 'cyan' | 'indigo';
  span?: 'wide' | 'normal';
  skills: {
    name: string;
    note?: string;
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  link?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  countBadge?: string;
  isTodo?: boolean;
}

export const portfolioData = {
  profile: {
    name: 'Abhishek Reddy',
    initials: 'AR',
    headline: 'B.Tech AIML Student | Full-Stack Web & IoT Developer',
    bio: 'Computer Science & Engineering (Artificial Intelligence & Machine Learning) undergraduate at REVA University, Bengaluru, focused on building end-to-end web applications, Augmented Reality (AR) interfaces, and embedded IoT hardware prototypes.',
    location: 'Bengaluru, Karnataka',
    githubHandle: 'abhishekreddy777b-cmd',
    githubUrl: 'https://github.com/abhishekreddy777b-cmd',
    // TODO: Replace with your LinkedIn profile URL (e.g., https://linkedin.com/in/abhishek-reddy)
    linkedinUrl: 'https://linkedin.com/in/your-profile',
    linkedinDisplay: '[linkedin.com/in/your-profile]',
    // TODO: Replace with your real email address (e.g., abhishek.reddy@example.com)
    email: '[Email Address]',
    // TODO: Replace with your real phone number (e.g., +91 98765 43210)
    phone: '[Phone Number]',
    resumePdfPath: '/Abhishek_Reddy_Resume.pdf',
    statusText: 'Open to Internships & Collaborative Builds',
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ],

  heroMetrics: [
    { label: 'IoT Expo Award', value: '2nd Place', detail: 'CanSat Hardware' },
    { label: 'Certifications', value: '6+', detail: 'IBM · Udemy · Hackathons' },
    { label: 'Core Focus', value: 'Web + AR + IoT', detail: 'End-to-End Builds' },
  ],

  education: {
    degree: 'B.Tech in Artificial Intelligence & Machine Learning (AIML)',
    department: 'Computer Science & Engineering (AIML)',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    // TODO: Replace with your expected graduation year (e.g., 2027 or 2024 – 2028)
    expectedGraduation: '[Expected Graduation Year]',
    // TODO: Replace with your current CGPA (e.g., 8.75 / 10.0)
    cgpa: '[CGPA]',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Machine Learning Foundations',
      'Embedded Systems & IoT Prototyping',
      'Web Application Engineering',
    ],
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      subtitle: 'Core languages for algorithmic problem-solving & systems',
      iconName: 'code',
      accent: 'cyan',
      span: 'wide',
      skills: [
        { name: 'Python' },
        { name: 'Java' },
        { name: 'C Programming', note: 'Foundational / Learning' },
      ],
    },
    {
      id: 'core-cs',
      title: 'Core CS Concepts',
      subtitle: 'Software architecture, efficiency & structured data',
      iconName: 'cpu',
      accent: 'indigo',
      span: 'normal',
      skills: [
        { name: 'Object-Oriented Programming (OOPs)' },
        { name: 'Data Structures & Algorithms (DSA)' },
        { name: 'Database Management Systems (DBMS)' },
      ],
    },
    {
      id: 'web-hardware',
      title: 'Web & Hardware Tech',
      subtitle: 'Bridging browser experiences with real-world sensors',
      iconName: 'globe',
      accent: 'cyan',
      span: 'normal',
      skills: [
        { name: 'Web Application Development' },
        { name: 'Augmented Reality (AR) Web Integration' },
        { name: 'CanSat / IoT Prototyping' },
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      subtitle: 'Version control & collaborative shipping workflow',
      iconName: 'terminal',
      accent: 'indigo',
      span: 'wide',
      skills: [
        { name: 'Git' },
        { name: 'GitHub', note: 'abhishekreddy777b-cmd' },
      ],
    },
  ] as SkillCategory[],

  projectCategories: [
    'All',
    'Hardware & IoT',
    'AI & AR',
    'Full-Stack Web',
  ] as const,

  projects: [
    {
      id: 'campus-guide',
      title: 'CampusGuide — Multilingual Campus Information Web App',
      category: 'Full-Stack Web',
      date: 'Dec 2026',
      description:
        'Multilingual (English, Kannada, Hindi, Tamil, Telugu), offline-capable PWA campus information platform for students, parents, and visitors. Built with React, TypeScript, Firebase Auth & Firestore with a three-tier offline resilience chain, Fuse.js situation-first & voice search, an offline emergency panel, and a role-scoped Admin Portal with printable QR sheets.',
      tags: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'PWA', 'i18next', 'Fuse.js'],
      githubUrl: 'https://github.com/abhishekreddy777b-cmd/CampusGUIDE',
      featured: true,
    },
    {
      id: 'cansat-satellite-prototype',
      title: 'CanSat Satellite Prototype (IoT Hardware Project)',
      category: 'Hardware & IoT',
      badge: '2nd Place — IoT Expo',
      // TODO: Update with exact completion month and year
      date: '[Month, Year]',
      description:
        'Designed and built a functional CanSat miniature satellite system for embedded telemetry and sensor-based data collection, earning 2nd Place at an IoT Expo.',
      tags: ['IoT', 'Embedded Systems', 'Telemetry', 'Sensors', 'Hardware'],
      // TODO: Replace with direct repository URL when published (e.g., https://github.com/abhishekreddy777b-cmd/cansat-prototype)
      githubUrl: 'https://github.com/abhishekreddy777b-cmd',
      featured: true,
    },
    {
      id: 'ar-heartbeat-heart-health',
      title: 'AR Heartbeat Display & Heart Health Prediction Website',
      category: 'AI & AR',
      // TODO: Update with exact completion month and year
      date: '[Month, Year]',
      description:
        'Developed an interactive web application combining heart health prediction with an Augmented Reality (AR) heartbeat visualization interface.',
      tags: ['WebAR', 'Machine Learning', 'Python', 'Web Development'],
      // TODO: Replace with direct repository URL when published
      githubUrl: 'https://github.com/abhishekreddy777b-cmd',
      featured: true,
    },
    {
      id: 'multi-role-course-platform',
      title: 'Multi-Role Course Management Platform',
      category: 'Full-Stack Web',
      // TODO: Update with exact completion month and year
      date: '[Month, Year]',
      description:
        'Built a web platform with dedicated workflows for students, teachers, and organizers to publish, manage, and access educational courses.',
      tags: ['Full-Stack Web', 'DBMS', 'Role-Based Access', 'OOPs'],
      // TODO: Replace with direct repository URL when published
      githubUrl: 'https://github.com/abhishekreddy777b-cmd',
    },
    {
      id: 'scholarships-stocks-portal',
      title: 'Scholarships, Stocks & Investment Tips Portal',
      category: 'Full-Stack Web',
      // TODO: Update with exact completion month and year
      date: '[Month, Year]',
      description:
        'Created an informational web portal aggregating student scholarship opportunities alongside curated stock market and investment guidance.',
      tags: ['Web Development', 'FinTech', 'Information Architecture'],
      // TODO: Replace with direct repository URL when published
      githubUrl: 'https://github.com/abhishekreddy777b-cmd',
    },
    {
      id: 'ticket-booking-engineering-utilities',
      title: 'Online Ticket Booking & Engineering Utility Web Applications',
      category: 'Full-Stack Web',
      // TODO: Update with exact completion month and year
      date: '[Month, Year]',
      description:
        'A suite of purpose-built web applications spanning live event & cinema booking flows, mechanical engineering calculation tools, and daily productivity systems.',
      tags: ['Web Apps', 'Booking Flows', 'Engineering Utility', 'Productivity'],
      // TODO: Replace with direct repository URL(s) when published
      githubUrl: 'https://github.com/abhishekreddy777b-cmd',
      subProjects: [
        {
          title: 'IPL & Movie Ticket Booking Websites',
          description:
            'Two separate web applications supporting event browsing, seat/ticket selection, and booking flows.',
          tags: ['Event Booking', 'Seat Selection', 'Interactive UI'],
        },
        {
          title: 'IC Engine Efficiency Tester Website',
          description:
            'Engineering utility web tool to compute and evaluate internal combustion engine efficiency parameters.',
          tags: ['Engineering Tool', 'Thermodynamics', 'Calculators'],
        },
        {
          title: 'Productivity & Communication Web Apps',
          description:
            'Daily Task Manager website, To-Do List web application, and Notification & Announcement portal.',
          tags: ['Task Manager', 'To-Do App', 'Announcements'],
        },
      ],
    },
  ] as ProjectItem[],

  achievements: [
    {
      id: 'iot-expo-2nd',
      title: '2nd Place — IoT Expo',
      description:
        'Awarded second place for designing and demonstrating a working CanSat prototype.',
      metric: 'RANK #02',
    },
    {
      id: 'active-project-builder',
      title: 'Active Project Builder',
      description:
        'Built and published multiple end-to-end web and hardware applications available on GitHub (github.com/abhishekreddy777b-cmd).',
      metric: 'GITHUB',
      link: 'https://github.com/abhishekreddy777b-cmd',
    },
  ] as AchievementItem[],

  certifications: [
    {
      id: 'ibm-python',
      title: 'Python Certifications (3 Certificates)',
      issuer: 'IBM',
      countBadge: '3 Certificates',
    },
    {
      id: 'udemy-dsa',
      title: 'Data Structures & Algorithms (DSA)',
      issuer: 'Udemy',
      countBadge: 'Verified',
    },
    {
      id: 'hackathons',
      title: 'Hackathon Participation & Completion (2 Certificates)',
      // TODO: Replace with actual Hackathon event or organizer name(s)
      issuer: '[Event / Organizer Name]',
      countBadge: '2 Certificates',
      isTodo: true,
    },
  ] as CertificationItem[],
};
