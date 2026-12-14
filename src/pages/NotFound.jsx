
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-container">
      <h1>404 - Page Not Found</h1>

      <p>Sorry, the page you're looking for doesn't exist.</p>

      <Link to="/" className="primary-button">
        Return to Home
      </Link>
    </section>
  );
}

export default NotFound;
