import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./Login";
import Signup from "./Signup";
import Home from "./Home";
import "./App.css";


function App() {
    return (
        <Router>
            <div className="page-wrapper">
                <ToastContainer position="top-right" />
                <div className="auth-box">
                    <h1 className="app-title">AuthApp</h1>


                    <div className="tabs">
                        <Link to="/login" className="tab">Login</Link>
                        <Link to="/signup" className="tab">Signup</Link>
                    </div>


                    <Routes>
                        <Route path="/" element={<Login />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/home" element={<Home />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}
export default App;