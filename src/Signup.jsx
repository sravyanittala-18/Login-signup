import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./App.css";


function Signup() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "", confirm: "" });


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.email || !form.password || !form.confirm) {
            toast.warn("Please fill in all fields!", { autoClose: 1500 });
            return;
        }


        if (form.password !== form.confirm) {
            toast.error("Passwords do not match!", { autoClose: 2000 });
            return;
        }


        toast.success("Signup successful!", { autoClose: 2000 });
        setTimeout(() => {
            navigate("/login");
        }, 2000);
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
            <input
                type="password"
                name="confirm"
                placeholder="Confirm Password"
                value={form.confirm}
                onChange={handleChange}
            />
            <button type="submit">Signup</button>
        </form>
    );
}
export default Signup;