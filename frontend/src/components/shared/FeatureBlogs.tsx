import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import type { Post } from "@/types";
import { Link } from "react-router";

export default function FeatureBlogs({
  posts,
}: {
  posts: Post[];
  }) {
  console.log(posts);
  return (
    <section className="py-12 lg:py-16">
      <div className="flex flex-col">
        <header className="mb-8 flex items-end justify-between gap-4 md:mb-10">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-orange-400">
              Stories & inspiration
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-own md:text-4xl">
              Recent Blogs
            </h2>
          </div>
          <Link
            to="/blogs"
            className="shrink-0 text-sm font-bold text-own underline-offset-4 hover:underline"
          >
            View All
          </Link>
        </header>
        <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const image = Array.isArray(post.image)
                ? post.image[0]
                : post.image;
              console.log(image)
              return (
                <Card
                key={post.id}
                className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0 "
              >
                <a
                  href={`/posts/${post.id}`}
                  target="_blank"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block aspect-video w-full overflow-hidden bg-muted"
                >
                  <img
                    src={image?.src ?? image?.path}
                    alt={image?.alt ?? post.title}
                    className="h-full w-full object-cover object-center transition-opacity duration-300 hover:opacity-90"
                  />
                </a>
                <CardHeader className="gap-3">
                  <h3 className="text-lg leading-snug font-semibold text-balance line-clamp-1">
                    <Link
                      to={`posts/${post.id}`}
                      className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    <span className="font-medium text-foreground">
                      {post.author}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-muted-foreground/40"
                    >
                      ·
                    </span>
                    <time className="text-muted-foreground tabular-nums">
                      {post.updated_at}
                    </time>
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {post.content}
                  </p>
                </CardContent>
              </Card>
              );
            })}
          </div>
      </div>
    </section>
  );
}
