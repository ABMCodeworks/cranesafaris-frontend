import { Link } from "react-router-dom";
export function NotFoundPage() { return <section className="page-panel not-found"><p>404</p><h1>That page has wandered off into the bush.</h1><Link className="primary-button" to="/">Return home</Link></section>; }
