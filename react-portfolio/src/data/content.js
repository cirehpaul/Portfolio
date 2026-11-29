const content = {
  hero: {
    name: 'Cire Paul Cruz',
    fullName: 'Cire Paul Bernardo Cruz',
    title: 'Application Support Analyst | Data & Technology Professional',
    intro: 'I troubleshoot application issues, validate data with SQL, integrate APIs, and build reporting dashboards, web apps, and Android apps.',
    location: 'Sta. Rosa City, Laguna',
    resume: 'https://drive.google.com/file/d/1oWffMAhm6RcdZF6djC0RMrbsEFx7NuAF/view?usp=drive_link',
    email: 'mailto:cirepaulcruz21@gmail.com',
    github: 'https://github.com/cirehpaul',
    linkedin: 'https://linkedin.com/in/cirepaulcruz',
    portfolio: 'https://cirehpaul.github.io/Portfolio'
  },

  nav: ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Certifications', 'Contact'],

  about: {
    summary: 'I’m an Application Support Analyst and Developer at Equitable Computer Services Inc. I troubleshoot application issues, validate data, and build internal tools such as CORE and the Support Productivity Dashboard for SLA, ticket aging, and end-of-day reporting. My recent part-time work includes Lucid System, a point-of-sale and business operations platform, and its Ticketing Web App for event bookings, reservation lookups, and guest passes.',
    highlights: [
      'Application Support',
      'Incident & Service Request Management',
      'SLA & Ticket Aging Reporting',
      'Dashboard Development',
      'ServiceDesk Plus Integration',
      'SQL & API Validation',
      'Internal Web App Development',
      'Point-of-Sale Systems',
      'Event Ticketing & Reservations'
    ]
  },

  experience: [
    {
      id: 1,
      current: true,
      type: 'Full-Time',
      title: 'Developer | Application Support Analyst I',
      company: 'Equitable Computer Services Inc.',
      location: 'Binondo, Metro Manila, Philippines',
      period: 'January 2026 – Present',
      project: 'IT Service Management, Incident Management, Data Validation, and Internal Systems Development',
      activityGroups: [
        {
          title: 'Developer Activities',
          items: [
            'Build weekly SLA, ticket aging, and monthly incident reports in CORE using ServiceDesk Plus exports.',
            'Link CORE request IDs to ServiceDesk Plus and maintain report archives, published dashboards, and Excel exports.',
            'Develop the Support Productivity Dashboard for end-of-day ticket reporting, SLA outcomes, and technician activity tracking.',
            'Prepare releases for user acceptance testing (UAT) and verify SLA calculations, report totals, exports, and role-based workflows.'
          ]
        },
        {
          title: 'Incident Management Activities',
          items: [
            'Categorize, prioritize, assign, and document incidents and service requests in ServiceDesk Plus from intake to closure.',
            'Monitor open and pending tickets, track ticket aging, and flag upcoming or missed first-response and resolution SLA deadlines.',
            'Follow up with technicians, coordinate escalations with application and infrastructure teams, and update users, clients, and stakeholders.',
            'Report on ticket volumes, SLA compliance, resolution progress, and technician activity. Record resolution details in the ticket history.'
          ]
        },
        {
          title: 'App Support Activities',
          items: [
            'Provide first-level support for application errors, user inquiries, and account or access issues.',
            'Validate application and API data with Postman and Oracle Database.',
            'Run SQL INSERT, UPDATE, and DELETE scripts to correct data issues in production and test environments.',
            'Support system testing, reproduce reported issues, and verify application fixes and data accuracy.'
          ]
        }
      ],
      tools: [
        'SQL', 'T-SQL', 'Microsoft SQL Server', 'MySQL Workbench', 'phpMyAdmin', 'Oracle Database',
        'Postman', 'ServiceDesk Plus', 'Jira', 'Microsoft Excel', 'Power BI', 'Zoho Zia AI',
        'Next.js', 'TypeScript', 'MariaDB', 'SQLite'
      ]
    },
    {
      id: 2,
      current: false,
      type: 'Freelance',
      title: 'Android Developer',
      company: 'Media Production Company',
      location: 'San Francisco, California, United States (Remote)',
      period: 'July 2025 – November 2025',
      project: 'AI Coaching Assistant Application',
      responsibilities: [
        'Developed and enhanced core features of an AI-powered coaching and assistant application using Kotlin and Jetpack Compose, delivering a clean, modern, and responsive user interface.',
        'Designed intuitive navigation and optimized user experience following Material Design principles.',
        'Implemented the MVVM (Model-View-ViewModel) architecture to ensure scalability, maintainability, and separation of concerns.',
        'Integrated RESTful APIs using Retrofit, OkHttp, and Gson for secure and efficient network communication.',
        'Built AI-powered functionalities using OpenAI API and Google Gemini API, enabling personalized coaching, intelligent recommendations, conversational assistance, and automated content generation.',
        'Managed asynchronous data flow and state management to provide real-time updates and seamless application performance.',
        'Performed comprehensive testing, debugging, and performance optimization to ensure reliability and compatibility across a wide range of Android devices.',
        'Collaborated remotely with stakeholders to gather requirements, implement enhancements, and deliver project milestones on schedule.'
      ],
      tools: ['Kotlin', 'Android Studio', 'Jetpack Compose', 'MVVM', 'Retrofit', 'OkHttp', 'Gson', 'OpenAI API', 'Gemini API', 'Git', 'GitHub']
    },
    {
      id: 3,
      current: false,
      type: 'Internship',
      title: 'Data Management Intern',
      company: 'Nexus Technologies Inc.',
      location: 'Makati City, Philippines',
      period: 'February 2025 – May 2025',
      project: 'SQL Server Management, Data Integration, and Query Development',
      responsibilities: [
        'Assisted in SQL Server administration, installation, configuration, indexing, and database optimization.',
        'Developed SQL queries for reporting, validation, and data analysis.',
        'Designed ETL workflows using SQL Server Integration Services (SSIS).',
        'Assisted in data migration and integration between multiple systems.',
        'Participated in SSIS package testing and deployment.',
        'Applied SQL performance tuning and execution plan optimization.',
        'Supported troubleshooting of SQL Server and SSIS-related issues.'
      ],
      tools: ['SSMS', 'SQL Server Configuration Manager', 'SSIS', 'Visual Studio 2022', 'Microsoft Excel']
    }
  ],

  projects: [
    {
      id: 1,
      title: 'CORE',
      category: 'work',
      subtitle: 'Centralized Overview and Reporting Engine',
      role: 'Developer',
      employer: 'EQUICOM',
      description: 'Developed an internal platform that turns ServiceDesk Plus exports into weekly SLA, ticket aging, and monthly incident reports. Added direct links to service requests, Excel exports, Power BI dashboards, and workflows for archiving and publishing reports.',
      tech: ['Next.js', 'TypeScript', 'MariaDB', 'ServiceDesk Plus', 'Excel', 'Power BI'],
      liveUrl: null,
      githubUrl: null
    },
    {
      id: 2,
      title: 'Support Productivity Dashboard',
      category: 'work',
      subtitle: 'Internal Ticket and Technician EOD Reporting',
      role: 'Developer',
      employer: 'EQUICOM',
      description: 'Built end-of-day reporting tools that turn Excel ticket exports into dashboards for incident and service request totals, first-response and resolution SLA results, and trends by support group. Added technician activity tracking and role-based report publishing.',
      tech: ['Next.js', 'TypeScript', 'SQLite', 'Excel'],
      liveUrl: null,
      githubUrl: null
    },
    {
      id: 3,
      title: 'Lucid System',
      category: 'part-time',
      subtitle: 'Point of Sale and Business Operations',
      role: 'Developer',
      description: 'Developed a web application for point-of-sale checkout, reservations, inventory, and accounting. Staff use it to record sales and other transactions, track stock, reconcile cash, and review financial reports.',
      tech: ['React.js', 'Vite', 'Supabase', 'PostgreSQL'],
      liveUrl: 'https://lucid-tyg.vercel.app/',
      githubUrl: null
    },
    {
      id: 4,
      title: 'Ticketing Web App',
      category: 'part-time',
      subtitle: 'Lucid Event Ticketing and Reservations',
      role: 'Developer',
      description: 'Built the public ticketing interface for Lucid System. Guests can browse ticket options, submit event bookings, check reservation status, and access their guest passes once approved.',
      tech: ['React.js', 'Vite', 'Supabase', 'PostgreSQL'],
      liveUrl: 'https://lucid-tyg.vercel.app/lucid-ticketing',
      githubUrl: null
    },
    {
      id: 5,
      title: 'Android Point of Sale Application',
      category: 'part-time',
      subtitle: 'POS System for Small Business',
      role: 'Android Developer',
      description: 'Developed an Android-based Point of Sale (POS) application by integrating a web-based POS system into an Android APK, providing small businesses with a convenient solution for managing sales, inventory, and products.',
      tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Antigravity', 'Neon PostgreSQL', 'Vercel'],
      liveUrl: 'https://foodpos-system.vercel.app/',
      githubUrl: null
    },
    {
      id: 6,
      title: 'Timeless Selection',
      category: 'part-time',
      subtitle: 'Clothing E-Commerce Website',
      role: 'Web Developer',
      description: 'Developed a responsive clothing e-commerce website that showcases fashion products through a modern and intuitive shopping experience with product collections and seamless navigation.',
      tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Vercel'],
      liveUrl: 'https://timeless-selection.vercel.app/',
      githubUrl: null
    },
    {
      id: 7,
      title: 'Precision Wellness App',
      category: 'part-time',
      subtitle: 'Capstone — Android Mobile Application',
      role: 'Lead Android Developer',
      description: 'Developed an offline Android mobile application that leverages data analytics to generate personalized nutrition and fitness recommendations. Ensures privacy, reliability, and accessibility without internet.',
      tech: ['Kotlin', 'Jetpack Compose', 'Room Database', 'SQLite', 'Hilt', 'MVVM'],
      liveUrl: null,
      githubUrl: null,
      images: ['/Portfolio/img/F.jpg', '/Portfolio/img/L.jpg', '/Portfolio/img/d.jpg', '/Portfolio/img/m1.jpg']
    },
    {
      id: 8,
      title: 'React Blog Website',
      category: 'part-time',
      subtitle: 'Web Application (Vite)',
      role: 'Lead Developer',
      description: 'Developed a responsive blog application using React and Vite with authentication and database integration through Supabase.',
      tech: ['React', 'Vite', 'TypeScript', 'Node.js', 'Supabase', 'Postman', 'Vercel'],
      liveUrl: null,
      githubUrl: null
    },
    {
      id: 9,
      title: 'Custom Delivery App',
      category: 'part-time',
      subtitle: 'Android Mobile Application',
      role: 'Lead Android Developer',
      description: 'Developed an offline delivery management application with user-friendly interfaces, Room Database integration, and optimized delivery workflow.',
      tech: ['Kotlin', 'Android Studio', 'XML', 'Room Database', 'Hilt', 'MVVM'],
      liveUrl: null,
      githubUrl: null
    },
    {
      id: 10,
      title: 'Cognitive Development Game',
      category: 'part-time',
      subtitle: 'Web Game Application',
      role: 'Lead Developer',
      description: 'Developed a web-based educational game for a university client with interactive gameplay, progress tracking, and responsive frontend.',
      tech: ['PHP', 'HTML', 'CSS', 'JavaScript'],
      liveUrl: null,
      githubUrl: null
    }
  ],

  skills: {
    categories: [
      {
        name: 'Programming',
        icon: '{ }',
        items: ['Java', 'Kotlin', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'C/C++', 'C#']
      },
      {
        name: 'Mobile Development',
        icon: '📱',
        items: ['Android', 'Jetpack Compose', 'MVVM', 'Material Design', 'Room Database']
      },
      {
        name: 'Web Development',
        icon: '🌐',
        items: ['HTML5', 'CSS3', 'React', 'Next.js', 'Node.js', '.NET']
      },
      {
        name: 'Database & Data',
        icon: '🗄️',
        items: ['SQL', 'Microsoft SQL Server', 'MySQL', 'MariaDB', 'Oracle', 'SQLite', 'ETL', 'SSIS', 'Database Design']
      },
      {
        name: 'IT Support & ITSM',
        icon: '🛠️',
        items: ['Technical Support', 'Incident Management', 'Service Desk', 'ServiceDesk Plus', 'ITSM', 'Jira', 'SLA Management', 'Application Support']
      },
      {
        name: 'API & Integration',
        icon: '🔗',
        items: ['REST APIs', 'Postman', 'Retrofit', 'OkHttp', 'Gson']
      },
      {
        name: 'AI',
        icon: '🤖',
        items: ['OpenAI API', 'Google Gemini API', 'AI Integration', 'Codex', 'Claude']
      },
      {
        name: 'Tools',
        icon: '⚙️',
        items: ['Android Studio', 'Visual Studio', 'Git', 'GitHub', 'phpMyAdmin', 'Excel', 'Power BI', 'Antigravity']
      }
    ],
    professional: [
      'Technical Support & Application Support',
      'Incident & Service Request Management',
      'Service Desk Operations (ITSM)',
      'SLA & End-of-Day Reporting',
      'Technical Troubleshooting & Root Cause Analysis',
      'SQL Query Optimization & Database Management',
      'Data Validation & Data Integrity',
      'Dashboard Development & Data Visualization',
      'REST API Integration & API Testing',
      'Mobile Application Development',
      'AI Integration (OpenAI & Google Gemini)',
      'Problem Solving & Analytical Thinking',
      'Customer Service & Client Support',
      'Cross-Functional Team Collaboration',
      'Technical Documentation',
      'Agile Development Practices',
      'User Acceptance Testing (UAT) & Release Support',
      'Communication & Stakeholder Management',
      'Time Management & Task Prioritization',
      'Adaptability & Continuous Learning',
      'Attention to Detail'
    ]
  },

  education: [
    {
      institution: 'Our Lady of Fatima University – Laguna Campus',
      degree: 'Bachelor of Science in Computer Science',
      period: 'June 2021 – July 2025',
      achievement: "Dean's Lister"
    },
    {
      institution: 'Saint Benilde International School Inc.',
      location: 'Calamba City, Laguna',
      period: 'July 2014 – March 2021',
      achievement: null
    }
  ],

  certifications: {
    2026: [
      'Full-Stack Observability Philippines 2026',
      'FSO Workshop Site 24x7',
      'Operational Manager',
      'Application Manager',
      'BigQuery and Data Studio Training Workshop',
      'Introduction to React JS',
      'Front-End Web Development with React',
      'Information Technology Infrastructure Library (ITIL)',
      'Introduction to Power BI',
      'SQL for Data Analysis',
      'SQL Performance Tuning and Query Optimization',
      'Database Design and Normalization Fundamentals'
    ],
    2025: [
      '2nd Regional Research Conference – Laguna University (Lead Programmer & Presenter)',
      'SQL Server for Data Analysis',
      'Leveraging AI in Predictive Analytics, Automation, and Data Management',
      'EU AI Act – Fundamentals of Laws on Artificial Intelligence',
      'Blockchain as a Service Using AWS',
      'Machine Learning in Python Environment',
      'Database DML Statements and SQL Server Administration',
      'SQL Server 2014: Security Fundamentals'
    ],
    2024: [
      'DICT – Principles of Web Development',
      'DICT – Introduction to HTML',
      'DICT – Software Engineering',
      'DICT – Android Studio Application Development',
      'DICT – HTML & CSS Website Design',
      'DICT – Android UI Building Blocks',
      'DICT – Android Fragments',
      'The Cutting Edge: Trends Shaping the Future of Computing'
    ]
  },

  dashboard: {
    metrics: [
      { label: 'Total Tickets', value: '2,847', change: '+12%', icon: '📋' },
      { label: 'Open Tickets', value: '142', change: '-8%', icon: '📂' },
      { label: 'Pending', value: '38', change: '-15%', icon: '⏳' },
      { label: 'SLA Compliance', value: '96.4%', change: '+2.1%', icon: '✅' }
    ],
    categories: [
      { name: 'Application Error', count: 312, color: '#22c55e' },
      { name: 'User Access', count: 245, color: '#3b82f6' },
      { name: 'Data Validation', count: 198, color: '#8b5cf6' },
      { name: 'API Integration', count: 156, color: '#f59e0b' },
      { name: 'Account Issues', count: 134, color: '#ef4444' },
      { name: 'System Config', count: 89, color: '#06b6d4' }
    ],
    resolutionProgress: [
      { label: 'Resolved', pct: 87 },
      { label: 'In Progress', pct: 9 },
      { label: 'Escalated', pct: 4 }
    ],
    ticketAging: [
      { range: '0-24h', count: 89 },
      { range: '1-3d', count: 34 },
      { range: '3-7d', count: 12 },
      { range: '7d+', count: 7 }
    ]
  },

  contact: {
    email: 'cirepaulcruz21@gmail.com',
    phone: '09074412687',
    linkedin: 'linkedin.com/in/cirepaulcruz',
    linkedinUrl: 'https://linkedin.com/in/cirepaulcruz',
    github: 'cirehpaul',
    githubUrl: 'https://github.com/cirehpaul',
    portfolio: 'cirehpaul.github.io/Portfolio',
    portfolioUrl: 'https://cirehpaul.github.io/Portfolio'
  },

  footer: {
    copyright: '© 2026 Cire Paul Cruz'
  }
}

export default content
