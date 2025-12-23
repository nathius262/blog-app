import Link from "next/link";

export default function Header() {
    return (
        <header className="container-fluid px-0">
            <nav className="navbar navbar-expand-md navbar-light bg-light">
                <div className="container">
                    {/* Brand */}
                    <Link href="/" className="navbar-brand fw-bold">
                        My Blog App
                    </Link>

                    {/* Mobile toggle button */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNavbar"
                        aria-controls="mainNavbar"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Collapsible content */}
                    <div className="collapse navbar-collapse" id="mainNavbar">
                        <ul className="navbar-nav ms-auto mb-2 mb-md-0">
                            <li className="nav-item">
                                <Link href="/" className="nav-link">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link href="/blog" className="nav-link">
                                    Blog
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link href="/about" className="nav-link">
                                    About
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link href="/contact" className="nav-link">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}
