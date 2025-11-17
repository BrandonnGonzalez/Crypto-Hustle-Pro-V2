import { Link } from "react-router";

function NotFoundPage() {
    return (
        <div className="whole-page"> 
            <h1>404 - Page Not Found</h1>
            <Link to="/" style={{ color: "white" }}>Try going back to the home page</Link>
        </div>
    );
}

export default NotFoundPage;