
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
    const [role, setRole] = useState("donor");

    return (
        <section className="register-page">

            {/* LEFT RED PANEL */}
            <div className="register-left">

                <div className="register-left-content">
                    <div className="register-heart">♥</div>

                    <h1>Join the BloodBridge<br />Community</h1>

                    <p>
                        Register as a donor or request blood when you
                        need it. Together, we can save more lives.
                    </p>

                    <div className="register-info-card">
                        <h2>1 donation</h2>
                        <span>= up to 3 lives saved</span>
                    </div>

                    <div className="register-benefits">
                        <div>🌍 &nbsp; Active in 340+ partner hospitals</div>
                        <div>⚡ &nbsp; Emergency matches in under 5 minutes</div>
                    </div>
                </div>

            </div>

            {/* RIGHT REGISTRATION FORM */}
            <div className="register-right">

                <div className="register-form-container">

                    <div className="register-logo">
                        <img src="/images/blood_logo.jpg" alt="BloodBridge Logo" />
                        <h2><span>Blood</span>Bridge</h2>
                    </div>

                    <h1>Create account</h1>

                    <p className="register-subtitle">
                        Already registered? <Link to="/login">Sign in</Link>
                    </p>

                    <form className="register-form">

                        {/* DONOR / RECIPIENT SELECTION */}
                        <div className="register-role">
                            <button
                                type="button"
                                className={role === "donor" ? "active" : ""}
                                onClick={() => setRole("donor")}
                            >
                                ♡ Donor
                            </button>

                            <button
                                type="button"
                                className={role === "recipient" ? "active" : ""}
                                onClick={() => setRole("recipient")}
                            >
                                🏥 Recipient
                            </button>
                        </div>

                        <div className="register-fields">

                            <div className="register-field">
                                <label htmlFor="firstName">First Name *</label>
                                <input
                                    id="firstName"
                                    type="text"
                                    placeholder="John"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="lastName">Last Name *</label>
                                <input
                                    id="lastName"
                                    type="text"
                                    placeholder="Doe"
                                    required
                                />
                            </div>

                            <div className="register-field full-width">
                                <label htmlFor="email">Email Address *</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    id="phone"
                                    type="tel"
                                    placeholder="+91 00000 00000"
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="bloodGroup">Blood Group *</label>
                                <select id="bloodGroup" defaultValue="" required>
                                    <option value="" disabled>Select</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                </select>
                            </div>

                            <div className="register-field full-width">
                                <label htmlFor="password">Password *</label>
                                <input
                                    id="password"
                                    type="password"
                                    placeholder="Min. 8 characters"
                                    minLength="8"
                                    required
                                />
                            </div>

                            <div className="register-field full-width">
                                <label htmlFor="confirmPassword">Confirm Password *</label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Repeat password"
                                    minLength="8"
                                    required
                                />
                            </div>

                        </div>

                        <label className="register-terms">
                            <input type="checkbox" required />
                            <span>
                                I agree to the <a href="#terms">Terms of Service</a>
                                {" "}and <a href="#privacy">Privacy Policy</a>
                            </span>
                        </label>

                        <button type="submit" className="register-submit">
                            ♡ Create Account
                        </button>

                    </form>

                </div>
            </div>

        </section>
    );
}

export default Register;
