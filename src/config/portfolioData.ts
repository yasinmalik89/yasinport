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
    roleHeadline: 'Aspiring Software Developer & Computer Science Student',
    identityLine: 'Aspiring Software Developer | CSE Student | Tech Enthusiast',
    shortIntro:
      "Hello! I'm Mohd Yasin, a second-year Computer Science and Engineering student at Shadan College of Engineering and Technology. I am passionate about technology, programming, problem-solving, and building creative digital solutions. I am continuously learning new technologies and developing projects to improve my technical skills.",
    college: 'Shadan College of Engineering and Technology',
    degreeSummary: 'B.Tech in Computer Science and Engineering (CSE)',
    currentYear: '2nd Year Student',
    location: 'Hyderabad, Telangana, India',
    availabilityBadge: 'Open to Internships & Collaborations',
    // Replace /public/images/mohd-yasin-profile.jpg or update these paths anytime
    profileImageHero: '/images/mohd-yasin-profile.jpg',
    profileImageAbout: '/images/mohd-yasin-profile.jpg',
    profileImageAlt: 'Mohd Yasin — B.Tech CSE Student & Aspiring Software Developer',
    // Replace /public/resume/Mohd_Yasin_Resume.pdf with your updated resume PDF
    resumeUrl: '/resume/Mohd_Yasin_Resume.pdf',
    resumeFileName: 'Mohd_Yasin_Resume.pdf',
  },

  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/mohdyasin-dev',
      handle: '@mohdyasin-dev',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mohd-yasin-cse',
      handle: 'in/mohd-yasin-cse',
      isPlaceholder: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/mohdyasin.dev',
      handle: '@mohdyasin.dev',
      isPlaceholder: true,
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:mohdyasin.cse@example.com',
      handle: 'mohdyasin.cse@example.com',
      isPlaceholder: true,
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
    note: 'Editable skill inventory — organized by domain without artificial proficiency percentages.',
    categories: [
      {
        id: 'programming-languages',
        title: 'Programming Languages',
        description: 'Core languages I study and practice for problem-solving and software logic.',
        iconName: 'code',
        skills: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript'],
      },
      {
        id: 'web-development',
        title: 'Web Development',
        description: 'Frontend and web technologies for building modern, responsive interfaces.',
        iconName: 'globe',
        skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'React', 'Responsive Design', 'REST APIs'],
      },
      {
        id: 'database-management',
        title: 'Database Management',
        description: 'Foundational data modeling and querying concepts for software applications.',
        iconName: 'database',
        skills: ['SQL', 'MySQL', 'PostgreSQL (Basics)', 'Database Design'],
      },
      {
        id: 'developer-tools',
        title: 'Developer Tools',
        description: 'Everyday tools for version control, editing, debugging, and collaboration.',
        iconName: 'wrench',
        skills: ['Git', 'GitHub', 'VS Code', 'Linux / CLI', 'Chrome DevTools', 'Vite'],
      },
      {
        id: 'other-technical-skills',
        title: 'Other Technical Skills',
        description: 'Core computer science concepts and engineering practices.',
        iconName: 'cpu',
        skills: [
          'Data Structures & Algorithms',
          'Object-Oriented Programming',
          'Problem Solving',
          'UI/UX Fundamentals',
          'Technical Documentation',
        ],
      },
    ],
  },

  /**
   * Add unlimited projects here.
   * Each card automatically renders with thumbnail, technologies, GitHub link,
   * Live Demo link, and interactive View Project modal.
   */
  projects: [
    {
      id: 'project-one',
      title: 'Project One',
      category: 'Web Application',
      shortDescription:
        'Editable project placeholder — designed to showcase a modern full-stack or frontend web application once ready.',
      fullDescription:
        'This is an editable placeholder card for Project One. Replace this title, thumbnail image, description, technology stack, and repository/demo links inside src/config/portfolioData.ts as soon as your project is ready to publish.',
      thumbnail: '/images/project-one-placeholder.jpg',
      thumbnailAlt: 'Project One placeholder UI preview thumbnail',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
      githubUrl: 'https://github.com/mohdyasin-dev/project-one',
      liveUrl: 'https://example.com/project-one',
      statusLabel: 'Placeholder Project',
      isPlaceholder: true,
      highlights: [
        'Placeholder slot ready for your first featured software or web application.',
        'Supports custom screenshot/thumbnail, tech stack badges, and live + GitHub links.',
        'Simply update the Project One object in src/config/portfolioData.ts.',
      ],
    },
    {
      id: 'project-two',
      title: 'Project Two',
      category: 'Developer Tool',
      shortDescription:
        'Editable project placeholder — ideal for highlighting a developer utility, CLI tool, or interactive API workspace.',
      fullDescription:
        'This is an editable placeholder card for Project Two. It demonstrates how developer tools, API integrations, or utility projects will appear in your portfolio gallery with clean metadata and quick preview modals.',
      thumbnail: '/images/project-two-placeholder.jpg',
      thumbnailAlt: 'Project Two placeholder developer workspace thumbnail',
      technologies: ['Python', 'JavaScript', 'Node.js', 'SQL'],
      githubUrl: 'https://github.com/mohdyasin-dev/project-two',
      liveUrl: 'https://example.com/project-two',
      statusLabel: 'Placeholder Project',
      isPlaceholder: true,
      highlights: [
        'Placeholder slot ready for your second project (e.g. Python tool, DSA visualizer, or backend API).',
        'Category filtering automatically updates when you add or rename project categories.',
        'Set isPlaceholder to false when you publish the finished project.',
      ],
    },
    {
      id: 'project-three',
      title: 'Project Three',
      category: 'Systems & Cloud',
      shortDescription:
        'Editable project placeholder — ready to feature a database-backed app, dashboard, or academic software build.',
      fullDescription:
        'This is an editable placeholder card for Project Three. You can duplicate this structure in src/config/portfolioData.ts to add unlimited new projects, swap thumbnails, or remove entries anytime without touching layout code.',
      thumbnail: '/images/project-three-placeholder.jpg',
      thumbnailAlt: 'Project Three placeholder dashboard monitor thumbnail',
      technologies: ['Java', 'MySQL', 'HTML5', 'CSS3'],
      githubUrl: 'https://github.com/mohdyasin-dev/project-three',
      liveUrl: 'https://example.com/project-three',
      statusLabel: 'Placeholder Project',
      isPlaceholder: true,
      highlights: [
        'Placeholder slot for a third project such as a student portal, system monitor, or hackathon build.',
        'Includes built-in modal inspection for architecture notes and feature highlights.',
        'Designed for instant customization from a single data file.',
      ],
    },
  ],

  /**
   * Dedicated section for technical certifications, online courses, coding
   * achievements, hackathons, workshops, and academic milestones.
   */
  certifications: [
    {
      id: 'cert-placeholder-1',
      title: 'Technical Certification Slot (Editable)',
      organization: 'Issuing Organization (e.g., Coursera / NPTEL / freeCodeCamp)',
      date: 'Month Year',
      category: 'Technical Certification',
      description:
        'Placeholder entry for an upcoming or earned technical certification. Add your certificate image path and verification URL in portfolioData.ts.',
      credentialUrl: 'https://example.com/certificate',
      certificateImage: '/images/project-one-placeholder.jpg',
      isPlaceholder: true,
    },
    {
      id: 'cert-placeholder-2',
      title: 'Online Course Completion Slot (Editable)',
      organization: 'Course Platform (e.g., CS50 / Udemy / Google)',
      date: 'Month Year',
      category: 'Online Course',
      description:
        'Use this slot to showcase completed programming, web development, or computer science courses.',
      credentialUrl: 'https://example.com/course',
      isPlaceholder: true,
    },
    {
      id: 'cert-placeholder-3',
      title: 'Hackathon / Coding Workshop Slot (Editable)',
      organization: 'College / Tech Community / Hackathon Organizer',
      date: 'Month Year',
      category: 'Hackathon',
      description:
        'Highlight hackathons, coding competitions, technical workshops, or academic achievements at Shadan College of Engineering and Technology and beyond.',
      isPlaceholder: true,
    },
  ],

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
    email: 'mohdyasin.cse@example.com',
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
