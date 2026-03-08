// src/data/skills.js
export const Skills = [
  { 
    name: "React", 
    level: 90,
    description: "Hooks, Context, Redux, Next.js"
  },
  { 
    name: "MongoDB", 
    level: 90,
    description: "Aggregation, Indexing, Mongoose"
  },
  { 
    name: "Tailwind CSS", 
    level: 85,
    description: "Custom themes, animations"
  },
  { 
    name: "Node.js", 
    level: 85,
    description: "Express, REST APIs, JWT"
  },
  { 
    name: "Express.js", 
    level: 85,
    description: "Middleware, Routing, Error handling"
  },
  { 
    name: "JavaScript", 
    level: 85,
    description: "ES6+, Async/Await, Promises"
  },
  // { 
  //   name: "Python", 
  //   level: 80,
  //   description: "Django, Flask, Data structures"
  // },
  { 
    name: "Next.js", 
    level: 72,
    description: "SSR, SSG, API routes"
  },
  // { 
  //   name: "Java", 
  //   level: 70,
  //   description: "OOP, Spring Boot basics"
  // },
];

export const Education = [
  {
    title: "Diploma in Computer Science",
    dept: "Department: CST",
    institute: "Bangladesh Sweden Polytechnic Institute",
    result: "CGPA: 3.50",
    year: "2020 - 2024"
  },
  {
    title: "Secondary School Certificate",
    dept: "Department: Computer",
    institute: "Palong Model High School & College",
    result: "GPA: 5.00",
    year: "2018 - 2020"
  },
];

export const Languages = [
  { 
    name: "Bangla", 
    level: "Native",
    fluency: "100%"
  },
  { 
    name: "English", 
    level: "Intermediate",
    fluency: "50%"
  },
  // { 
  //   name: "German", 
  //   level: "Basic",
  //   fluency: "30%"
  // },
  { 
    name: "Hindi", 
    level: "Intermediate",
    fluency: "60%"
  },
];

// Additional skills data if needed
export const SoftSkills = [
  "Problem Solving",
  "Team Collaboration",
  "Communication",
  "Time Management",
  "Adaptability",
  "Critical Thinking"
];

export const Certifications = [
  {
    name: "Meta Frontend Developer",
    issuer: "Coursera",
    year: "2023"
  },
  {
    name: "MongoDB University",
    issuer: "MongoDB",
    year: "2023"
  },
  {
    name: "JavaScript Algorithms",
    issuer: "freeCodeCamp",
    year: "2022"
  }
];

// Export all data together
const allSkills = {
  Skills,
  Education,
  Languages,
  SoftSkills,
  Certifications
};

export default allSkills;