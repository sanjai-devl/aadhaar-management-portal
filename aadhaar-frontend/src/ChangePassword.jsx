
import { useState } from "react";
import "./ChangePassword.css";

function ChangePassword({ onBack }) {

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const [loading, setLoading] = useState(false);

    const handleChangePassword = async (e) => {

        e.preventDefault();

        if (newPassword !== confirmPassword) {
            setMessage("New passwords do not match");
            setMessageType("error");
            return;
        }

        const token = localStorage.getItem("token");

        setLoading(true);
        setMessage("");

        try {

            const response = await fetch(
                "http:///api/user/change-password",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        oldPassword,
                        newPassword
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Password change failed");
            }

            setMessage("Password changed successfully!");
            setMessageType("success");

            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (error) {

            setMessage(error.message);
            setMessageType("error");

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="change-password-page">

            <div className="change-password-card">

                <h2>Change Password</h2>

                <form onSubmit={handleChangePassword}>

                    <label>Old Password</label>
                    <input
                        type="password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        required
                    />

                    <label>New Password</label>
                    <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                    />

                    <label>Confirm New Password</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />

                    {message && (
                        <p className={messageType}>
                            {message}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Changing..." : "Change Password"}
                    </button>

                    <button
                        type="button"
                        onClick={onBack}
                    >
                        Back to Dashboard
                    </button>

                </form>

            </div>

        </div>
    );
}

export default ChangePassword;
