// All portfolio content lives here. Edit this file to update the site.
// Only add information that is accurate. Leave links as null until they exist.

export const profile = {
  name: 'Jyoti Nagesh Jadhav',
  nameParts: ['Jyoti', 'Nagesh', 'Jadhav'],
  role: 'Software Developer',
  email: 'jyotijadhav0192@gmail.com',
  github: 'https://github.com/jyotii05',
  linkedin: 'https://www.linkedin.com/in/jyotii-jadhav',
  instagram: 'https://www.instagram.com/_jyotiijadhav/',
  photo: '/images/profile.jpg',
  resume: '/resume/Jyoti-Jadhav-Resume.pdf',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "I'm a Software Developer with hands-on experience in Python development, web development, machine learning, UI/UX, databases and digital content creation.",
    'I enjoy building practical digital solutions and working across both technical and creative areas, from production code and database-backed applications to interface design and video.',
  ],
  facts: [
    { label: 'Currently', value: 'Software Developer Intern, SNSS Global Services' },
    { label: 'Degree', value: 'B.Sc. Information Technology, Mumbai University' },
    { label: 'Focus', value: 'Python, SQL & analytical thinking' },
  ],
  timeline: [
    { year: '2023', title: 'B.Sc. Information Technology begins', place: 'Thakur College of Science and Commerce' },
    { year: '2025', title: 'UI/UX Developer Internship', place: 'Aurify' },
    { year: '2026', title: 'B.Sc. Information Technology completed', place: 'Mumbai University' },
    { year: '2026', title: 'Software Developer Intern', place: 'SNSS Global Services' },
  ],
}

export const skillGroups = [
  { title: 'Programming', icon: 'code', items: ['Python', 'Java', 'C++', 'SQL', 'JavaScript'] },
  {
    title: 'Web & Database',
    icon: 'database',
    items: ['HTML5', 'CSS3', 'ASP.NET', 'MySQL', 'Database Design', 'SQL Queries'],
  },
  {
    title: 'AI / Machine Learning',
    icon: 'spark',
    items: ['Machine Learning', 'NLP', 'Logistic Regression', 'PassiveAggressiveClassifier', 'OpenCV', 'TensorFlow'],
  },
  { title: 'Tools', icon: 'tool', items: ['GitHub', 'VS Code', 'Visual Studio', 'Jupyter Notebook', 'MS Office'] },
  {
    title: 'Digital & Creative',
    icon: 'camera',
    items: ['SEO', 'Video Editing', 'Photography', 'Videography', 'Content Creation', 'Social Media Marketing'],
  },
  {
    title: 'Prompt Engineering',
    icon: 'prompt',
    items: ['Advanced Prompt Engineering', 'ChatGPT', 'AI-assisted content'],
  },
]

export const experience = [
  {
    role: 'Software Developer Intern',
    company: 'SNSS Global Services Pvt. Ltd.',
    period: 'June 2026 – Present',
    current: true,
    summary: 'Working across both development and creative content tasks.',
    groups: [
      {
        label: 'Engineering',
        points: [
          'Develop and maintain live production software applications using Python.',
          'Contribute directly to production codebases.',
          'Implement features and debug existing issues.',
          'Work on performance and reliability improvements.',
          "Worked on the company's quiz application.",
        ],
      },
      {
        label: 'Web & Creative',
        points: [
          'Redesigned the company website from scratch.',
          'Worked on SEO/GEO improvements for the website.',
          'Created and edited AI-generated training module videos for staff.',
        ],
      },
    ],
  },
  {
    role: 'UI/UX Developer Intern',
    company: 'Aurify',
    period: 'October 2025 – November 2025',
    current: false,
    groups: [
      {
        label: 'Design',
        points: [
          'Designed and improved user interfaces.',
          'Improved usability and visual consistency.',
          'Refined navigation and interaction patterns.',
          'Collaborated with team members to implement design improvements.',
        ],
      },
    ],
  },
]

