import { blogs, formatDate, getBlog } from "@/data/blogs";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Delta International Trading`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    // Mock content — remove noindex once real posts replace it.
    robots: { index: false, follow: true },
  };
}

const page = async ({ params }: Props) => {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) notFound();

  return (
    <div id="tt-page-content">
      <div className="tt-section" style={{ paddingTop: "180px" }}>
        <div className="tt-section-inner tt-wrap max-width-900">
          <Link href="/blog" style={{ opacity: 0.7 }}>
            ← Back to blog
          </Link>
          <div style={{ marginTop: "30px", opacity: 0.6, fontSize: "14px" }}>
            {post.category} · {formatDate(post.date)} · {post.author}
          </div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", margin: "15px 0 30px" }}>
            {post.title}
          </h1>
          <img
            src={post.image}
            alt={post.title}
            style={{
              width: "100%",
              aspectRatio: "16/9",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "40px",
            }}
          />
          {post.content.map((p, i) => (
            <p key={i} style={{ fontSize: "18px", lineHeight: 1.7, marginBottom: "24px" }}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
