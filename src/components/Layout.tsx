import { Facebook, Instagram, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const links = [
  ["/", "Home"], ["/#about", "About"], ["/#team", "Team"], ["/accommodation", "Accommodation"],
  ["/gallery", "Gallery"], ["/travel-information", "Travel Information"], ["/reviews", "Reviews"], ["/contact", "Contact"],
];

export function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: "instant" }); }, [location.pathname]);

  return <div className="site-shell">
    <header className="navbar">
      <Link className="brand" to="/" aria-label="Crane Safaris home"><img src="/images/Logo.webp" alt="Crane Safaris" loading="lazy" /></Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {links.map(([to, label]) => to.includes("#")
          ? <a href={to} key={label}>{label}</a>
          : <NavLink key={label} to={to} className={({ isActive }) => isActive ? "active" : ""}>{label}</NavLink>)}
      </nav>
    </header>
    <main><Outlet /></main>
    <footer className="footer">
      <div className="footer-brand"><img src="/images/Logo.webp" alt="" loading="lazy" /><p>Wildly personal journeys through the heart of Zimbabwe.</p><span>Save Valley Conservancy</span></div>
      <div><strong>Explore</strong><Link to="/accommodation">Accommodation</Link><Link to="/gallery">Gallery</Link><Link to="/travel-information">Travel information</Link><Link to="/reviews">Reviews</Link><Link to="/client-information">Client information form</Link></div>
      <div><strong>Connect</strong><a href="mailto:info@cranesafaris.co.zw">info@cranesafaris.co.zw</a><span>+263 773 098 829</span><span>P.O. Box MP 852, Mount Pleasant<br />Harare, Zimbabwe</span><div className="socials"><a href="https://www.facebook.com/safariscrane/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a><a href="https://www.instagram.com/crane_safaris/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a></div></div>
      <small><span>© {new Date().getFullYear()} Crane Safaris</span><span>Crafted in Zimbabwe</span></small>
    </footer>
  </div>;
}
