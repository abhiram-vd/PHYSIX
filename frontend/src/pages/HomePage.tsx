import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
    return (
        <main className="home-page">

            <section className="hero-section">
                <p className="hero-label">COMPUTATIONAL PHYSICS</p>
                <h1>Understand physics. Explore through computation.</h1>
                <p className="hero-description">
                    Interactive tools and simulations for understanding
                    the physical world.
                </p>
            </section>

            <section className="modules-section">
                <h2>Physics Modules</h2>

                <div className="module-grid">
                    <div className="module-card">
                        <span className="module-status">AVAILABLE</span>
                        <h3>Projectile Motion</h3>
                        <p>
                            Calculate trajectories, maximum height,
                            flight time, and horizontal range.
                        </p>
                        <Link to="/projectile-motion">
                            Explore module →
                        </Link>
                    </div>

                    <div className="module-card upcoming">
                        <span className="module-status">COMING SOON</span>
                        <h3>More modules</h3>
                        <p>
                            Additional computational physics tools
                            are currently in development.
                        </p>
                    </div>
                </div>
            </section>

        </main>
    );
}

export default HomePage;