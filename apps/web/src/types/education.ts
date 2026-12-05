
export type LearnCategory =
  | "understanding-abuse"
  | "warning-signs"
  | "rights-and-safety"
  | "getting-support";

export type LearnLesson = {
  id: string;
  title: string;
  description: string;
  category: LearnCategory;
  readTime: number;
  featured: boolean;
  content: {
    heading: string;
    body: string;
  }[];
};
