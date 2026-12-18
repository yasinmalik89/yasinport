import type { PortfolioConfig } from '../types/portfolio';

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ============================================================================
 * Update ANY section of Mohd Yasin's portfolio directly from this single file.
 * - Add/edit/remove projects in `portfolioData.projects`
 * - Update social links, email, or resume path in `portfolioData.personal` / `socialLinks`
 * - Add previous or future education entries in `portfolioData.education`
 * - Add/remove skills in `portfolioData.skills.categories`
 * - Add certificates, hackathons, or achievements in `portfolioData.certifications`
 * - Configure live contact form delivery in `portfolioData.contact`
 * ============================================================================
 */
export const portfolioData: PortfolioConfig = {
  personal: {
    name: 'Mohd Yasin',
    initials: 'MY',
    roleHeadline: 'Aspiring Software Developer | B.Tech CSE Student',
    identityLine: 'B.Tech CSE • Shadan College of Engineering and Technology',
    shortIntro:
      "Hello! I'm Mohd Yasin, a second-year Computer Science and Engineering student at Shadan College of Engineering and Technology. I am passionate about technology, programming, problem-solving, and building creative digital solutions. I am continuously learning new technologies and developing projects to improve my technical skills.",
    college: 'Shadan College of Engineering and Technology',
    degreeSummary: 'B.Tech in Computer Science and Engineering (CSE)',
    currentYear: '2nd Year Student',
    location: 'Hyderabad, Telangana, India',
    availabilityBadge: 'Open to Internships & Collaborations',
    // Single navbar avatar image — replace /public/images/mohd-yasin-profile.jpg anytime
    profileAvatar: '/images/mohd-yasin-profile.jpg',
    profileImageAlt: 'Mohd Yasin profile photograph',
    // Replace /public/resume/Mohd_Yasin_Resume.pdf with your updated resume PDF
    resumeUrl: '/resume/Mohd_Yasin_Resume.pdf',
    resumeFileName: 'Mohd_Yasin_Resume.pdf',
  },

  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/yasinmalik89',
      handle: '@yasinmalik89',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      // Add your LinkedIn profile URL here and set comingSoon: false when ready
      href: '',
      handle: 'Coming Soon',
      comingSoon: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/mohd_yasin_malik/',
      handle: '@mohd_yasin_malik',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:mohdyasinyasin731@gmail.com',
      handle: 'mohdyasinyasin731@gmail.com',
    },
  ],

  about: {
    heading: 'Building strong foundations in software engineering & modern web tech',
    subheading:
      'A curious problem-solver turning core computer science fundamentals into clean, reliable software.',
    paragraphs: [
      "I am currently pursuing my Bachelor of Technology (B.Tech) in Computer Science and Engineering as a 2nd-year student at Shadan College of Engineering and Technology in Hyderabad, Telangana.",
      'My journey into software development started with a fascination for how code transforms ideas into real-world applications. I enjoy exploring programming languages, strengthening my algorithmic thinking, and understanding how software systems work beneath the surface.',
      'Beyond academics, I actively explore modern web development, developer tooling, and emerging technologies. My goal is to grow into a skilled, versatile software developer who builds clean, accessible, and impactful digital products.',
    ],
    focusPillars: [
      {
        title: 'Educational Foundation',
        description:
          'Studying core CSE subjects including programming, data structures, and computer science principles at Shadan College of Engineering and Technology.',
      },
      {
        title: 'Passion for Programming',
        description:
          'Dedicated to writing clean, readable code and sharpening analytical thinking through hands-on coding exercises and multi-language exploration.',
      },
      {
        title: 'Web & Emerging Tech',
        description:
          'Exploring responsive frontend engineering, modern web frameworks, APIs, and emerging developer technologies to build practical solutions.',
      },
      {
        title: 'Career Vision',
        description:
          'Focused on becoming a skilled software engineer ready to contribute to real-world engineering teams, internships, and open-source projects.',
      },
    ],
  },

  /**
   * Add previous education (Intermediate / 12th, High School / 10th) or
   * future qualifications directly to this array.
   */
  education: [
    {
      id: 'btech-cse',
      degree: 'Bachelor of Technology (B.Tech)',
      branch: 'Computer Science and Engineering (CSE)',
      period: '2025 – 2029 (Expected)',
      status: '2nd Year — Currently Pursuing',
      institution: 'Shadan College of Engineering and Technology',
      location: 'Hyderabad, Telangana, India',
      isCurrent: true,
      highlights: [
        'Core focus on Programming Fundamentals, Data Structures & Algorithms, and Object-Oriented Programming.',
        'Building personal projects in web development and software engineering alongside coursework.',
        'Participating in technical workshops, coding practice, and collaborative peer learning.',
      ],
    },
    {
      id: 'previous-education-template',
      degree: 'Intermediate / Higher Secondary (Editable Placeholder)',
      branch: 'MPC — Mathematics, Physics & Chemistry',
      period: 'Update Year (e.g., 2023 – 2025)',
      status: 'Previous Education Template',
      institution: 'Add Your Junior College / School Name',
      location: 'Hyderabad, Telangana, India',
      isCurrent: false,
      isPlaceholder: true,
      highlights: [
        'Replace this entry in src/config/portfolioData.ts with your Intermediate / Class XII details or add Class X & future qualifications.',
      ],
    },
  ],

  skills: {
    note: 'Honest skill snapshot reflecting current learning progress — no percentage bars or inflated expertise.',
    categories: [
      {
        id: 'programming-languages',
        title: 'Programming Languages',
        description: 'Languages I study and practice for coursework, logic building, and problem-solving.',
        iconName: 'code',
        skills: [
          { name: 'C', level: 'Familiar With' },
          { name: 'C++', level: 'Familiar With' },
          { name: 'Python', level: 'Familiar With' },
          { name: 'Java', level: 'Currently Learning' },
          { name: 'JavaScript', level: 'Currently Learning' },
          { name: 'TypeScript', level: 'Beginner' },
        ],
      },
      {
        id: 'web-development',
        title: 'Web Development',
        description: 'Technologies I use and learn for creating responsive web interfaces.',
        iconName: 'globe',
        skills: [
          { name: 'HTML5', level: 'Familiar With' },
          { name: 'CSS3', level: 'Familiar With' },
          { name: 'Tailwind CSS', level: 'Currently Learning' },
          { name: 'React', level: 'Currently Learning' },
          { name: 'Responsive Design', level: 'Familiar With' },
          { name: 'REST APIs', level: 'Beginner' },
        ],
      },
      {
        id: 'database-management',
        title: 'Database Management',
        description: 'Foundational data modeling and querying concepts I am actively building.',
        iconName: 'database',
        skills: [
          { name: 'SQL', level: 'Currently Learning' },
          { name: 'MySQL', level: 'Beginner' },
          { name: 'PostgreSQL (Basics)', level: 'Beginner' },
          { name: 'Database Design', level: 'Beginner' },
        ],
      },
      {
        id: 'developer-tools',
        title: 'Developer Tools',
        description: 'Everyday tools for version control, code editing, and browser debugging.',
        iconName: 'wrench',
        skills: [
          { name: 'Git', level: 'Familiar With' },
          { name: 'GitHub', level: 'Familiar With' },
          { name: 'VS Code', level: 'Familiar With' },
          { name: 'Linux / CLI', level: 'Beginner' },
          { name: 'Chrome DevTools', level: 'Familiar With' },
          { name: 'Vite', level: 'Beginner' },
        ],
      },
    ],
  },

  /**
   * Featured portfolio projects.
   * Add additional project objects here anytime to expand the gallery.
   */
  projects: [
    {
      id: 'offcampus',
      title: 'OffCampus',
      category: 'Featured Web Project',
      shortDescription:
        'A web project built to help students explore off-campus opportunities and discover technical hackathons, workshops, seminars, and student activities in one organized portal.',
      fullDescription:
        'OffCampus (live portal titled CampusEvents) is a student-focused web platform built to help students explore opportunities, browse events across multiple domains, search and filter upcoming schedules, view notices, and register for activities online.',
      thumbnail: '/images/offcampus-preview.png',
      thumbnailAlt: 'Live preview screenshot of the OffCampus web portal',
      technologies: [],
      liveUrl: 'https://offcampus-lake.vercel.app',
      statusLabel: 'Live on Vercel',
      isPlaceholder: false,
      highlights: [
        'Helps students explore opportunities, technical competitions, workshops, seminars, and sports/cultural activities.',
        'Includes multi-domain category filtering, live event search, event calendar, campus notices, and registration pages.',
        'Deployed and publicly accessible on Vercel at offcampus-lake.vercel.app.',
      ],
    },
  ],

  /**
   * Verified certifications & achievements (displays at most 2 genuine entries).
   * Add real earned certifications here when verified.
   */
  certifications: [],

  currentlyLearning: [
    {
      id: 'learning-dsa',
      topic: 'Data Structures & Algorithms',
      subtitle: 'Problem Solving & Complexity',
      description:
        'Strengthening core problem-solving skills with arrays, linked lists, trees, recursion, and time/space complexity analysis.',
      focusAreas: ['Arrays & Strings', 'Recursion', 'Trees & Graphs', 'Time Complexity'],
      iconName: 'binary',
    },
    {
      id: 'learning-web',
      topic: 'Web Development',
      subtitle: 'Modern Frontend & Full-Stack Basics',
      description:
        'Building responsive, accessible interfaces with modern HTML, CSS, JavaScript, TypeScript, React, and backend fundamentals.',
      focusAreas: ['React & TypeScript', 'Modern CSS', 'APIs & Auth'],
      iconName: 'layout',
    },
    {
      id: 'learning-programming',
      topic: 'Programming Concepts',
      subtitle: 'OOP & Clean Code Practices',
      description:
        'Deepening understanding of object-oriented design, modular architecture, debugging, and writing maintainable code.',
      focusAreas: ['OOP Principles', 'Clean Code', 'Memory & Debugging'],
      iconName: 'terminal',
    },
    {
      id: 'learning-software-dev',
      topic: 'Software Development',
      subtitle: 'Engineering Workflows & Git',
      description:
        'Practicing version control workflows, structured project planning, testing basics, and collaborative development habits.',
      focusAreas: ['Git & GitHub', 'Project Architecture', 'Deployment'],
      iconName: 'layers',
    },
    {
      id: 'learning-new-tech',
      topic: 'New Technologies',
      subtitle: 'AI Tooling & Cloud Foundations',
      description:
        'Exploring modern developer tooling, cloud deployment platforms, and emerging technologies shaping software engineering.',
      focusAreas: ['Cloud Basics', 'AI-Assisted Dev', 'Modern Tooling'],
      iconName: 'sparkles',
    },
  ],

  whatsapp: {
    enabled: true,
    displayNumber: '+91 6281960861',
    waNumber: '916281960861',
    baseUrl: 'https://wa.me/916281960861',
    prefilledMessage:
      'Hello Mohd Yasin, I visited your portfolio and would like to connect with you.',
  },

  contact: {
    email: 'mohdyasinyasin731@gmail.com',
    location: 'Hyderabad, Telangana, India',
    availabilityText:
      'Open to software engineering internships, collaborative student projects, hackathons, and networking with developers and recruiters.',
    /**
     * To enable direct email sending without opening a mail client:
     * 1. Get a free access key at https://web3forms.com (or form endpoint at https://formspree.io)
     * 2. Change `provider` to 'web3forms' (or 'formspree') and paste your key/endpoint below.
     * While left on 'mailto', submitting the validated form opens the visitor's email client
     * pre-addressed to `email` with the subject and message body filled in.
     */
    provider: 'mailto',
    formEndpoint: 'https://api.web3forms.com/submit',
    web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  },

  footer: {
    creditText: 'Designed & Developed by Mohd Yasin',
    copyrightOwner: 'Mohd Yasin',
    tagline: 'B.Tech CSE Student • Shadan College of Engineering and Technology, Hyderabad',
  },
};
