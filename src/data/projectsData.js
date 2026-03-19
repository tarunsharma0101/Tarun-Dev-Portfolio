export const projects = [
  {
    id: 1,
    title: 'Extramarks Student Learning Dashboard',
    description:
      'Production-grade, student-facing React dashboard that surfaces courses, learning paths, and subscription content through modular, data-driven UI layouts.',
    features: [
      'Designed and built responsive dashboard layouts using React and Ant Design with reusable, theme-consistent components',
      'Integrated REST APIs to render course, module, and subscription data with robust loading, empty, and error states',
      'Implemented Redux Toolkit slices to manage course lists, filters, user progress, and subscription state across views',
      'Improved perceived performance with memoized components, route-based code splitting, and efficient API data caching',
    ],
    tech: ['React', 'Ant Design', 'Redux Toolkit', 'REST APIs', 'CSS Modules'],
    github: '',
    live: 'https://www.extramarks.com/',
    image: null,
  },
  {
    id: 2,
    title: 'Extramarks Teacher Assessment & Question Bank System',
    description:
      'Teacher-facing React dashboards for managing assessments and question banks, optimized for dense data tables and complex filter workflows.',
    features: [
      'Built reusable table, filter, and form components with Ant Design to support multiple assessment and reporting screens',
      'Connected REST APIs to fetch assessment sets, question banks, and results with debounced filters and paginated views',
      'Managed asynchronous UI state with Redux Toolkit for search, filters, forms, and bulk actions across teacher modules',
      'Optimized UX for large datasets with virtualized lists, sticky headers, and responsive layouts for desktop-first workflows',
    ],
    tech: ['React', 'Ant Design', 'Redux Toolkit', 'REST APIs', 'CSS Modules'],
    github: '',
    live: 'https://www.extramarks.com/',
    image: null,
  },
  {
    id: 3,
    title: 'Config-Driven UI Builder Platform',
    description:
      'Config-driven React application that dynamically generates complete user interfaces from JSON schemas — zero hardcoded UI.',
    features: [
      'Recursive rendering engine for deeply nested, schema-driven layouts',
      'Component registry pattern for extensible type-to-component mapping',
      'Conditional rendering engine with showIf / hideIf and AND/OR logic',
      'Validation engine, theming, and modular state management with Context API',
    ],
    tech: ['React', 'JavaScript (ES6+)', 'Context API', 'CSS Modules', 'Vite'],
    github: 'https://github.com/webcodeshubham/config-driven-ui-builder',
    live: 'https://config-driven-ui-builder.vercel.app/',
    image: null,
  },
];

export const timelineData = [
  {
    year: '2025 — Present',
    role: 'Senior Software Engineer',
    company: 'Extramarks',
    points: [
      'Engineered scalable React.js applications integrated with RESTful APIs to deliver data-driven learning features',
      'Built interactive UI components such as dashboards, progress tracking, and dynamic rendering systems to enhance user engagement',
      'Leveraged AI-assisted tools like Cursor AI and GitHub Copilot to accelerate JavaScript debugging, optimize React components, and improve development productivity',
      'Customized and extended Ant Design components to align with product design systems and ensure UI consistency across platforms',
      'Diagnosed complex UI and performance issues using React DevTools and modern debugging workflows, improving application reliability',
    ],
  },
  {
    year: '2025',
    role: 'Software Engineer',
    company: 'Quarks Technosoft',
    points: [
      'Developed modular and reusable React.js components for scalable web applications, ensuring clean architecture and maintainable codebases',
      'Integrated RESTful APIs and handled asynchronous data flows using modern JavaScript patterns to deliver dynamic user experiences',
      'Utilized AI-assisted development tools to streamline debugging, improve code quality, and accelerate feature implementation',
      'Enhanced frontend performance by optimizing rendering logic, reducing unnecessary re-renders, and improving load efficiency',
      'Collaborated with cross-functional teams to translate product requirements into high-quality UI features with consistent user experience',
    ],
  },
  {
    year: '2023 — 2025',
    role: 'Frontend Developer',
    company: 'Blazpay',
    points: [
      'Built responsive and high-performance web interfaces using React.js, improving usability and reducing UI defects',
      'Optimized application performance using lazy loading, code splitting, and efficient state management techniques',
      'Developed reusable component libraries to standardize UI and accelerate feature development',
      'Collaborated in Agile teams with designers and backend engineers to deliver scalable frontend features',
    ],
  },
  {
    year: '2022 — 2023',
    role: 'Project Engineer',
    company: 'Wipro',
    points: [
      'Developed reusable React.js components using hooks, Context API, and Redux to build scalable and maintainable UI architectures',
      'Collaborated with backend and design teams to integrate REST APIs and ensure smooth data flow across applications',
      'Debugged and optimized UI issues using browser developer tools, improving rendering performance and responsiveness',
      'Wrote efficient SQL queries to support data-driven UI features and enhance frontend performance',
    ],
  },
];
export const skills = {
  'Frontend Engineering': [
    { name: 'React', level: 95 },
    { name: 'JavaScript ES6+', level: 92 },
    { name: 'HTML5 & CSS3', level: 90 },
    { name: 'TypeScript', level: 78 },
    { name: 'Next.js', level: 72 },
  ],
  'Performance & Architecture': [
    { name: 'Component Architecture', level: 93 },
    { name: 'Performance Optimization', level: 88 },
    { name: 'State Management', level: 90 },
    { name: 'REST API Integration', level: 92 },
    { name: 'System Design Thinking', level: 80 },
  ],
  'Tooling & Workflow': [
    { name: 'Vite / Webpack', level: 85 },
    { name: 'Git & GitHub', level: 90 },
    { name: 'CSS Modules / Tailwind', level: 88 },
    { name: 'Framer Motion / GSAP', level: 75 },
    { name: 'Testing (Jest / RTL)', level: 70 },
  ],
};

export const socialLinks = {
  github: 'https://github.com/tarunsharma0101',
  linkedin: 'https://www.linkedin.com/in/tarun-s-7b0b64211/',
  email: 'tarun.sharma11774@gmail.com',
  resume: 'https://drive.google.com/file/d/1jdo9PFl_Z-VwY-Zu5O8Bf2vQpLs_nskn/view?usp=sharing',
};
