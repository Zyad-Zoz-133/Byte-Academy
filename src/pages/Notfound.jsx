
import { Link } from "react-router";
import "./notFound.css";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-content">

        <span className="error-code">404</span>

        <h1>Oops! Page Not Found</h1>

        <p>
          Looks like this page doesn't exist or has been moved.
          Let's get you back on track!
        </p>

        <Link to="/" className="home-btn">
          <span>Back to Home</span>
          <span className="arrow">→</span>
        </Link>

        <span className="error-footer">
          BYTE-ACADEMY · LEARN. CODE. BUILD.
        </span>

      </div>
    </section>
  );
}
