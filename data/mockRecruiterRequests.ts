export interface RecruiterRequest {
  id: string;
  companyName: string;
  companyLogo: string;
  recruiterName: string;
  jobTitle: string;
  location: string;
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  salary: string;
  description: string;
  requiredSkills: string[];
  sentDate: string;
  status: 'pending' | 'interested' | 'not-interested';
}

export const mockRecruiterRequests: RecruiterRequest[] = [
  {
    id: '1',
    companyName: 'Leapfrog Technology',
    companyLogo: '/imagee.png',
    recruiterName: 'Ramesh Adhikari',
    jobTitle: 'Senior Full Stack Developer',
    location: 'Kathmandu, Nepal',
    jobType: 'Full-time',
    salary: 'NPR 150k - 250k',
    description: 'We are looking for an experienced Full Stack Developer to join our growing team. You will be working on cutting-edge projects using modern technologies for international clients.',
    requiredSkills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
    sentDate: '2026-01-25',
    status: 'pending',
  },
  {
    id: '2',
    companyName: 'F1Soft International',
    companyLogo: '/image.png',
    recruiterName: 'Sushila Shrestha',
    jobTitle: 'Frontend Developer',
    location: 'Lalitpur, Nepal',
    jobType: 'Full-time',
    salary: 'NPR 100k - 180k',
    description: 'Join our team to build beautiful and responsive user interfaces for Nepal\'s leading fintech solutions. We value creativity and attention to detail.',
    requiredSkills: ['React', 'Next.js', 'TailwindCSS', 'JavaScript'],
    sentDate: '2026-01-24',
    status: 'pending',
  },
  {
    id: '3',
    companyName: 'Verisk Nepal',
    companyLogo: 'https://via.placeholder.com/80?text=VN',
    recruiterName: 'Prakash Karki',
    jobTitle: 'Backend Engineer',
    location: 'Kathmandu, Nepal',
    jobType: 'Full-time',
    salary: 'NPR 120k - 200k',
    description: 'Looking for a backend engineer with strong experience in Node.js and database design. You will work on high-performance APIs for data analytics solutions.',
    requiredSkills: ['Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    sentDate: '2026-01-23',
    status: 'pending',
  },
  {
    id: '4',
    companyName: 'CloudFactory',
    companyLogo: 'https://via.placeholder.com/80?text=CF',
    recruiterName: 'Sunita Tamang',
    jobTitle: 'DevOps Engineer',
    location: 'Kathmandu, Nepal',
    jobType: 'Full-time',
    salary: 'NPR 130k - 220k',
    description: 'We need a DevOps engineer to help scale our cloud infrastructure. Experience with Kubernetes and CI/CD pipelines required. Remote work available.',
    requiredSkills: ['Kubernetes', 'Docker', 'AWS', 'Terraform'],
    sentDate: '2026-01-22',
    status: 'pending',
  },
  {
    id: '5',
    companyName: 'Fusemachines Nepal',
    companyLogo: 'https://via.placeholder.com/80?text=FM',
    recruiterName: 'Bikash Thapa',
    jobTitle: 'Full Stack Developer',
    location: 'Kathmandu, Nepal',
    jobType: 'Full-time',
    salary: 'NPR 110k - 190k',
    description: 'Join a fast-paced AI/ML company where you can make a real impact. We are building the next generation of AI-powered solutions for global markets.',
    requiredSkills: ['React', 'Node.js', 'MongoDB', 'Express'],
    sentDate: '2026-01-21',
    status: 'pending',
  },
];
