
import { useEffect, useState } from "react";
import "./Profile.css";

function Profile({ onBack }) {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProfile = async () => {

            const token = localStorage.getItem("token");

            try {
                const response = await fetch(
                    "http:///api/user/profile",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error("Unable to load profile");
                }

                const data = await response.json();

                setProfile(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();

    }, []);

    if (loading) {
        return <h2>Loading Profile...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="profile-page">

            <div className="profile-card">

                <h2>My Profile</h2>

                <div className="profile-avatar">
                    {profile.username.charAt(0).toUpperCase()}
                </div>

                <div className="profile-details">

                    <p>
                        <strong>User ID:</strong> {profile.id}
                    </p>

                    <p>
                        <strong>Username:</strong> {profile.username}
                    </p>

                    <p>
                        <strong>Email:</strong> {profile.email}
                    </p>

                    <p>
                        <strong>Role:</strong> {profile.role}
                    </p>

                </div>

                <button onClick={onBack}>
                    Back to Dashboard
                </button>

            </div>

        </div>
    );
}

export default Profile;
