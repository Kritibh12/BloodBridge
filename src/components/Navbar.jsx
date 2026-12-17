
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const activeLink = ({ isActive }) =>
        isActive ? "active" : "";

    return (
        <section className="Navbar">

            {/* Logo */}
            <div id="logo">
                <Link to="/">
                    <img src="/images/blood_logo.jpg" alt="BloodBridge Logo" />
                </Link>
                <h2><span>Blood</span>Bridge</h2>
            </div>

            {/* Hamburger Button */}
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
                ☰
            </button>

            {/* Navigation Links */}
            <div id="nav-links" className={menuOpen ? "show-menu" : ""}>

                <NavLink to="/" end className={activeLink}
                    onClick={() => setMenuOpen(false)}>
                    Home
                </NavLink>

                <NavLink to="/find-blood" className={activeLink}
                    onClick={() => setMenuOpen(false)}>
                    Find Blood
                </NavLink>

                <NavLink to="/donate" className={activeLink}
                    onClick={() => setMenuOpen(false)}>
                    Donate Blood
                </NavLink>

                <NavLink to="/blood-request" className={activeLink}
                    onClick={() => setMenuOpen(false)}>
                    Blood Requests
                </NavLink>

              <Link
    to="/"
    className={window.location.pathname === "/" ? "active" : ""}
    onClick={() => setMenuOpen(false)}
>
    About
</Link>

<Link
    to="/"
    className={window.location.pathname === "/" ? "active" : ""}
    onClick={() => setMenuOpen(false)}
>
    Contact
</Link>

            </div>

            {/* Login and Register */}
            <div id="nav-buttons" className={menuOpen ? "show-menu" : ""}>

                <NavLink to="/login" id="login"
                    className={activeLink}
                    onClick={() => setMenuOpen(false)}>
                    Login
                </NavLink>

                <NavLink to="/register" id="register"
                    className={activeLink}
                    onClick={() => setMenuOpen(false)}>
                    Register
                </NavLink>

            </div>

        </section>
    );
}

export default Navbar;
