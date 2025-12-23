export const metadata = {
    title: "Contact | My Blog App",
    description: "Get in touch with My Blog App",
};

export default function ContactPage() {
    return (
        <>
            {/* Page Header */}
            <section className="bg-light border-bottom">
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-8">
                            <h1 className="fw-bold mb-3">Contact</h1>
                            <p className="text-muted mb-0">
                                Have a question, feedback, or collaboration idea? Let’s talk.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Content */}
            <section className="container py-5">
                <div className="row g-5">
                    {/* Contact Info */}
                    <div className="col-md-5">
                        <h4 className="fw-semibold mb-3">Get in Touch</h4>
                        <p className="text-muted">
                            Whether you have a question about an article, want to collaborate,
                            or just want to say hello — feel free to reach out.
                        </p>

                        <ul className="list-unstyled text-muted">
                            <li className="mb-2">
                                <i className="bi bi-envelope me-2"></i>
                                contact@myblogapp.com
                            </li>
                            <li className="mb-2">
                                <i className="bi bi-globe me-2"></i>
                                www.myblogapp.com
                            </li>
                            <li>
                                <i className="bi bi-geo-alt me-2"></i>
                                Remote / Online
                            </li>
                        </ul>
                    </div>

                    {/* Contact Form */}
                    <div className="col-md-7">
                        <div className="card border-0 shadow-sm">
                            <div className="card-body p-4">
                                <h5 className="fw-semibold mb-4">Send a Message</h5>

                                <form>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label">Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Your name"
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">Email</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="you@example.com"
                                                required
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label">Subject</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Subject"
                                                required
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label">Message</label>
                                            <textarea
                                                className="form-control"
                                                rows="5"
                                                placeholder="Write your message..."
                                                required
                                            ></textarea>
                                        </div>

                                        <div className="col-12">
                                            <button
                                                type="submit"
                                                className="btn btn-primary px-4"
                                            >
                                                Send Message
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