// `details` is the longer overview shown in the case-study popup. Optional per-project `role` and `outcome` render in the case-study card when present.
// `image` is the screenshot shown behind the window shutters (4:3). Without one, a camera view is drawn.
// Add real URLs to `github` / `live` when available. Buttons only render when a link exists.
export const projects = [
  {
    title: 'AI Fake News Detection System',
    details:
      "A web application that takes the text of a news article, cleans and vectorises it, then runs it through a trained classifier (Logistic Regression and a PassiveAggressiveClassifier) to label it real or fake. The model reaches 88% classification accuracy, and a real-time web interface lets anyone paste an article and see the result in the browser.",
    image: '/images/projects/fake-news.webp',
    tech: ['Python', 'Machine Learning', 'NLP'],
    description:
      'A web application that classifies news articles as real or fake using Natural Language Processing.',
    highlights: [
      'Logistic Regression',
      'PassiveAggressiveClassifier',
      '88% classification accuracy',
      'Data preprocessing',
      'Text vectorisation',
      'Model inference',
      'Real-time web interface',
    ],
    outcome: '88% classification accuracy',
    github: null,
    live: 'https://fake-news-green.vercel.app',
  },
  {
    title: 'AI Weapons Detection System',
    details:
      "A computer-vision project that reads frames from a laptop camera, processes them with OpenCV and passes them through a TensorFlow model to flag weapons in real time. Much of the work went into keeping detection fast enough for a live feed through model performance optimisation.",
    placeholder: { icon: 'camera', label: 'Real-time camera detection' },
    tech: ['Python', 'OpenCV', 'TensorFlow'],
    description:
      'A real-time object detection system designed to identify weapons through a laptop camera feed.',
    highlights: [
      'OpenCV frame processing',
      'TensorFlow',
      'Computer vision',
      'Real-time detection',
      'Model performance optimisation',
    ],
    github: null,
    live: null,
  },
  {
    title: 'Student Attendance Management System',
    details:
      "A database-integrated system for recording, managing and reporting student attendance. Students, courses and attendance records live in a normalised MySQL database, with full create, read, update and delete operations behind the interface. It was built as a team project.",
    image: '/images/projects/attendance.webp',
    tech: ['PHP / Java / Python', 'MySQL'],
    description:
      'A database-integrated attendance management system for recording, managing and reporting student attendance.',
    highlights: [
      'Normalised MySQL database',
      'Students',
      'Courses',
      'Attendance records',
      'CRUD / database operations',
      'Team-based development',
    ],
    role: 'Team project',
    github: null,
    live: 'https://student-attendence-management-sys.vercel.app',
  },
  {
    title: 'Hospital Management System',
    details:
      "A desktop application written in Java that manages core hospital operations: patient records, doctor scheduling and billing. Everything is stored in a relational MySQL database with CRUD operations, behind a structured user interface.",
    image: '/images/projects/hospital.webp',
    tech: ['Java', 'MySQL'],
    description: 'A desktop application designed to manage core hospital operations.',
    highlights: [
      'Patient records',
      'Doctor scheduling',
      'Billing',
      'MySQL relational database',
      'CRUD operations',
      'Structured user interface',
    ],
    github: null,
    live: 'https://hospital-manage-sys.vercel.app',
  },
  {
    title: 'SNSS Company Website Redesign',
    details:
      "The SNSS company website, redesigned and built from scratch in React with a focus on modern UI, usability and professional presentation. It is fully responsive, includes SEO and GEO improvements, and is deployed to production.",
    image: '/images/projects/snss.webp',
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    description:
      'Redesigned and developed the SNSS company website from scratch with a focus on modern UI, usability and professional presentation.',
    highlights: [
      'Website redesign',
      'React development',
      'UI/UX improvements',
      'Responsive design',
      'SEO/GEO considerations',
      'Production deployment',
    ],
    role: 'Designer & developer',
    outcome: 'Live production website',
    github: null,
    live: 'https://snss-new-website.vercel.app',
  },
  {
    title: 'MediChain: Medicine Supply Chain Tracking',
    details:
      "A full-stack application that records a medicine's custody from manufacturer to pharmacy, so anyone can scan a QR code and check a pack's recorded journey. A React web app talks to an Express REST API backed by PostgreSQL. Custody events are stored in a hash-chained log, with a Solidity smart contract (built with Hardhat) and role-based access for the people handling each pack.",
    image: '/images/projects/medichain.webp',
    tech: ['React', 'Express', 'PostgreSQL', 'Solidity'],
    description:
      "A full-stack application that records a medicine's custody from manufacturer to pharmacy, so anyone can check a pack's recorded journey with a QR scan.",
    highlights: [
      'React web app',
      'Express REST API',
      'PostgreSQL database',
      'Hash-chained event log',
      'Solidity smart contract',
      'Hardhat toolchain',
      'QR verification',
      'Role-based access',
    ],
    outcome: 'Tamper-evident custody trail, checkable with a QR scan',
    github: 'https://github.com/jyotii05/medichain',
    live: 'https://medichain-pink.vercel.app',
  },
  {
    title: 'Coral Reef Health Monitor',
    details:
      "An MSc IT research prototype that assesses coral health from a photograph. A visitor uploads an underwater image and deep-learning models judge whether the coral looks healthy or bleached, then show which part of the image drove the decision. Each scan's verdict, confidence and the photo's location (rounded to about 1 km, when the photo has one) are saved to the project's research database, and photos themselves are only stored if the user chooses to contribute one.",
    image: '/images/projects/coral-reef.png',
    tech: ['Deep Learning', 'Computer Vision', 'Image Classification'],
    description:
      'A research prototype that uses deep-learning models to tell healthy coral from bleached coral in an underwater photo, and shows which part of the image drove the decision.',
    highlights: [
      'Underwater photo upload',
      'Healthy vs bleached classification',
      'Deep-learning models',
      'Visual explanation of each decision',
      'Verdict and confidence saved per scan',
      'Photo location rounded to about 1 km',
    ],
    outcome: 'Live research prototype for MSc IT',
    live: 'https://coral-reef-health-monitor.vercel.app/',
  },
]

export const education = [
  {
    title: 'B.Sc. Information Technology',
    institution: 'Thakur College of Science and Commerce',
    board: 'Mumbai University',
    period: 'June 2023 – March 2026',
    scoreLabel: 'Average CGPA',
    score: '7 / 10',
  },
  {
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'Thakur College of Science and Commerce',
    board: null,
    period: 'July 2021 – February 2023',
    scoreLabel: 'Percentage',
    score: '80.67%',
  },
]

export const certifications = [
  'Digital Marketing',
  'Advanced Prompt Engineering with ChatGPT',
  'Python Essentials 1',
  'Introduction to Cybersecurity',
  'Recent Trends in Ecological Modelling & Simulation',
  'C++ Programming',
  'Certificate of Extension Work',
]

export const beyondCode = [
  { title: 'Performance', icon: 'dance', items: ['Dance', 'Fashion shows'] },
  { title: 'Sport', icon: 'ball', items: ['Volleyball', 'Cricket'] },
  { title: 'Leadership', icon: 'people', items: ['Event coordination', 'Public relations'] },
  { title: 'Creative', icon: 'camera', items: ['Content creation', 'Photography', 'Videography'] },
]
