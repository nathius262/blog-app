import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

/**
 * Mock blog posts
 * (Later replace with Markdown or DB)
 */
const posts = [
    {
        slug: "building-scalable-web-apps",
        title: "Building Scalable Web Apps",
        excerpt:
            "Learn the principles and patterns behind building web applications that scale gracefully.",
        image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        date: "March 10, 2025",
        author: "Admin",
        content: `
      <p>
        Building scalable web applications requires more than just choosing
        the right framework. It demands good architecture, clear boundaries,
        and long-term thinking.
      </p>

      <p>
        Scalability is not about traffic alone — it’s about maintainability,
        performance, and adaptability as your product evolves.
      </p>

      <h3>Key Principles</h3>
      <ul>
        <li>Separation of concerns</li>
        <li>Simple, predictable data flow</li>
        <li>Performance-conscious design</li>
      </ul>

      <p>
        When these principles are applied consistently, your application
        remains healthy even as complexity grows.
      </p>
    `,
    },
    {
        slug: "understanding-modern-javascript",
        title: "Understanding Modern JavaScript",
        excerpt:
            "A practical guide to modern JavaScript features and how to use them effectively.",
        image:
            "https://images.unsplash.com/photo-1526378722443-4ad0c7b7b1b6",
        date: "March 5, 2025",
        author: "Admin",
        content: `
      <p>
        JavaScript has evolved significantly over the years. Understanding
        modern features helps you write clearer, safer, and more expressive code.
      </p>

      <p>
        From ES6 modules to async/await, modern JavaScript focuses on developer
        experience and reliability.
      </p>
    `,
    },
];

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const post = posts.find((p) => p.slug === slug);

    if (!post) return {};

    return {
        title: `${post.title} | My Blog App`,
        description: post.excerpt,
    };
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    const post = posts.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <>
            {/* Article Header */}
            <section className="bg-light border-bottom">
                <div className="container py-5">
                    <Link href="/blog" className="text-decoration-none text-muted">
                        ← Back to Blog
                    </Link>

                    <h1 className="fw-bold mt-3 mb-3">
                        {post.title}
                    </h1>

                    <p className="text-muted mb-0">
                        {post.date} · By {post.author}
                    </p>
                </div>
            </section>

            {/* Featured Image */}
            <section className="container py-5">
                <div className="ratio ratio-16x9 rounded overflow-hidden shadow-sm mb-5">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-fit-cover"
                        priority
                    />
                </div>

                {/* Article Content */}
                <article className="row">
                    <div className="col-lg-8 mx-auto blog-content">
                        <div
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </div>
                </article>
            </section>
        </>
    );
}
