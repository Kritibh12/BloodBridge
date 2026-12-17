
import { useState } from "react";
import "./Donate.css";

function Donate() {
    const [step, setStep] = useState(1);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        bloodGroup: "",
        weight: "",
        city: "",
        lastDonation: "",
        health: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const nextStep = (e) => {
        e.preventDefault();
        setStep(step + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const previousStep = () => {
        setStep(step - 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Your donor registration has been submitted successfully!");
    };

    return (
        <section className="donate-page">

            <div className="donate-heading">
                <span className="donate-badge">BECOME A DONOR</span>
                <h1>Donor Registration</h1>
                <p>
                    Join our network and help save lives. Complete the form
                    below to register as a donor.
                </p>
            </div>

            <div className="donate-layout">

                {/* Registration Form */}
                <div className="donate-form-card">

                    <div className="step-progress">
                        {[1, 2, 3].map((number) => (
                            <div className="progress-item" key={number}>
                                <div className={`step-circle ${step >= number ? "active" : ""}`}>
                                    {number}
                                </div>
                                {number !== 3 && (
                                    <div className={`step-line ${step > number ? "active" : ""}`}></div>
                                )}
                            </div>
                        ))}

                        <span>Step {step} of 3</span>
                    </div>

                    <form onSubmit={step === 3 ? handleSubmit : nextStep}>

                        {step === 1 && (
                            <div className="form-step">
                                <h2>Personal Information</h2>

                                <div className="form-grid">

                                    <div className="form-group">
                                        <label>First Name *</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            placeholder="John"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Last Name *</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            placeholder="Doe"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group full-width">
                                        <label>Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group full-width">
                                        <label>Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="+91 00000 00000"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Date of Birth *</label>
                                        <input
                                            type="date"
                                            name="dob"
                                            value={formData.dob}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Gender *</label>
                                        <select
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="form-step">
                                <h2>Donation Information</h2>

                                <div className="form-grid">

                                    <div className="form-group">
                                        <label>Blood Group *</label>
                                        <select
                                            name="bloodGroup"
                                            value={formData.bloodGroup}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select blood group</option>
                                            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(group => (
                                                <option key={group} value={group}>{group}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Weight (kg) *</label>
                                        <input
                                            type="number"
                                            name="weight"
                                            placeholder="Enter weight"
                                            min="1"
                                            value={formData.weight}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group full-width">
                                        <label>City *</label>
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="Enter your city"
                                            value={formData.city}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group full-width">
                                        <label>Last Blood Donation</label>
                                        <input
                                            type="date"
                                            name="lastDonation"
                                            value={formData.lastDonation}
                                            onChange={handleChange}
                                        />
                                    </div>

                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="form-step">
                                <h2>Health Information</h2>

                                <p className="health-description">
                                    Please confirm that you have reviewed
                                    the donor eligibility requirements.
                                </p>

                                <div className="health-question">
                                    <label>
                                        Do you currently have any medical
                                        condition that may affect blood donation?
                                    </label>

                                    <select
                                        name="health"
                                        value={formData.health}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select an option</option>
                                        <option value="No">No</option>
                                        <option value="Yes">Yes</option>
                                    </select>
                                </div>

                                <p className="health-note">
                                    Your information will be reviewed by
                                    the blood donation team. Final eligibility
                                    must be confirmed by qualified medical staff.
                                </p>
                            </div>
                        )}

                        <div className="form-buttons">

                            {step > 1 && (
                                <button
                                    type="button"
                                    className="previous-btn"
                                    onClick={previousStep}
                                >
                                    ← Previous
                                </button>
                            )}

                            <button type="submit" className="next-btn">
                                {step === 3 ? "Submit Registration" : "Next Step →"}
                            </button>

                        </div>

                    </form>
                </div>

                {/* Right Side */}
                <aside className="donate-sidebar">

                    <div className="eligibility-card">
                        <h2>Eligibility Checklist</h2>

                        <ul>
                            <li><span className="check">✓</span> Age between 18 and 65 years</li>
                            <li><span className="check">✓</span> Weight at least 50 kg (110 lbs)</li>
                            <li><span className="check">✓</span> Hemoglobin meets the required level</li>
                            <li><span className="check">✓</span> Blood pressure within normal range (90–160 / 60–100)</li>
                            <li><span className="cross">✗</span> No tattoo or piercing in the past 6 months</li>
                            <li><span className="cross">✗</span> No major surgery in the past 6 months</li>
                            <li><span className="cross">✗</span> Not currently pregnant or breastfeeding</li>
                        </ul>

                        <p className="eligibility-note">
                            These are general screening guidelines, not a
                            final eligibility decision. Medical staff will
                            assess your eligibility.
                        </p>
                    </div>

                    <div className="donate-fact-card">
                        <i className="fa-solid fa-droplet"></i>
                        <h2>Did you know?</h2>
                        <p>
                            One blood donation can save up to 3 lives.
                            Healthy adults can donate every 56 days,
                            subject to medical eligibility.
                        </p>
                    </div>

                </aside>

            </div>
        </section>
    );
}

export default Donate;
