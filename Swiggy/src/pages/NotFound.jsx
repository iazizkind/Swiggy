import { Link } from "react-router";

function NotFound() {
  return (
    <main className="Main">
      <h2 className="Main-title">Page not found</h2>
      <p className="Empty-message">There is no page at this address.</p>
      <Link to="/" className="Filter-btn">
        Go to home
      </Link>
    </main>
  );
}

export default NotFound;