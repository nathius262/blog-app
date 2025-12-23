import Image from "next/image";

export const metadata = {
    title: "About | My Blog App",
    description: "Learn more about My Blog App and the ideas behind it.",
};

export default function AboutPage() {
    return (
        <>
            {/* Page Header */}
            <section className="bg-light border-bottom">
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-8">
                            <h1 className="fw-bold mb-3">About This Blog</h1>
                            <p className="text-muted mb-0">
                                A space for thoughtful writing, learning, and sharing ideas
                                around technology, design, and growth.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Content */}
            <section className="container py-5">
                <div className="row align-items-center g-5">
                    {/* Text */}
                    <div className="col-md-6">
                        <h2 className="fw-semibold mb-3">
                            Why This Blog Exists
                        </h2>
                        <p className="text-muted">
                            My Blog App was created as a simple, modern platform for sharing
                            insights, stories, and practical knowledge. The goal is clarity,
                            consistency, and usefulness — not noise.
                        </p>

                        <p className="text-muted">
                            Articles here focus on real-world experiences, modern web
                            development, and lessons learned while building scalable products.
                            Everything is written with intention and backed by practice.
                        </p>

                        <p className="text-muted mb-0">
                            Whether you’re a developer, designer, or curious learner, this
                            blog aims to provide value without unnecessary complexity.
                        </p>
                    </div>

                    {/* Image */}
                    <div className="col-md-6">
                        <div className="rounded overflow-hidden shadow-sm">
                            <Image
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
                                alt="Working on ideas"
                                width={600}
                                height={400}
                                className="img-fluid"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="bg-light">
                <div className="container py-5">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Core Principles</h2>
                        <p className="text-muted">
                            What guides the content and direction of this blog
                        </p>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="h-100 p-4 border rounded bg-white">
                                <h5 className="fw-semibold mb-2">Clarity</h5>
                                <p className="text-muted mb-0">
                                    Content is written to be understood, not to impress.
                                    Simplicity always wins.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="h-100 p-4 border rounded bg-white">
                                <h5 className="fw-semibold mb-2">Consistency</h5>
                                <p className="text-muted mb-0">
                                    Regular updates, predictable structure, and long-term
                                    thinking.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="h-100 p-4 border rounded bg-white">
                                <h5 className="fw-semibold mb-2">Practicality</h5>
                                <p className="text-muted mb-0">
                                    Ideas are grounded in real-world application and experience.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing CTA */}
            <section className="container py-5 text-center">
                <h2 className="fw-bold mb-3">
                    Thanks for Reading
                </h2>
                <p className="text-muted mb-4">
                    If you enjoy thoughtful content and practical insights, you’re in the
                    right place.
                </p>
                <a href="/blog" className="btn btn-primary btn-lg">
                    Explore the Blog
                </a>
            </section>
        </>
    );
}
