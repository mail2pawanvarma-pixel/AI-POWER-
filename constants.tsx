
import { ResumeData } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '+1 (555) 000-0000',
    location: 'San Francisco, CA',
    website: 'janedoe.com',
    linkedin: 'linkedin.com/in/janedoe',
    summary: 'Strategic Marketing Leader with 8+ years of experience in driving high-impact digital campaigns and brand growth. Proven track record in scaling cross-functional teams and optimizing ROI through data-driven decisions.',
  },
  experiences: [
    {
      id: '1',
      company: 'TechGrowth Inc.',
      role: 'Senior Marketing Manager',
      location: 'New York, NY',
      startDate: '2020-01',
      endDate: '',
      current: true,
      description: '• Managed $2M monthly ad spend across multiple channels.\n• Increased organic traffic by 45% through targeted SEO strategies.\n• Led a team of 10 creative professionals.',
    }
  ],
  education: [
    {
      id: 'e1',
      institution: 'University of California, Berkeley',
      degree: 'B.S. in Business Administration',
      location: 'Berkeley, CA',
      startDate: '2012-09',
      endDate: '2016-05',
    }
  ],
  skills: [
    { id: 's1', name: 'Digital Strategy', level: 'Expert' },
    { id: 's2', name: 'SEO/SEM', level: 'Advanced' },
    { id: 's3', name: 'Data Analysis', level: 'Advanced' }
  ],
  projects: []
};
