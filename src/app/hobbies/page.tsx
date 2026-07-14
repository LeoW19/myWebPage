import type { Metadata } from "next";
import { PostCard } from "@/components/sections/PostCard";
import { siteConfig } from "@/content/site";
import { getAllHobbyPosts } from "@/lib/hobbies";

export const metadata: Metadata = {
  title: `Hobbies – ${siteConfig.name}`,
};

export default function HobbiesPage() {
  const posts = getAllHobbyPosts();

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Hobbies
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ein paar
        private Einblicke abseits der Softwareentwicklung.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
