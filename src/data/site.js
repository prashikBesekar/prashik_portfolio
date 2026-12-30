export const site = {
  name: "Prashik Besekar",
  role: "B.Tech CSE Graduate | Aspiring Software Developer",
  pitch: "I build web apps with React and Node.js, and deploy them on AWS. Actively looking for entry-level roles.",
  bio: "I completed my B.Tech in Computer Science in 2025 and worked as a freelance web developer. I enjoy building REST APIs and full-stack applications.",
  email: "besekarprashik1@gmail.com",
  phone: "+91 8805146809",
  location: "Maharashtra, India",
  // cgpa: "Add your CGPA", // 
  photo: "https://avatars.githubusercontent.com/u/202647426?v=4",
};

export const socials = {
  LinkedIn: "https://www.linkedin.com/in/prashik-besekar",
  GitHub: "https://github.com/prashikBesekar",
  LeetCode: "https://leetcode.com/u/prashik_besekar/",
  Medium: "https://medium.com/@LearnWithPrashik",
};

export const skills = ["JavaScript", "React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "MySQL", "Python", "AWS", "Nginx", "Linux", "Postman"];

const gh = "https://github.com/prashikBesekar";
export const projects = [
  { title: "Invora", badge: "Full Stack", text: "GST invoice platform for Indian freelancers.", points: ["Recurring billing and reminders", "PDF invoices", "JWT authentication"], tags: ["React", "Node.js", "MongoDB"], image: `${gh}/Invora/raw/main/public/images/invora.jpg`, link: `${gh}/Invora`, demo: "" },
  { title: "Saffron5 Institute", badge: "Freelance, MERN", text: "Full-stack website built on contract.", points: ["Responsive React UI", "REST APIs with MongoDB", "JWT authentication"], tags: ["React", "Express", "MongoDB"], image: `${gh}/saffron5-institue/raw/main/public/images/Saffron5-Institute.png`, link: `${gh}/saffron5-institue`, demo: "" },
  { title: "AWS CI/CD + Nginx", badge: "Cloud & DevOps", text: "Automated deployment to a live AWS EC2 server.", points: ["Auto-deploys on every push using GitHub Actions", "Nginx web server setup on EC2", "Secured with Security Groups and SSH keys"], tags: ["AWS EC2", "Nginx", "GitHub Actions", "Linux"], image: `${gh}/AWS-cicd-nginx-deployment/raw/main/images/AWS%202.png`, link: `${gh}/AWS-cicd-nginx-deployment`, demo: "" },
];

export const timeline = [
  { what: "B.Tech in Computer Science Engineering", where: "RCERT, Chandrapur", when: "2025" },
  { what: "Freelance Web Developer (Contract)", where: "Saffron5 Institute", when: "Dec 2025 - Jun 2026" },
];

export const certificates = [
  "Google Cloud Computing Foundations (2025)",
  "SnowPro Associate: Platform (2024)",
  "AWS Cloud Practitioner course, Udemy (2024)",
];

export const resumes = { "Full stack": "fullstack", Backend: "backend", Frontend: "frontend", Cloud: "cloud" };