import { Link } from "react-router-dom";
export default function NotFound() {
return (
<div className="not-found">
<span>404</span>
<h1>Page Not Found</h1>
<p>
Sorry, the page you are looking for does not exist.
</p>
<Link to="/" className="primary-button">
Back to Dashboard
</Link>
</div>
);
}
