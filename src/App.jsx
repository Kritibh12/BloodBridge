import { useState } from "react";
import "./App.css";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Findblood from "./pages/Findblood";
import Donate from "./pages/Donate";
import BloodRequest from "./pages/BloodRequest";


function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <> 
      


      <section className="Hero-banner">

        <div id="hero-txt">
          <h2>Donate Blood,<br /> Save a Life</h2>
          <p>BloodBridge connects generous donors with patients who need blood urgently. Your single donation can save up to three lives. Be a hero today.</p>
          <div id="blood-btn">
            <button id="find-blood">
              <i className="fa-solid fa-magnifying-glass"></i> Find Blood</button>
            <button id="donate-blood"><i className="fa-solid fa-heart"></i> Donate Blood</button>
          </div>
        </div>

        <div id="hero-img"><img src="/images/hero-img.jpg"></img>
          <div id="urgent-card">
            <i className="fa-solid fa-droplet"></i>

            <div>
              <h4>Urgent Need</h4>
              <p>O- Blood Required</p>
            </div>
          </div>
        </div>


      </section>

      <section className="why-choose">
        <span className="section-badge">
          WHY CHOOSE US
        </span>
        <h2>Why BloodBridge?</h2>

        <p>We've built the most reliable, fastest, and safest platform for blood<br></br> donation in the country</p>

        <div className="feature-container">
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fa-solid fa-droplet"></i>
            </div>

            <h3>Real-Time Availability</h3>
            <p>
              See live blood availability across hospitals and blood
              banks near you, updated in real-time.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fa-regular fa-clock"></i>
            </div>
            <h3>Fast Emergency Response</h3>
            <p>
              Critical requests are prioritized and matched with
              compatible donors within minutes.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fa-solid fa-users"></i>
            </div>
            <h3>Verified Donor Network</h3>
            <p>
              Every donor is screened and verified. You can trust
              the quality and safety of donations.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">

              <i className="fa-solid fa-desktop"></i>
            </div>
            <h3>Transparent Tracking</h3>
            <p>
              Track your donation request status end-to-end, from
              submission to transfusion confirmation.
            </p>
          </div>
        </div>

      </section>
      <section className="blood-status">
        <span className="section-badge">AVAILABILITY</span>
        <h2>Blood Group Status</h2>
        <p>Live inventory across our network. Find available donors for any<br></br> blood type.</p>
        <div className="blood-container">
          <button className="blood-group"
            onClick={() => console.log("Search A+ Donors")}>
            <h3>A+</h3>
            <p>142 donors</p>
            <span className="available">● Available</span>

          </button>
          <button
            className="blood-group"
            onClick={() => console.log("Search A- donors")}
          >
            <h3>A−</h3>
            <p>38 donors</p>
            <span className="available">● Available</span>
          </button>
          <button
            className="blood-group"
            onClick={() => console.log("Search B+ donors")}
          >
            <h3>B+</h3>
            <p>96 donors</p>
            <span className="available">● Available</span>
          </button>
          <button
            className="blood-group disabled"
            disabled
          >
            <h3>B−</h3>
            <p>7 donors</p>
            <span className="low-stock">● Low Stock</span>
          </button>
          <button
            className="blood-group"
            onClick={() => console.log("Search AB+ donors")}
          >
            <h3>AB+</h3>
            <p>54 donors</p>
            <span className="available">● Available</span>
          </button>
          <button
            className="blood-group disabled"
            disabled
          >
            <h3>AB−</h3>
            <p>3 donors</p>
            <span className="low-stock">● Low Stock</span>
          </button>
          <button
            className="blood-group"
            onClick={() => console.log("Search O+ donors")}
          >
            <h3>O+</h3>
            <p>218 donors</p>
            <span className="available">● Available</span>
          </button>
          <button
            className="blood-group"
            onClick={() => console.log("Search O- donors")}
          >
            <h3>O−</h3>
            <p>61 donors</p>
            <span className="available">● Available</span>
          </button>

        </div>
        <button
          className="blood-search-btn"
          onClick={() => console.log("Search all blood types")}
        >
          Search All Blood Types ⟶
        </button>
      </section>
      <section className="working-section">
        <span className="section-badge">SIMPLE PROCESS</span>
        <h2>How It Works</h2>
        <p>Three simple steps stand between you and saving a life.</p>
        <div className="working-steps">
          <div className="step">
            <h2>01</h2>
            <h3>Register as Donor</h3>
            <p>Create your profile, verify your blood type, and set your availability. It takes under 3 minutes.</p>

          </div>
          <div className="step" style={{ backgroundColor: "#c31515", color: "white" }}>
            <h2 style={{ color: "#D94A64" }}>02</h2>
            <h3>Get Matched</h3>
            <p style={{ color: "#ffffffc7" }}>Our system instantly matches compatible donors with nearby patients in need. You receive an alert immediately. </p>

          </div>
          <div className="step">
            <h2>03</h2>
            <h3>Donate & Save</h3>
            <p>Visit the designated hospital or blood bank, donate, and receive confirmation — you've just saved a life.</p>
          </div>
        </div>
      </section>
      <section className="history-section">
        <div className="history-box">
        <i className="fa-solid fa-droplet"></i>
        <h2>12,400+</h2>
        <p>Registered Donors</p>
    </div>
     <div className="history-box">
        <i className="fa-solid fa-square-check"></i>
        <h2>5,800+</h2>
        <p>Requests Fulfilled</p>
    </div>
     <div className="history-box">
        <i className="fa-solid fa-heart"></i>
        <h2>9,200+</h2>
        <p>Lives Saved</p>
    </div>
      <div className="history-box">
        <i className="fa-solid fa-hospital"></i>
        <h2>340+</h2>
        <p>Partner Hospitals</p>
    </div>
          </section>

      <section className="footer">

        <section className="footer-content1">
          <div className="icon"><i className="fa-solid fa-droplet"></i></div>
          <div className="content">
            <h2>Ready to make Difference?</h2>
            <p>Every 2 seconds, someone in the US needs blood. Your single<br></br> donation can help up to 3 patients. Sign up as a donor today — it only<br></br> takes a few minutes.</p>
          </div>
          <button className="btn1">Become a Donor</button>
          <button className="btn2">Blood Request</button>
        </section>

       
      </section>
    </>


  );
}


function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
           <Route path="/register" element={<Register />} />
           <Route path="/find-blood" element={<Findblood />} />
           <Route path="/donate" element={<Donate />} />
           <Route path="/blood-request" element={<BloodRequest />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;