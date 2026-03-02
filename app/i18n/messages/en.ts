const en = {
  language: {
    label: 'Language',
    en: 'English',
    de: 'Deutsch',
  },
  nav: {
    information: 'Information',
    writing: 'Writing',
    contact: 'Contact',
  },
  footer: {
    copyright: '© 2020 - 2025 / Satwik Varma',
    github: 'GitHub',
  },
  home: {
    headline: "Hello, I’m Satwik Varma.",
    subheadline: 'A Web and Data Science Student in Germany.',
    intro:
      'Driven by data, I want to build solutions that matter. I’ve worked on a wide range of projects - some I’ve contributed to, others I’ve led. Now, as I pursue a Masters, I’m looking to translate my learning into real world impact.',
    moreInfo: 'More Information',
    personalProjects: 'Personal Projects',
    projectsIntro: "Below is a selection of projects that I've worked on.",
    moreProjects: 'More Projects',
  },
  info: {
    title: 'Information',
    p1:
      "Hey, I’m Satwik Varma Mudunuri, a Computer & Data Science graduate from India, currently pursuing my Master’s in Germany. I enjoy building technology that solves real-world problems, and I’m constantly pushing myself to learn, adapt, and grow along the way.",
    p2:
      'During my time at Malla Reddy University, I served as the founding President of the Technical Club, where I organized and led 30+ technical events, including 9 national-level programs with an 86% participation rate. Leading diverse teams taught me how to take ownership, deliver results, and continuously upskill.',
    p3:
      'I’ve worked on projects ranging from a real-time online bidding platform to a business intelligence dashboard that helps organizations identify sales trends and make data-driven decisions. Alongside this, I freelanced with an education group, supporting them in building and launching their online presence.',
    p4:
      'Professionally, I’ve gained industry experience as a Cloud Operations Intern at Vsource Fintech, where I worked with cloud infrastructure, deployment workflows, and operational support to ensure reliable and scalable systems. I also worked as a Data Analyst at Quadrantech Pvt. Ltd., where I analyzed datasets, built insights-driven reports, and supported business teams in making informed decisions using data.',
    p5:
      "I’m pumped for Werkstudent roles in Germany to gain experience and contribute to cool projects. Got something for me? feel free to reach out to me here:",
    downloadResume: 'Download resume →',
  },
  writing: {
  title:
    "Engineering My Developer Portfolio with Next.js: Architecture, Challenges, and Deployment",

  p1:
    "As a Web & Data Science student, I wanted a portfolio that was more than a static showcase of projects. My goal was to build a production-ready application that reflects modern frontend architecture, performance considerations, and deployment workflows.",

  p2:
    "Instead of treating it as a simple personal website, I approached it as an engineering project. This article breaks down the technical decisions, architecture, and challenges behind building and deploying my portfolio using Next.js.",

  h_stack: "Technology Stack and Rationale",

  p3:
    "The portfolio was built using Next.js, React, modern utility-first CSS styling, and deployed via Vercel.",

  p4:
    "I chose Next.js for its file-based routing, built-in optimizations, and seamless production deployment experience.",

  h_arch: "Application Architecture",

  p5:
    "I structured the application using modular, reusable components such as Navbar, Hero, Projects, Writing, and Contact sections.",

  p6:
    "Maintaining a predictable folder structure helped keep the project scalable and easy to debug.",

  h_perf: "Performance Considerations",

  p7:
    "I minimized unnecessary dependencies and relied on automatic code splitting for optimized performance.",

  h_challenges: "Development Challenges",

  p8:
    "During development, I encountered a lock file error that prevented the dev server from starting.",

  p9:
    "This reinforced an important lesson: debugging is not separate from development — it is development.",

  h_deploy: "Deployment Workflow",

  p10:
    "The project was deployed using Vercel with Git integration and automated builds.",

  p11:
    "Shipping the project publicly changed my mindset toward building production-ready systems.",

  h_takeaways: "Key Takeaways",

  p12:
    "This project strengthened my understanding of React architecture, framework-level optimization, and deployment workflows.",

  p13:
    "As I continue growing as a developer, this portfolio will evolve with deeper technical writing and more advanced frontend optimizations."
},
  contact: {
    title: 'Contact',
    subtitle:
      'If you’d like to get in touch, you can reach me using the following methods.',
  },
} as const;

export default en;
