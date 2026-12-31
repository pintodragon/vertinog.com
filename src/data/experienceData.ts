export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
}

export const experienceItems: ExperienceItem[] = [
  {
    title: "Software Development Engineer II",
    company: "Amazon AWS",
    duration: "2021 - Present",
    description: "Led development on authentication and authorization using AWS Cognito, IAM, and AWS STS. Worked extensively with serverless architecture, utilizing AWS services such as Lambda, DynamoDB, SQS, and SNS to build robust and scalable microservices.",
    achievements: [
      "Developed an advanced workflow for ticket creation to minimize manual effort and improve data integrity.",
      "Instrumented the CI/CD pipeline using best practices, achieving high levels of code quality and reliability.",
      "Architected and delivered a highly available, scalable system for internal resource management.",
    ],
  },
  {
    title: "Software Development Engineer I",
    company: "Amazon AWS",
    duration: "2020 - 2021",
    description: "Assisted in the design and implementation of a data model and supporting microservices architecture. Focused on optimizing data flow and improving system throughput.",
    achievements: [
      "Played a key role in the initial data model design, ensuring scalability for future feature growth.",
      "Implemented data validation services and API endpoints, improving data reliability.",
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "QuadienT",
    duration: "2019 - 2020",
    description: "Contributed to a message-based platform designed for intelligence gathering. Utilized a full stack of modern technologies including Java, Python, Kafka, Spring Boot, GraphQL, and AWS services.",
    achievements: [
      "Successfully designed and implemented a robust, real-time message processing pipeline.",
      "Worked on multiple critical features, including integration with third-party services and building internal tooling.",
    ],
  },
];