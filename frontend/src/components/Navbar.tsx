import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <Link className="navbar-brand" to="/">PHYSIX</Link>
            <div className="navbar-links">
                <Link to="/projectile-motion">Projectile Motion</Link>
            </div>
        </nav>
    );
}

export default Navbar;