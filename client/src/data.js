// Everything here comes from your CV. Edit freely. Empty social URLs are hidden automatically.
export const profile = {
  name: 'Anas Shahzad',
  title: 'MERN Stack Developer',
  location: 'Sahiwal, Punjab, Pakistan',
  email: 'anasshahzad590@gmail.com',
  bio: 'MERN Stack Developer with 1+ year of professional experience at Tech Axe, following internships at Tech Axe and Desired Technologies. I build responsive web interfaces, integrate REST APIs, connect databases and maintain full-stack applications.',
  socials: { GitHub: '', LinkedIn: '', Instagram: '' }, // paste your URLs
};

export const skills = [
  { group: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { group: 'Database & Tools', items: ['MongoDB', 'Git', 'GitHub'] },
  { group: 'Also', items: ['Responsive UI', 'Vibe Coding', 'PHP', 'Laravel'] },
];

export const projects = [
  {
    title: 'Restaurant Management System',
    category: 'Full-stack · MERN',
    description: 'Full-stack restaurant management project.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    live: 'https://rms-front.techxdeveloper.com/MainMenu',
    code: '',
  },
  // Add real projects below. Placeholder entries are marked and shown dimmed.
  { title: 'Your next project', category: 'Placeholder', description: 'Add a real project in src/data.js.', tech: [], live: '', code: '', placeholder: true },
];

export const timeline = [
  { when: '2024 – 2028', what: 'Bachelor of Computer Science', where: 'Virtual University', type: 'Education' },
  { when: '1+ year', what: 'MERN Stack Developer', where: 'Tech Axe · Sahiwal', type: 'Work', points: ['Built and maintained responsive web application features using React.js and modern CSS frameworks.', 'Contributed to backend features, REST API integration and MongoDB connectivity.'] },
  { when: '3 months', what: 'MERN Stack Developer Intern', where: 'Tech Axe', type: 'Work', points: ['Completed the internship before progressing to a full-time role.'] },
  { when: '4 months', what: 'Full-Stack Developer Intern', where: 'Desired Technologies', type: 'Work', points: ['Full-stack development internship using PHP and Laravel.'] },
  { when: '2022 – 2024', what: 'FSc Pre-Medical', where: 'Govt. Post Graduate College, Sahiwal', type: 'Education' },
];

export const services = [
  { title: 'Full-stack web apps', text: 'End-to-end MERN applications.', caps: ['React UI', 'Express APIs', 'MongoDB'] },
  { title: 'Responsive interfaces', text: 'Clean UIs that work on every screen.', caps: ['Tailwind', 'SCSS', 'Bootstrap'] },
  { title: 'API integration', text: 'Connecting frontends, services and databases.', caps: ['REST', 'Node.js', 'Git/GitHub'] },
];
