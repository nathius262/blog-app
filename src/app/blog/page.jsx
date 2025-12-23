import Image from "next/image";
import Link from "next/link";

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
export const metadata = {
    title: "Blog | My Blog App",
    description: "Read articles, insights, and stories from My Blog App",
};

export default function BlogPage() {
    return (
        <>
            {/* Page Header */}
            <section className="bg-light border-bottom">
                <div className="container py-5">
                    <h1 className="fw-bold mb-2">Blog</h1>
                    <p className="text-muted mb-0">
                        Articles, insights, and practical knowledge
                    </p>
                </div>
            </section>

            {/* Blog List */}
            <section className="container py-5">
                <div className="row g-4">
                    {posts.map((post) => (
                        <div className="col-md-4" key={post.slug}>
                            <article className="card h-100 border-0 shadow-sm">
                                <div className="ratio ratio-16x9">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-fit-cover"
                                    />
                                </div>

                                <div className="card-body">
                                    <small className="text-muted d-block mb-2">
                                        {post.date}
                                    </small>

                                    <h5 className="fw-semibold">
                                        {post.title}
                                    </h5>

                                    <p className="text-muted">
                                        {post.excerpt}
                                    </p>
                                </div>

                                <div className="card-footer bg-transparent border-0">
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="btn btn-outline-primary btn-sm"
                                    >
                                        Read more →
                                    </Link>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>

                {/* Pagination (UI only for now) */}
                <nav className="mt-5">
                    <ul className="pagination justify-content-center">
                        <li className="page-item disabled">
                            <span className="page-link">Previous</span>
                        </li>
                        <li className="page-item active">
                            <span className="page-link">1</span>
                        </li>
                        <li className="page-item">
                            <a className="page-link" href="#">
                                2
                            </a>
                        </li>
                        <li className="page-item">
                            <a className="page-link" href="#">
                                Next
                            </a>
                        </li>
                    </ul>
                </nav>
            </section>
        </>
    );
}
