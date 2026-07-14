import Image from "next/image";
import Link from "next/link";
import type { HobbyPostMeta } from "@/lib/hobbies";

export function PostCard({ post }: { post: HobbyPostMeta }) {
  return (
    <Link
      href={`/hobbies/${post.slug}`}
      className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-medium text-muted-foreground">
          {new Date(post.date).toLocaleDateString("de-DE", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
        <p className="mt-1 font-heading text-lg font-bold">{post.title}</p>
        <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
      </div>
    </Link>
  );
}
