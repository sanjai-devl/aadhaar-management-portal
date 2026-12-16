
import { useState } from "react";
import "./Auth.css";

// Spring Boot Backend URL
const API_URL = "http://localhost:8088";

function Login({
    onLoginSuccess,
    onRegisterClick,
    onHomeClick,
    onForgotPassword
}) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${API_URL}/api/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem("token", data.token);

                alert("Login Successful!");

                onLoginSuccess();

            } else {

                alert(
                    data.message ||
                    "Invalid Username or Password!"
                );
            }

        } catch (error) {

            console.error("Login error:", error);

            alert(
                "Backend connection failed! Check Spring Boot server."
            );
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                <h2>Login</h2>

                <p className="auth-subtitle">
                    Aadhaar Management System
                </p>

                <form onSubmit={handleLogin}>

                    <input
                        type="text"
                        placeholder="Enter Username"
                        value={username}
                        onChange={(e) =>
                            setUsername(e.target.value)
                        }
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

                <div className="auth-switch">

                    <button
                        type="button"
                        onClick={onForgotPassword}
                    >
                        Forgot Password?
                    </button>

                </div>

                <div className="auth-switch">

                    Don't have an account?

                    <button
                        type="button"
                        onClick={onRegisterClick}
                    >
                        Register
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

export default Login;
