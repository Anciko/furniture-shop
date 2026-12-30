import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { posts } from "@/data/posts";
import type { Post } from "@/types";
import { Link } from "react-router";

function getPostImage(post: Post) {
  return Array.isArray(post.image) ? post.image[0] : post.image;
}

function BlogPage() {
  return (
    <section className="py-10 lg:py-16">
      <header className="mb-8 max-w-2xl md:mb-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-orange-400">
          Stories & inspiration
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-own md:text-4xl">
          Our Blogs
        </h1>
        <p className="mt-3 text-muted-foreground">
          Ideas, advice, and inspiration for making your home feel like yours.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          const image = getPostImage(post);

          return (
            <Card key={post.id} className="overflow-hidden pt-0">
              <Link
                to={`/blogs/${post.id}`}
                aria-label={`Read ${post.title}`}
                className="block aspect-video w-full overflow-hidden bg-muted"
              >
                {image && (
                  <img
                    src={image.path}
                    alt={post.title}
                    className="h-full w-full object-cover transition-opacity duration-300 hover:opacity-90"
                  />
                )}
              </Link>
              <CardHeader className="gap-3">
                <h2 className="line-clamp-2 text-lg leading-snug font-semibold text-balance">
                  <Link
                    to={`/blogs/${post.id}`}
                    className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <span className="font-medium text-foreground">{post.author}</span>
                  <span aria-hidden="true" className="text-muted-foreground/40">
                    ·
                  </span>
                  <time className="text-muted-foreground">{post.updated_at}</time>
                </p>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm leading-relaxed text-pretty text-muted-foreground">
                  {post.content}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export default BlogPage