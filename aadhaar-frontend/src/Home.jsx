
import "./Home.css";

function Home({ onLoginClick, onRegisterClick }) {

    return (
        <div className="home-page">

            <nav className="home-navbar">
                <h2> Aadhaar Management System</h2>

                <div>
                    <button onClick={onLoginClick}>
                        Login
                    </button>

                    <button onClick={onRegisterClick}>
                        Register
                    </button>
                </div>
            </nav>

            <section className="hero-section">

                <h1>Welcome to Aadhaar Management system</h1>

                <p>
                    Manage your Aadhaar records securely and easily.
                    Access your information anytime.
                </p>

                <div className="hero-buttons">
                    <button onClick={onLoginClick}>
                        Get Started
                    </button>

                    <button onClick={onRegisterClick}>
                        Create Account
                    </button>
                </div>

            </section>

            <section className="features-section">

                <h2>Our Features</h2>

                <div className="features-container">

                    <div className="feature-card">
                        <h3>Secure Login</h3>
                        <p>Secure authentication using JWT.</p>
                    </div>

                    <div className="feature-card">
                        <h3>Manage Records</h3>
                        <p>Add, view and update your Aadhaar records.</p>
                    </div>

                    <div className="feature-card">
                        <h3>Admin Control</h3>
                        <p>Administrators can manage all records.</p>
                    </div>

                </div>

            </section>

            <footer>
                <p>© 2026 Aadhaar Management System</p>
            </footer>

        </div>
    );
}

export default Home;
