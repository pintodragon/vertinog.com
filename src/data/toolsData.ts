export interface ToolItem {
  name: string;
  category: string;
  description: string;
  link: string;
}

export const toolsItems: ToolItem[] = [
  {
    name: "JavaScript / TypeScript",
    category: "Core Language",
    description: "Modern, strongly-typed, and versatile languages used across the full stack.",
    link: "https://www.typescriptlang.org/",
  },
  {
    name: "AWS Cloud",
    category: "Cloud/DevOps",
    description: "Proficiency with key AWS services including Cognito, IAM, Lambda, DynamoDB, SQS, and SNS.",
    link: "https://aws.amazon.com/",
  },
  {
    name: "Backend Frameworks",
    category: "Backend",
    description: "Experience with microservices architecture using Spring Boot (Java), Node.js, and Python.",
    link: "https://www.springsource.com/",
  },
  {
    name: "Data Streaming/Messaging",
    category: "Messaging",
    description: "Implementing reliable message-based platforms using technologies like Kafka.",
    link: "https://kafka.apache.org/",
  },
  {
    name: "Frontend Frameworks",
    category: "Frontend",
    description: "Building responsive and interactive UIs with React, Next.js concepts, and modern component libraries.",
    link: "https://react.dev/",
  },
  {
    name: "Database & Modeling",
    category: "Database",
    description: "Designing and optimizing data models using relational (SQL) and NoSQL (DynamoDB) databases.",
    link: "https://www.amazon.com/aws/services/dynamodb",
  },
];