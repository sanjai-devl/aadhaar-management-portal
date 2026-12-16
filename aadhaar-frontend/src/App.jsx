
import { useState } from "react";

import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import AdminDashboard from "./AdminDashboard";
import ForgotPassword from "./ForgotPassword";

const API_URL = "http://localhost:8088";

function App() {

    const [page, setPage] = useState("home");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);

    const handleLoginSuccess = async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Login token not found. Please login again.");
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/api/admin/users/count`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.ok) {
                setIsAdmin(true);
            } else if (
                response.status === 403 ||
                response.status === 401
            ) {
                setIsAdmin(false);
            } else {
                console.error(
                    "Role checking failed:",
                    response.status
                );
                setIsAdmin(false);
            }

            setIsLoggedIn(true);

        } catch (error) {
            console.error("Backend connection failed:", error);
            alert("Backend connection failed! Check Spring Boot server.");
        }
    };

    const handleLogout = () => {

        localStorage.removeItem("token");

        setIsLoggedIn(false);
        setIsAdmin(false);
        setPage("home");
    };

    if (isLoggedIn) {

        return isAdmin
            ? <AdminDashboard onLogout={handleLogout} />
            : <Dashboard onLogout={handleLogout} />;
    }

    if (page === "login") {

        return (
            <Login
                onLoginSuccess={handleLoginSuccess}
                onRegisterClick={() => setPage("register")}
                onHomeClick={() => setPage("home")}
                onForgotPassword={() => setPage("forgot")}
            />
        );
    }

    if (page === "forgot") {

        return (
            <ForgotPassword
                onLoginClick={() => setPage("login")}
            />
        );
    }

    if (page === "register") {

        return (
            <Register
                onLoginClick={() => setPage("login")}
                onRegisterSuccess={() => setPage("login")}
                onHomeClick={() => setPage("home")}
            />
        );
    }

    return (
        <Home
            onLoginClick={() => setPage("login")}
            onRegisterClick={() => setPage("register")}
        />
    );
}

export default App;
