import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BlogPost, BlogPostWithContent } from "@/types/blog";

const POSTS_DIR = path.join(process.cwd(), "content/blog");

function ensurePostsDir() {
  if (!fs.existsSync(POSTS_DIR)) throw new Error("Blog content directory is missing");
}

function parsePost(filename: string): BlogPost | null {
  try {
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf-8");
    const { data } = matter(raw);
    if (data.published !== true) return null;
    return {
      id: filename.replace(/\.md$/, ""),
      title: data.title ?? "",
      slug: data.slug ?? filename.replace(/\.md$/, ""),
      date: data.date ? String(data.date) : "",
      fieldNoteDate: data.fieldNoteDate,
      updated: data.updated,
      related: data.related,
      recoveredAt: data.recoveredAt,
      automated: data.automated,
      category: data.category ?? "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      description: data.description ?? "",
      cover: data.cover ?? "",
    };
  } catch { return null; }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  ensurePostsDir();
  const posts = fs.readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parsePost)
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => (b.fieldNoteDate || b.date).localeCompare(a.fieldNoteDate || a.date));

  const seenSlugs = new Set<string>();
  const seenTitles = new Set<string>();
  return posts.filter((post) => {
    const normalizedTitle = post.title
      .toLowerCase()
      .replace(/\b(19|20)\d{2}\b/g, "")
      .replace(/[^a-z0-9가-힣]+/g, " ")
      .trim();
    if (seenSlugs.has(post.slug) || seenTitles.has(normalizedTitle)) return false;
    seenSlugs.add(post.slug);
    seenTitles.add(normalizedTitle);
    return true;
  });
}

export async function getBlogPost(slug: string): Promise<BlogPostWithContent> {
  ensurePostsDir();
  for (const filename of fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"))) {
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf-8");
    const { data, content } = matter(raw);
    const fileSlug = data.slug ?? filename.replace(/\.md$/, "");
    if (fileSlug === slug && data.published === true) {
      return {
        id: filename.replace(/\.md$/, ""),
        title: data.title ?? "",
        slug: fileSlug,
        date: data.date ? String(data.date) : "",
        updated: data.updated,
        related: data.related,
        recoveredAt: data.recoveredAt,
        automated: data.automated,
        category: data.category ?? "",
        tags: Array.isArray(data.tags) ? data.tags : [],
        description: data.description ?? "",
        cover: data.cover ?? "",
        content,
      };
    }
  }
  throw new Error(`Post not found: ${slug}`);
}

export async function getBlogPostsByCategory(category: string): Promise<BlogPost[]> {
  return (await getBlogPosts()).filter((p) => p.category === category);
}
