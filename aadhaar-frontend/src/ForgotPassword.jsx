
import { useState } from "react";
import "./Auth.css";

function ForgotPassword({ onLoginClick }) {

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [otpSent, setOtpSent] = useState(false);
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const API_URL = "http://localhost:8088";

    // Send or Resend OTP
    const sendOtp = async () => {

        if (!email.trim()) {
            setMessage("Please enter your email!");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(
                `${API_URL}/api/auth/forgot-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email.trim()
                    })
                }
            );

            const data = await response.json();

            setMessage(
                data.message || "OTP request completed."
            );

            if (response.ok) {
                setOtpSent(true);
                setOtp("");
            }

        } catch (error) {
            console.error("Send OTP Error:", error);
            setMessage("Backend connection failed!");
        } finally {
            setLoading(false);
        }
    };

    // Reset Password
    const resetPassword = async () => {

        if (!otp.trim() || !newPassword.trim()) {
            setMessage("Please enter OTP and new password!");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(
                `${API_URL}/api/auth/reset-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                        otp: otp.trim(),
                        newPassword: newPassword
                    })
                }
            );

            const data = await response.json();

            setMessage(
                data.message || "Password reset request completed."
            );

            if (response.ok) {
                setIsSuccess(true);

                setTimeout(() => {
                    onLoginClick();
                }, 2000);
            }

        } catch (error) {
            console.error("Reset Password Error:", error);
            setMessage("Backend connection failed!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                <h2>Forgot Password</h2>

                <p className="auth-subtitle">
                    Reset your password using email OTP
                </p>

                {!isSuccess && (
                    <>

                        <input
                            type="email"
                            placeholder="Enter Registered Email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            disabled={otpSent}
                            required
                        />

                        <button
                            type="button"
                            onClick={sendOtp}
                            disabled={loading}
                        >
                            {loading
                                ? "Please wait..."
                                : otpSent
                                    ? "Resend OTP"
                                    : "Send OTP"
                            }
                        </button>

                        {otpSent && (
                            <>

                                <input
                                    type="text"
                                    placeholder="Enter OTP"
                                    value={otp}
                                    onChange={(e) =>
                                        setOtp(e.target.value)
                                    }
                                    maxLength="6"
                                />

                                <input
                                    type="password"
                                    placeholder="Enter New Password"
                                    value={newPassword}
                                    onChange={(e) =>
                                        setNewPassword(e.target.value)
                                    }
                                />

                                <button
                                    type="button"
                                    onClick={resetPassword}
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Please wait..."
                                        : "Reset Password"
                                    }
                                </button>

                            </>
                        )}

                    </>
                )}

                <p>{message}</p>

                {!isSuccess && (
                    <div className="auth-switch">

                        <button
                            type="button"
                            onClick={onLoginClick}
                        >
                            ← Back to Login
                        </button>

                    </div>
                )}

                {isSuccess && (
                    <p>Redirecting to Login...</p>
                )}

            </div>

        </div>
    );
}

export default ForgotPassword;
