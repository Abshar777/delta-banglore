import PageHeader from "@/components/global/page-header";
import { blogs, formatDate } from "@/data/blogs";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Blog | Delta International Trading",
  description:
    "Trading insights, market basics and strategy guides from the mentors at Delta International Institute.",
  // Mock content — remove noindex once real posts replace it.
  robots: { index: false, follow: true },
};

const page = () => {
  return (
    <div id="tt-page-content">
      <PageHeader
        description1="Blog"
        description2="Trading insights, strategies and market basics from our mentors."
        firstTitle="Insights"
        secondTitle="Blog"
        maskTitle="Blog"
      />
      <div className="tt-section">
        <div className="tt-section-inner tt-wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "40px",
            }}
          >
            {blogs.map((post) => (
              <article key={post.slug}>
                <Link href={`/blog/${post.slug}`} style={{ display: "block" }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    style={{
                      width: "100%",
                      aspectRatio: "16/10",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                  <div style={{ marginTop: "20px", opacity: 0.6, fontSize: "14px" }}>
                    {post.category} · {formatDate(post.date)}
                  </div>
                  <h2 style={{ fontSize: "24px", margin: "10px 0" }}>{post.title}</h2>
                  <p style={{ opacity: 0.8 }}>{post.excerpt}</p>
                  <span style={{ textDecoration: "underline" }}>Read more</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
