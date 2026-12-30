import DOMPurify from "dompurify";
import { useParams } from "react-router";
import { Link } from "react-router";
import { posts } from "@/data/posts";

function BlogDetailPage() {
  const { blogId } = useParams();
  const post = posts.find((item) => String(item.id) === blogId);

  if (!post) {
    return (
      <section className="py-16 text-center">
        <h1 className="text-3xl font-bold text-own">Blog post not found</h1>
        <p className="mt-3 text-muted-foreground">
          The post may have been moved or is no longer available.
        </p>
        <Link
          to="/blogs"
          className="mt-6 inline-block font-semibold text-own underline-offset-4 hover:underline"
        >
          Back to all blogs
        </Link>
      </section>
    );
  }

  const image = Array.isArray(post.image) ? post.image[0] : post.image;
  const sanitizedBody = DOMPurify.sanitize(post.body);

  return (
    <article className="mx-auto max-w-4xl py-10 lg:py-16">
      <Link
        to="/blogs"
        className="mb-8 inline-block text-sm font-semibold text-own underline-offset-4 hover:underline"
      >
        &larr; All blogs
      </Link>

      {image && (
        <img
          src={image.path}
          alt={post.title}
          className="mb-8 aspect-video w-full rounded-xl object-cover"
        />
      )}

      <header className="mb-8">
        <div className="mb-3 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-own md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{post.author}</span>
          <span aria-hidden="true">·</span>
          <time>{post.updated_at}</time>
        </p>
      </header>

      <div
        className="space-y-5 text-base leading-7 text-foreground [&_a]:text-orange-600 [&_a]:underline [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:ml-6 [&_li]:list-disc [&_ol_li]:list-decimal [&_p]:mb-5 [&_strong]:font-semibold [&_ul]:my-4"
        dangerouslySetInnerHTML={{ __html: sanitizedBody }}
      />
    </article>
  );
}

export default BlogDetailPage;
