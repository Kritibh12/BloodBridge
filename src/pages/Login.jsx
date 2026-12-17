
import "./Login.css";
import { Link } from "react-router-dom";

function Login() {
    return (
        <section className="login-page">

            {/* Left Welcome Section */}
            <div className="login-left">

                <div className="login-drop">
                    <i className="fa-solid fa-droplet"></i>
                </div>

                <h1>Welcome Back to<br />BloodBridge</h1>

                <p>
                    Sign in to manage your donor profile, view
                    requests, and track your impact on lives saved.
                </p>

                <div className="login-features">
                    <div className="login-feature">
                        <span>🌍</span>
                        Active in 340+ partner hospitals
                    </div>

                    <div className="login-feature">
                        <span>⚡</span>
                        Emergency matches in under 5 minutes
                    </div>
                </div>

            </div>

            {/* Right Login Section */}
            <div className="login-right">

                <div className="login-form-container">

                    <div className="login-logo">
                        <img src="/images/blood_logo.jpg" alt="BloodBridge Logo" />
                        <h2><span>Blood</span>Bridge</h2>
                    </div>

                    <h1>Sign in</h1>

                    <p className="login-subtitle">
                        Don't have an account?
                        <Link to="/register"> Register here</Link>
                    </p>

                    <form className="login-form">

                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="john@example.com"
                            required
                        />

                        <div className="password-heading">
                            <label>Password</label>
                            <Link to="/forgot-password">Forgot password?</Link>
                        </div>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            required
                        />

                        <div className="remember-me">
                            <input type="checkbox" id="remember" />
                            <label htmlFor="remember">Remember me</label>
                        </div>

                        <button type="submit" className="login-submit">
                            Sign In →
                        </button>

                    </form>

                    <div className="login-divider">
                        <span></span>
                        <p>or continue with</p>
                        <span></span>
                    </div>

                    <div className="social-login">
                        <button type="button">🌐 Google</button>
                        <button type="button">📘 Facebook</button>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Login;
