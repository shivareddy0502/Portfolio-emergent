// Mock data for Shivakumar Reddy's Portfolio

export const personalInfo = {
  name: "Shivakumar Reddy Marepally",
  title: "Senior Full Stack Engineer",
  email: "shivareddy0502@gmail.com",
  phone: "9963178100",
  location: "Hyderabad, India",
  linkedin: "linkedin.com/in/shiva-reddy-985b6b124",
  summary: "Experienced Software Engineer with a demonstrated history of working in the information technology and services industry. Skilled in React js, node js, java script, express js. Strong engineering professional with a Bachelor of Technology (BTech) focused in Computer Science from Mahatma Gandhi Institute of Technology."
};

export const skills = [
  { name: "React JS", level: 95, category: "Frontend" },
  { name: "Node.js", level: 90, category: "Backend" },
  { name: "JavaScript", level: 95, category: "Programming" },
  { name: "Express JS", level: 88, category: "Backend" },
  { name: "MongoDB", level: 85, category: "Database" },
  { name: "Next.js", level: 80, category: "Frontend" },
  { name: "TypeScript", level: 78, category: "Programming" },
  { name: "Redux", level: 75, category: "Frontend" },
  { name: "MySQL", level: 82, category: "Database" },
  { name: "Java", level: 70, category: "Programming" },
  { name: "React Native", level: 75, category: "Mobile" },
  { name: "HTML5/CSS3", level: 90, category: "Frontend" },
  { name: "jQuery", level: 85, category: "Frontend" },
  { name: "Linux", level: 80, category: "DevOps" },
  { name: "Big Query", level: 65, category: "Database" }
];

export const workExperience = [
  {
    id: 1,
    title: "Junior Technician",
    company: "IIT Hyderabad",
    period: "03/2024 - Present",
    location: "Hyderabad, India",
    achievements: [
      "Maintaining the Research Labs",
      "Building and Maintaining Website, Tools which are useful to CSE Dept",
      "Maintaining the servers in the Data Center"
    ],
    current: true
  },
  {
    id: 2,
    title: "Senior Full Stack Software Engineer",
    company: "Tabsquare PTE ltd",
    period: "04/2022 - 03/2024",
    location: "Singapore",
    achievements: [
      "Integration of updated Payment gateways",
      "Migration of PHP code to Node JS",
      "Production Issue fixes",
      "Developing new product from scratch"
    ],
    technologies: ["React js", "Javascript", "Node js"],
    current: false
  },
  {
    id: 3,
    title: "Application Developer",
    company: "Cognizant Technology Solution",
    period: "03/2021 - 04/2022",
    location: "Hyderabad",
    achievements: [
      "Creating React & Next Js based Components which are required"
    ],
    technologies: ["React Js", "Node Js", "Java Script"]
  },
  {
    id: 4,
    title: "Application Developer",
    company: "Spoors Technology Solutions India Pvt. Ltd.",
    period: "05/2017 - 11/2020",
    location: "Hyderabad, India",
    achievements: [
      "Analysis of Business Requirement Document (BRD) and technical discussion over the challenges and development approach",
      "Responsible for programming secure, efficient and reliable business logic",
      "Responsible for building efficient and tuned sql queries",
      "Resolving all vulnerabilities identified and enhancements reported by QA team",
      "Followed Agile and scrum methodology in software development",
      "Worked closely with software development and testing team members to design and develop robust solutions"
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "TabSquare Payments",
    period: "04/2022 - Present",
    description: "A F&B product which enables Ordering Via Web by scanning QR code and ordering from Kiosk, integrating into other F&B Products and accepting different types of payments.",
    achievements: [
      "Integrated the updated payment API",
      "Enabled seamless QR code ordering experience",
      "Integrated multiple payment gateways"
    ],
    technologies: ["EJS", "Javascript", "Node js"],
    category: "Payment Systems",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmR8ZW58MHx8fHwxNzU4MzcwNjQzfDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 2,
    title: "Primex",
    period: "03/2021 - 04/2022",
    description: "Used to create Solution, Products and Bundles for Verizon telecommunications company.",
    achievements: [
      "Created comprehensive solution architecture",
      "Developed product bundling system",
      "Implemented efficient product management"
    ],
    technologies: ["React Js", "Node Js"],
    category: "Enterprise Solutions",
    image: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxkYXNoYm9hcmR8ZW58MHx8fHwxNzU4MzcwNjQzfDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 3,
    title: "SLATE (Mahindra Finance)",
    period: "03/2019 - 11/2020",
    description: "SLATE is both mobile and web application primarily focused on loan application processing for new customers and top-up loans for existing customers.",
    achievements: [
      "Developed client-server architecture",
      "Implemented receipt generation system",
      "Integrated with MF destination server via ESB RESTful services"
    ],
    technologies: ["React", "Node", "Express", "MongoDB", "Java", "MySQL"],
    category: "Financial Applications",
    image: "https://images.unsplash.com/photo-1649451844931-57e22fc82de3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudCUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTgzNzA2Mzd8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 4,
    title: "Collections (L&T Finance)",
    period: "05/2018 - 03/2019",
    description: "Collections is both Mobile and Web Application primarily focused on Receipting for existing Loan Contracts.",
    achievements: [
      "Developed mobile and web receipting system",
      "Integrated with LTF destination server via RESTful services",
      "Implemented efficient loan contract management"
    ],
    technologies: ["React", "Node", "Express", "MongoDB", "Java", "MySQL"],
    category: "Financial Applications",
    image: "https://images.unsplash.com/photo-1669023414166-a4cc7c0fe1f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudCUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTgzNzA2Mzd8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 5,
    title: "EFFORT Platform",
    period: "05/2017 - 03/2019",
    description: "A Code-Free Activity & Workflow Management Software. Capture Presence/Attendance details, Assign Activities or Workflows to field employees.",
    achievements: [
      "Built code-free workflow management system",
      "Implemented attendance tracking system",
      "Served major clients including PhonePay, Siemens, ATOS, go-mmt, Xerox"
    ],
    technologies: ["Java", "Spring", "JavaScript", "jQuery", "MySQL"],
    category: "Workflow Management",
    image: "https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudCUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTgzNzA2Mzd8MA&ixlib=rb-4.1.0&q=85"
  }
];

export const education = {
  degree: "Bachelor of Technology",
  field: "Computer Science",
  institution: "Mahatma Gandhi Institute of Technology",
  period: "06/2014 - 05/2017",
  location: "Hyderabad, India"
};

export const projectCategories = [
  "All Projects",
  "Payment Systems", 
  "Financial Applications",
  "Enterprise Solutions",
  "Workflow Management"
];

// Mock contact form submission
export const submitContactForm = async (formData) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Contact form submitted:', formData);
      resolve({ success: true, message: 'Message sent successfully!' });
    }, 1000);
  });
};