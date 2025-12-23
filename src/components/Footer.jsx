export default function Footer() {
    return (
        <footer className="bg-light border-top mt-5">
            <div className="container py-4">
                <div className="row gy-4">
                    {/* Brand / About */}
                    <div className="col-md-4">
                        <h5 className="fw-bold">My Blog App</h5>
                        <p className="text-muted mb-0">
                            Sharing articles, ideas, and insights built with Next.js and Bootstrap.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="col-6 col-md-4">
                        <h6 className="fw-semibold">Pages</h6>
                        <ul className="list-unstyled">
                            <li>
                                <a href="/" className="text-decoration-none text-muted">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="/blog" className="text-decoration-none text-muted">
                                    Blog
                                </a>
                            </li>
                            <li>
                                <a href="/about" className="text-decoration-none text-muted">
                                    About
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="col-6 col-md-4">
                        <h6 className="fw-semibold">Connect</h6>
                        <ul className="list-unstyled">
                            <li>
                                <a href="#" className="text-decoration-none text-muted">
                                    <i className="bi bi-twitter-x me-2"></i>Twitter
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-decoration-none text-muted">
                                    <i className="bi bi-github me-2"></i>GitHub
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-decoration-none text-muted">
                                    <i className="bi bi-linkedin me-2"></i>LinkedIn
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-top mt-4 pt-3 text-center">
                    <small className="text-muted">
                        © {new Date().getFullYear()} My Blog App. All rights reserved.
                    </small>
                </div>
            </div>
        </footer>
    );
}
