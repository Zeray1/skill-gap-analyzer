import { JobRole } from '../types';

export const JOB_ROLES: JobRole[] = [
  {
    id: 'frontend-dev',
    title: 'Senior Frontend Engineer',
    description: 'Developing high-performance React applications with TypeScript and Tailwind CSS.',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'State Management', 'Testing'],
    preferredSkills: ['Next.js', 'GraphQL', 'Framer Motion']
  },
  {
    id: 'backend-dev',
    title: 'Node.js Backend Developer',
    description: 'Building scalable microservices using Node.js, PostgreSQL, and Redis.',
    requiredSkills: ['Node.js', 'PostgreSQL', 'REST APIs', 'Docker', 'AWS'],
    preferredSkills: ['TypeScript', 'Kubernetes', 'Redis']
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Analyzing large datasets and building machine learning models using Python.',
    requiredSkills: ['Python', 'SQL', 'Machine Learning', 'Statistics', 'Pandas'],
    preferredSkills: ['PyTorch', 'TensorFlow', 'Data Visualization']
  }
];

export const SKILL_KEYWORDS = [
  'React', 'Vue', 'Angular', 'TypeScript', 'JavaScript', 'Python', 'Java', 'Node.js',
  'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Kubernetes', 'Tailwind CSS', 'CSS', 'HTML',
  'SQL', 'Machine Learning', 'Git', 'Redux', 'GraphQL', 'Rest API', 'CI/CD', 'Testing',
  'Project Management', 'Agile', 'Communication', 'Teamwork', 'Problem Solving'
];