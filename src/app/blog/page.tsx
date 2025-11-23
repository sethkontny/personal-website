import { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import AnimatedBlob from "@/components/ui/AnimatedBlob";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts, tutorials, and insights about web development.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen pt-32 pb-24 relative">
      {/* Background Elements */}
      <AnimatedBlob
        color="tertiary"
        className="w-[400px] h-[400px] top-40 -right-20 opacity-20"
      />
      <AnimatedBlob
        color="accent"
        className="w-[300px] h-[300px] bottom-40 -left-10 opacity-15"
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16">
          <p className="text-accent font-mono text-sm mb-4">My Thoughts</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl">
            Sharing my journey, learnings, and insights about web development,
            design, and everything in between.
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-accent to-accent-secondary rounded-full mt-6" />
        </div>

        {/* Posts List */}
        {posts.length > 0 ? (
          <div className="space-y-8">
            {posts.map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block group"
              >
                <article
                  className="glass rounded-2xl p-8 hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h2 className="text-2xl font-bold group-hover:text-accent transition-colors mb-2">
                        {post.title}
                      </h2>
                      <p className="text-muted">{post.description}</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted shrink-0">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </time>
                      <span>·</span>
                      <span>{post.readingTime}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono text-accent-tertiary bg-accent-tertiary/10 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="glass rounded-2xl p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-accent/10 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
            <p className="text-muted">
              I&apos;m working on some exciting content. Check back soon for articles
              about web development, design, and more!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
