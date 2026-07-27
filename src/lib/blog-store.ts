import fs from "node:fs";
import path from "node:path";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  metaDescription: string;
  coverImageUrl?: string;
  videoUrl?: string;
  content: string[];
};

export type BlogPostInput = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  metaDescription: string;
  coverImageUrl?: string;
  videoUrl?: string;
  content: string[];
  slug?: string;
};

const DATA_FILE = path.join(process.cwd(), "data", "blog-posts.json");

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function estimateReadingTime(content: string[]): string {
  const words = content.join(" ").trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min de leitura`;
}

function readFile(): BlogPost[] {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw) as BlogPost[];
  } catch {
    return [];
  }
}

function writeFile(posts: BlogPost[]) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2), "utf-8");
}

export function getAllPosts(): BlogPost[] {
  return readFile().sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return readFile().find((post) => post.slug === slug);
}

export function createPost(input: BlogPostInput): BlogPost {
  const posts = readFile();
  const baseSlug = input.slug?.trim() ? slugify(input.slug) : slugify(input.title);
  let slug = baseSlug || `post-${Date.now()}`;
  let suffix = 2;
  while (posts.some((p) => p.slug === slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const post: BlogPost = {
    slug,
    title: input.title,
    excerpt: input.excerpt,
    category: input.category,
    date: input.date,
    metaDescription: input.metaDescription,
    coverImageUrl: input.coverImageUrl || undefined,
    videoUrl: input.videoUrl || undefined,
    content: input.content,
    readingTime: estimateReadingTime(input.content),
  };

  posts.push(post);
  writeFile(posts);
  return post;
}

export function updatePost(slug: string, input: BlogPostInput): BlogPost | null {
  const posts = readFile();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return null;

  let newSlug = slug;
  if (input.slug?.trim() && slugify(input.slug) !== slug) {
    const candidate = slugify(input.slug);
    const clashes = posts.some((p, i) => p.slug === candidate && i !== index);
    if (!clashes && candidate) newSlug = candidate;
  }

  const updated: BlogPost = {
    slug: newSlug,
    title: input.title,
    excerpt: input.excerpt,
    category: input.category,
    date: input.date,
    metaDescription: input.metaDescription,
    coverImageUrl: input.coverImageUrl || undefined,
    videoUrl: input.videoUrl || undefined,
    content: input.content,
    readingTime: estimateReadingTime(input.content),
  };

  posts[index] = updated;
  writeFile(posts);
  return updated;
}

export function deletePost(slug: string): boolean {
  const posts = readFile();
  const next = posts.filter((p) => p.slug !== slug);
  if (next.length === posts.length) return false;
  writeFile(next);
  return true;
}
