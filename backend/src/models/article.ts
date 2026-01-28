export interface Article {
  id: string;
  title: string;
  content: string; // Markdown format
  author: string;  // username
  createdAt: Date;
  updatedAt: Date;
}
