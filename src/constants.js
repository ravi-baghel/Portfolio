// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';

import bootstrapLogo from './assets/tech_logo/bootstrap.png';
// import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
// import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
// import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';



// Education Section Logo's

import soulogo from './assets/education_logo/soulogo.webp';
import vvtlogo from './assets/education_logo/vvtlogo.png';

// Project Section Logo's

import gg from './assets/work_logo/gameguard.jpg';
import adblocker from './assets/work_logo/adblocker.jpg'



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
      
      // { name: 'Angular', logo: angularLogo },
      // { name: 'Redux', logo: reduxLogo },
      // { name: 'Next JS', logo: nextjsLogo },      
      // { name: 'GSAP', logo: gsapLogo },
      // { name: 'SASS', logo: sassLogo },
      // { name: 'Material UI', logo: materialuiLogo },
      // { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      // { name: 'Firebase', logo: firebaseLogo },
      // { name: 'PostgreSQL', logo: postgreLogo },
      // { name: 'Springboot', logo: springbootLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'Python', logo: pythonLogo },
      // { name: 'C-Sharp', logo: csharpLogo },
      // { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
      // { name: 'Postman', logo: postmanLogo },
      // { name: 'Compass', logo: mcLogo },
     
    ],
  },
];

 
  
  export const education = [
    {
      id: 0,
      img: soulogo,
      school: "Silver Oak University",
      date: "Sept 2022 - June 2026",
      grade: "85%",
      desc: "I am pursuing my Bachelor's degree in Computer Science and Engineering (B.Tech  CSE), where I am building a strong foundation in core computing concepts and modern technologies. My academic journey has exposed me to subjects such as Data Structures and Algorithms, Object-Oriented Programming, Operating Systems, Computer Networks, Database Management Systems, and Web Development. Alongside theoretical learning, I have worked on practical projects that focus on real-world problem solving, application development, and performance optimization, helping me bridge the gap between classroom knowledge and industry requirements.",            
      degree: "Bachelor of Technology - BTech (Computer Science & Engineering)",
    },
    {
      id: 1,
      img: vvtlogo,
      school: "V. V. Tomar Hindi Higher Secondary School",
      date: "Apr 2021 - March 2022",
      grade: "78%",
      desc: "I completed my class 12 education from V.V.Tomar Hindi Higher Secondary School, under the Gujarat state board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "GSHSEB(XII) - PCM with Computer Science",
    },
    {
      id: 2,
      img: vvtlogo,
      school: "V. V. Tomar Hindi Higher Secondary School",
      date: "Apr 2019 - March 2020",
      grade: "87.5%",
      desc: "I completed my class 10 education from V.V.Tomar school, under the Gujarat  board, where I studied Science with Computer.",
      degree: "GSHSEB(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GameGuard",
      description:
        "GameGuard is a gamified web-based educational platform developed to spread awareness about anti-doping regulations among young athletes. The application is built using modern frontend technologies with a focus on performance, scalability, and user engagement. The platform features modular educational content rendered dynamically using structured data, interactive quizzes, and mini-games to reinforce learning outcomes. State management is used to track user progress, scores, and completion status across modules. Responsive UI components ensure seamless usability across devices, while reusable components improve maintainability and scalability of the codebase.",
      image: gg,
      tags: ["JavaScript", "React JS", "APIs", "Socket.IO", "Firebase"],
      github: "https://github.com/ravi-baghel/sih-final/tree/main",
      webapp: "https://gameguard-4842d.web.app/",
    },
    {
      id: 1,
      title: "Ad Blocker Chrome Extension",
      description:
        "Designed and developed a lightweight Chrome extension using JavaScript to detect and block unwanted ads on web pages Utilized background scripts and Chrome WebRequest APIs to intercept and block ad-related network requests in real-time.Tested the extension across multiple websites to ensure compatibility and efficient ad blocking.",
      image: adblocker,
      tags: ["JavaScript"],
      github: "https://github.com/ravi-baghel/AdBlocker",
      webapp: "https://github.com/ravi-baghel/AdBlocker",
    },
    
 ];  