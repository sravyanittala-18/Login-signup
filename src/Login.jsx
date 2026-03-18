import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./App.css";

function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        if (loading) return;

        // Clear all active toasts
        toast.dismiss();

        const trimmedEmail = form.email.trim();
        const trimmedPassword = form.password.trim();

        if (!trimmedEmail || !trimmedPassword) {
            toast.warn("Please fill in all fields!", { autoClose: 1500 });
            return;
        }

        // Case-insensitive check for email, exact match for password
        if (trimmedEmail.toLowerCase() === "test@example.com" && trimmedPassword === "123456") {
            setLoading(true);
            toast.success("Login successful!", { autoClose: 2000 });
            setTimeout(() => {
                navigate("/home");
                setLoading(false);
            }, 2000);
        } else {
            toast.error("Invalid credentials!", { autoClose: 2000 });
            setLoading(false); // Ensure loading is reset if it was set
        }
    };


    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
            />
            <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
            />
            <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
            </button>
            <p className="demo-text">Demo: <b>test@example.com</b> / <b>123456</b></p>
        </form>
    );
}
export default Login;