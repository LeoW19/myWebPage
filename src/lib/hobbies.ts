import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const HOBBIES_DIR = path.join(process.cwd(), "src/content/hobbies");

export type HobbyPostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover: string;
};

export type HobbyPost = HobbyPostMeta & {
  content: string;
};

export function getAllHobbyPosts(): HobbyPostMeta[] {
  const files = fs.readdirSync(HOBBIES_DIR).filter((file) => file.endsWith(".mdx"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(HOBBIES_DIR, file), "utf-8");
    const { data } = matter(raw);
    return {
      slug,
      title: data.title as string,
      date: data.date as string,
      excerpt: data.excerpt as string,
      cover: data.cover as string,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getHobbyPostBySlug(slug: string): HobbyPost {
  const raw = fs.readFileSync(path.join(HOBBIES_DIR, `${slug}.mdx`), "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    excerpt: data.excerpt as string,
    cover: data.cover as string,
    content,
  };
}
