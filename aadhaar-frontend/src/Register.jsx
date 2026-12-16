
import { useState } from "react";
import "./Auth.css";

const API_URL = "http://localhost:8080";

function Register({ onLoginClick, onHomeClick }) {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${API_URL}/api/auth/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: username.trim(),
                        email: email.trim(),
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Account Created Successfully!");

                setUsername("");
                setEmail("");
                setPassword("");

                if (onLoginClick) {
                    onLoginClick();
                }

            } else {
                alert(data.message || "Registration Failed!");
            }

        } catch (error) {
            console.error("Register Error:", error);
            alert("Backend connection failed! Check Spring Boot server.");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h2>Create Account</h2>

                <p className="auth-subtitle">
                    Aadhaar Management System
                </p>

                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        placeholder="Enter Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                    />

                    <button type="submit">
                        Register
                    </button>

                </form>

                <div className="auth-switch">
                    Already have an account?

                    <button
                        type="button"
                        onClick={onLoginClick}
                    >
                        Login
                    </button>
                </div>

                <div className="auth-switch">
                    <button
                        type="button"
                        onClick={onHomeClick}
                    >
                        ← Back to Home
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Register;
