export interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  readingTime: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  count: number;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'llm-patterns',
    name: 'LLM Patterns',
    description:
      'Prompt engineering, RAG architectures, fine-tuning workflows, and production LLM patterns.',
    count: 0,
  },
  {
    slug: 'local-first-ai',
    name: 'Local-First AI',
    description:
      'On-device inference, edge ML, privacy-first architectures, and offline-capable AI systems.',
    count: 0,
  },
  {
    slug: 'full-stack-ai',
    name: 'Full-Stack AI',
    description:
      'End-to-end builds spanning React, gRPC, Python, Rust. From prototypes to production systems.',
    count: 0,
  },
  {
    slug: 'lessons-reflections',
    name: 'Lessons & Reflections',
    description:
      'Hard-won lessons, project retrospectives, and reflections on the craft of engineering.',
    count: 0,
  },
];
