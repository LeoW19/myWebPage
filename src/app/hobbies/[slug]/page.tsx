import fs from "node:fs";
import path from "node:path";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { siteConfig } from "@/content/site";
import { getHobbyPostBySlug } from "@/lib/hobbies";

const HOBBIES_DIR = path.join(process.cwd(), "src/content/hobbies");

export function generateStaticParams() {
  return fs
    .readdirSync(HOBBIES_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => ({ slug: file.replace(/\.mdx$/, "") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = getHobbyPostBySlug(slug);
    return { title: `${post.title} – ${siteConfig.name}` };
  } catch {
    return { title: siteConfig.name };
  }
}

export default async function HobbyPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post;
  try {
    post = getHobbyPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-xs font-medium text-muted-foreground">
        {new Date(post.date).toLocaleDateString("de-DE", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })}
      </p>
      <h1 className="mt-2 font-heading text-4xl font-extrabold sm:text-5xl">
        {post.title}
      </h1>

      <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border">
        <Image src={post.cover} alt={post.title} fill className="object-cover" />
      </div>

      <div className="prose dark:prose-invert mt-8 max-w-none prose-headings:font-heading prose-a:text-accent">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
