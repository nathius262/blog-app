import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section text-white">
        <div className="container py-5">
          <div className="row align-items-center min-vh-50">
            <div className="col-md-7">
              <h1 className="display-5 fw-bold">
                Insights, Stories & Ideas
              </h1>
              <p className="lead text-light-emphasis">
                A modern blog built with Next.js and Bootstrap — sharing knowledge,
                experiences, and thoughtful content.
              </p>
              <a href="/blog" className="btn btn-primary btn-lg mt-3">
                Read the Blog
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Featured Posts</h2>
          <p className="text-muted">
            Handpicked articles you should not miss
          </p>
        </div>

        <div className="row g-4">
          {[
            {
              title: "Building Scalable Web Apps",
              image:
                "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            },
            {
              title: "Understanding Modern JavaScript",
              image:
                "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            },
            {
              title: "Designing for the Future",
              image:
                "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            },
          ].map((post, index) => (
            <div className="col-md-4" key={index}>
              <article className="card h-100 shadow-sm border-0">
                <div className="ratio ratio-16x9">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="card-img-top object-fit-cover"
                  />
                </div>

                <div className="card-body">
                  <h5 className="card-title fw-semibold">
                    {post.title}
                  </h5>
                  <p className="card-text text-muted">
                    A short introduction to the topic that draws the reader in
                    and sets expectations.
                  </p>
                </div>

                <div className="card-footer bg-transparent border-0">
                  <a href="/blog" className="btn btn-outline-primary btn-sm">
                    Read more →
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container text-center py-5">
          <h2 className="fw-bold mb-3">
            Stay Curious. Keep Learning.
          </h2>
          <p className="text-muted mb-4">
            New articles are published regularly. Don’t miss out.
          </p>
          <a href="/blog" className="btn btn-dark btn-lg">
            Explore All Posts
          </a>
        </div>
      </section>
    </>
  );
}
