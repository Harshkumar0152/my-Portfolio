import "../stylesheets/Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <button
          className="footer-top-btn"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <FaArrowUp />
        </button>
        <div className="footer-name">
          &copy; {new Date().getFullYear()} Harsh kumar. All Rights Reserved.
        </div>
        <div className="footer-tagline">
          Building digital experiences with passion, precision, and purpose.
        </div>
        <div className="footer-links">
          <a
            href="mailto:Harshkaushik8610@gmail.com"
            aria-label="Email"
            title="Email"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://www.linkedin.com/in/harshkumar0152/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/Harshkumar0152"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <FaGithub />
          </a>
        </div>
      </div>
    </footer>
  );
}