export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  updated?: string;
  fieldNoteDate?: string;
  related?: string;
  recoveredAt?: string;
  automated?: boolean;
  category: string;
  tags: string[];
  description: string;
  cover: string;
}

export interface BlogPostWithContent extends BlogPost {
  content: string;
  readingTime?: string;
}
