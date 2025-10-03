import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div className="text-center mt-5">
      <h2 className="mb-3">About Us</h2>
      <p className="lead">Learn more about our React lab project and how we build navigation with style!</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="text-center mt-5">
      <h2 className="mb-3">Contact Us</h2>
      <p className="lead">You can reach us at <strong>lab@example.com</strong></p>
    </div>
  );
}

function Home() {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <div className="p-5 mb-5 text-white" style={{ background: 'linear-gradient(90deg, #4e54c8, #8f94fb)', borderRadius: '15px' }}>
        <h1 className="mb-3">Welcome to the Home Page</h1>
        <p className="lead">Explore external links, PDF downloads, and jump to page sections with style!</p>
      </div>

      {/* Action Buttons */}
      <div className="mb-4">
        <a 
          href="https://react.dev" 
          target="_blank" 
          rel="noreferrer" 
          className="btn btn-primary me-3 mb-2"
        >
          React Docs
        </a>
        <a 
          href="/files/guide.pdf" 
          target="_blank" 
          className="btn btn-success mb-2"
        >
          Download Guide
        </a>
      </div>

      {/* Jump Links */}
      <div className="mb-4">
        <a href="#section1" className="btn btn-outline-info me-2 mb-2">Section 1</a>
        <a href="#section2" className="btn btn-outline-warning mb-2">Section 2</a>
      </div>

      {/* Sections with Cards */}
      <div style={{ marginTop: "150px" }} id="section1" className="card p-4 mb-5 shadow-sm">
        <h3 className="text-primary mb-3">Section 1</h3>
        <p>This is the first highlighted section of the page. You can add more content here.</p>
      </div>

      <div style={{ marginTop: "150px" }} id="section2" className="card p-4 mb-5 shadow-sm">
        <h3 className="text-success mb-3">Section 2</h3>
        <p>This is the second section. Cards make it visually separated and easier to read.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">React Lab</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/contact">Contact</Link>
              </li>
		<li className="nav-item">
                <Link className="nav-link fw-semibold" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mt-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
