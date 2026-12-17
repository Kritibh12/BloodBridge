
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Findblood.css";

const donors = [
    {
        id: 1,
        name: "Sarah Mitchell",
        location: "New York",
        blood: "O+",
        distance: "1.2 km",
        donation: "6 months ago",
        available: true,
        urgency: "normal"
    },
    {
        id: 2,
        name: "James Rodriguez",
        location: "Brooklyn",
        blood: "A+",
        distance: "2.8 km",
        donation: "4 months ago",
        available: true,
        urgency: "urgent"
    },
    {
        id: 3,
        name: "Emily Chen",
        location: "Queens",
        blood: "B+",
        distance: "4.1 km",
        donation: "3 months ago",
        available: false,
        urgency: "normal"
    },
    {
        id: 4,
        name: "Michael Johnson",
        location: "Manhattan",
        blood: "O-",
        distance: "0.9 km",
        donation: "8 months ago",
        available: true,
        urgency: "critical"
    },
    {
        id: 5,
        name: "Priya Sharma",
        location: "Bronx",
        blood: "AB+",
        distance: "5.3 km",
        donation: "5 months ago",
        available: true,
        urgency: "urgent"
    },
    {
        id: 6,
        name: "David Park",
        location: "Staten Island",
        blood: "B-",
        distance: "7.6 km",
        donation: "7 months ago",
        available: false,
        urgency: "normal"
    }
];

function FindBlood() {

    const [bloodType, setBloodType] = useState("All Blood Types");
    const [location, setLocation] = useState("");
    const [urgency, setUrgency] = useState("All Levels");
    const [availableOnly, setAvailableOnly] = useState(false);
    const [searchApplied, setSearchApplied] = useState(false);

    const filteredDonors = donors.filter((donor) => {

        const matchBlood =
            bloodType === "All Blood Types" || donor.blood === bloodType;

        const matchLocation =
            donor.location.toLowerCase().includes(location.toLowerCase());

        const matchAvailability =
            !availableOnly || donor.available;

        const matchUrgency =
            urgency === "All Levels" || donor.urgency === urgency;

        return (
            matchBlood &&
            matchLocation &&
            matchAvailability &&
            matchUrgency
        );
    });

    return (
        <div className="find-blood-page">

            {/* Search Section */}
            <section className="find-blood-section">

                <span className="find-blood-badge">FIND BLOOD</span>

                <h1>Search Blood Donors</h1>

                <p className="find-blood-description">
                    Find compatible donors near you. Filter by blood type,
                    location, or urgency.
                </p>

                <div className="donor-search-box">

                    <div className="search-field">
                        <label>Blood Type</label>
                        <select
                            value={bloodType}
                            onChange={(e) => setBloodType(e.target.value)}
                        >
                            <option>All Blood Types</option>
                            <option>A+</option>
                            <option>A-</option>
                            <option>B+</option>
                            <option>B-</option>
                            <option>AB+</option>
                            <option>AB-</option>
                            <option>O+</option>
                            <option>O-</option>
                        </select>
                    </div>

                    <div className="search-field">
                        <label>Location</label>
                        <input
                            type="text"
                            placeholder="Enter city or zip code"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <div className="search-field">
                        <label>Urgency</label>
                        <select
                            value={urgency}
                            onChange={(e) => setUrgency(e.target.value)}
                        >
                            <option value="All Levels">All Levels</option>
                            <option value="critical">Critical (24 hours)</option>
                            <option value="urgent">Urgent (3 days)</option>
                            <option value="normal">Normal</option>
                        </select>
                    </div>

                    <button
                        className="search-donors-btn"
                        onClick={() => setSearchApplied(true)}
                    >
                        🔍 Search Donors
                    </button>

                    <label className="available-checkbox">
                        <input
                            type="checkbox"
                            checked={availableOnly}
                            onChange={(e) => setAvailableOnly(e.target.checked)}
                        />
                        Show available donors only
                    </label>

                </div>
            </section>

            {/* Donor Results */}
            <section className="donor-results">

                <div className="donor-results-heading">
                    <h3>Found {filteredDonors.length} donors</h3>

                    <Link to="/register" className="post-request-btn">
                        + Post Blood Request
                    </Link>
                </div>

                <div className="donor-grid">

                    {filteredDonors.length > 0 ? (
                        filteredDonors.map((donor) => (
                            <div className="donor-card" key={donor.id}>

                                <div className="donor-card-top">

                                    <div className="donor-avatar">
                                        {donor.name
                                            .split(" ")
                                            .map((word) => word[0])
                                            .join("")}
                                    </div>

                                    <div className="donor-info">
                                        <h3>{donor.name}</h3>
                                        <p>{donor.location}</p>
                                    </div>

                                    <div className="donor-blood-group">
                                        {donor.blood}
                                    </div>

                                </div>

                                <div className="donor-details">
                                    <span>📍 {donor.distance}</span>
                                    <span>🩸 {donor.donation}</span>
                                </div>

                                <div className="donor-card-bottom">

                                    <span className={
                                        donor.available
                                            ? "donor-available"
                                            : "donor-unavailable"
                                    }>
                                        ● {donor.available
                                            ? "Available"
                                            : "Unavailable"}
                                    </span>

                                    {donor.available && (
                                        <Link to="/login" className="contact-donor-btn">
                                            📞 Contact
                                        </Link>
                                    )}

                                </div>

                            </div>
                        ))
                    ) : (
                        <p className="no-donors">
                            No donors found. Try changing your filters.
                        </p>
                    )}

                </div>

            </section>

        </div>
    );
}

export default FindBlood;
