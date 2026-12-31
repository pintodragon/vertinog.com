export interface EducationItem {
  institution: string;
  degree: string;
  year: string;
  details: string;
}

export const educationItems: EducationItem[] = [
  {
    institution: 'SUNY Polytechnic Institute',
    degree: 'Master of Science in Computer Science',
    year: 'Completed 2012',
    details:
      'Focused on advanced topics in distributed systems, cloud computing, and scalable system architecture.',
  },
  {
    institution: 'SUNY Polytechnic Institute',
    degree: 'Bachelor of Science in Computer Science',
    year: 'Completed 2005',
    details:
      'A rigorous foundation in core computer science principles, including algorithms and data structures.',
  },
];
