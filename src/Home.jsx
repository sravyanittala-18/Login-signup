import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <h2 className="welcome-text">Welcome to the Dashboard!</h2>
            <p>You have successfully logged in.</p>
            <button
                className="back-btn"
                onClick={() => navigate("/login")}
            >
                Log Out / Back to Auth
            </button>
        </div>
    );
}

export default Home;
