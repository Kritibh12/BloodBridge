
import { useState } from "react";
import "./BloodRequest.css";

function BloodRequest() {

    const [urgency, setUrgency] = useState("All Urgency Levels");
    const [bloodGroup, setBloodGroup] = useState("All Blood Types");

    const requests = [
        {
            id: 1,
            group: "O−",
            units: 2,
            hospital: "Mount Sinai Hospital",
            location: "New York",
            time: "2 hours ago",
            urgency: "Critical",
            status: "Open"
        },
        {
            id: 2,
            group: "A+",
            units: 1,
            hospital: "NY-Presbyterian",
            location: "Manhattan",
            time: "5 hours ago",
            urgency: "Urgent",
            status: "Open"
        },
        {
            id: 3,
            group: "B+",
            units: 3,
            hospital: "Bellevue Hospital",
            location: "Midtown",
            time: "1 day ago",
            urgency: "Normal",
            status: "Partially Fulfilled"
        }
    ];

    const filteredRequests = requests.filter((request) => {
        return (
            (urgency === "All Urgency Levels" || request.urgency === urgency) &&
            (bloodGroup === "All Blood Types" || request.group === bloodGroup)
        );
    });

    return (
        <section className="blood-request-page">

            <div className="request-heading">

                <div>
                    <span className="request-badge">COMMUNITY BOARD</span>

                    <h1>Blood Requests</h1>

                    <p>
                        Active requests from hospitals and patients across the network.
                    </p>
                </div>

                <button className="post-request-btn">
                    + Post a Request
                </button>

            </div>

            <div className="request-filters">

                <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                >
                    <option>All Urgency Levels</option>
                    <option>Critical</option>
                    <option>Urgent</option>
                    <option>Normal</option>
                </select>

                <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                >
                    <option>All Blood Types</option>
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(group => (
                        <option key={group}>{group}</option>
                    ))}
                </select>

            </div>

            <div className="request-list">

                {filteredRequests.map((request) => (

                    <div
                        className={`request-card ${request.urgency.toLowerCase()}`}
                        key={request.id}
                    >

                        <div className="blood-group-box">
                            <h2>{request.group}</h2>
                            <span>{request.units} {request.units === 1 ? "unit" : "units"}</span>
                        </div>

                        <div className="request-details">

                            <h3>{request.hospital}</h3>

                            <p className="request-location">
                                <i className="fa-solid fa-location-dot"></i>
                                {request.location}
                                <span> · </span>
                                <i className="fa-regular fa-clock"></i>
                                {request.time}
                            </p>

                            <div className="request-tags">

                                <span className={`urgency-tag ${request.urgency.toLowerCase()}`}>
                                    <span className="status-dot"></span>
                                    {request.urgency}
                                </span>

                                <span className="request-status">
                                    {request.status}
                                </span>

                            </div>

                        </div>

                        <button
                            className="help-btn"
                            onClick={() => alert("Thank you for offering to help!")}
                        >
                            I Can Help →
                        </button>

                    </div>

                ))}

                {filteredRequests.length === 0 && (
                    <p className="no-requests">
                        No blood requests found.
                    </p>
                )}

            </div>

        </section>
    );
}

export default BloodRequest;
