
import { useState, useEffect } from "react";
import "./Dashboard.css";
import Profile from "./Profile";
import ChangePassword from "./ChangePassword";

const API_URL = "http://localhost:8088";

function Dashboard() {

    const [aadhaarList, setAadhaarList] = useState([]);

    const [showRecords, setShowRecords] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [showUpdateForm, setShowUpdateForm] = useState(false);
    const [showUpdateFields, setShowUpdateFields] = useState(false);
    const [showSearchForm, setShowSearchForm] = useState(false);
    const [showSearchResults, setShowSearchResults] = useState(false);

    const [showProfile, setShowProfile] = useState(false);
    const [showChangePassword, setShowChangePassword] = useState(false);

    const [fullName, setFullName] = useState("");
    const [aadhaarReference, setAadhaarReference] = useState("");
    const [address, setAddress] = useState("");

    const [updateId, setUpdateId] = useState("");
    const [updateFullName, setUpdateFullName] = useState("");
    const [updateAadhaarReference, setUpdateAadhaarReference] = useState("");
    const [updateAddress, setUpdateAddress] = useState("");

    const [searchType, setSearchType] = useState("name");
    const [searchValue, setSearchValue] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [loading, setLoading] = useState(false);

    const showMessage = (text, type) => {
        setMessage(text);
        setMessageType(type);
    };

    const getHeaders = () => ({
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
    });

    // VIEW ALL RECORDS
    const handleViewRecords = async () => {

        setLoading(true);

        try {

            const response = await fetch(
                `${API_URL}/api/aadhaar`,
                {
                    method: "GET",
                    headers: getHeaders()
                }
            );

            if (!response.ok) {
                showMessage(
                    "Unable to load records. Status: " + response.status,
                    "error"
                );
                return;
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                console.error("Unexpected API response:", data);
                showMessage("Invalid records response from backend!", "error");
                return;
            }

            setAadhaarList(data);
            setShowRecords(true);
            setShowSearchResults(false);

            if (data.length === 0) {
                showMessage("No Records Found. Please add a record.", "error");
            } else {
                showMessage("Aadhaar records loaded successfully!", "success");
            }

        } catch (error) {

            console.error("View records error:", error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // ADD AADHAAR
    const handleAddAadhaar = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const response = await fetch(
                `${API_URL}/api/aadhaar`,
                {
                    method: "POST",
                    headers: getHeaders(),
                    body: JSON.stringify({
                        fullName,
                        aadhaarReference,
                        address
                    })
                }
            );

            if (!response.ok) {
                showMessage(
                    "Aadhaar addition failed! Status: " + response.status,
                    "error"
                );
                return;
            }

            setFullName("");
            setAadhaarReference("");
            setAddress("");
            setShowForm(false);

            showMessage("Aadhaar added successfully!", "success");

            await handleViewRecords();

        } catch (error) {

            console.error("Add Aadhaar error:", error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // SEARCH AADHAAR BY ID FOR UPDATE
    const handleSearchAadhaar = async () => {

        if (!updateId.trim()) {
            showMessage("Please enter Aadhaar ID!", "error");
            return;
        }

        setLoading(true);

        try {

            const response = await fetch(
                `${API_URL}/api/aadhaar/${updateId}`,
                {
                    method: "GET",
                    headers: getHeaders()
                }
            );

            if (!response.ok) {

                setShowUpdateFields(false);

                showMessage(
                    "Aadhaar record not found or access denied! Status: " +
                    response.status,
                    "error"
                );

                return;
            }

            const data = await response.json();

            setUpdateFullName(data.fullName);
            setUpdateAadhaarReference(data.aadhaarReference);
            setUpdateAddress(data.address);

            setShowUpdateFields(true);

            showMessage("Aadhaar record found!", "success");

        } catch (error) {

            console.error("Search Aadhaar error:", error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // UPDATE AADHAAR
    const handleUpdateAadhaar = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const response = await fetch(
                `${API_URL}/api/aadhaar/${updateId}`,
                {
                    method: "PUT",
                    headers: getHeaders(),
                    body: JSON.stringify({
                        fullName: updateFullName,
                        aadhaarReference: updateAadhaarReference,
                        address: updateAddress
                    })
                }
            );

            if (!response.ok) {

                showMessage(
                    "Update failed! Status: " + response.status,
                    "error"
                );

                return;
            }

            setShowUpdateFields(false);
            setShowUpdateForm(false);
            setUpdateId("");

            showMessage("Aadhaar updated successfully!", "success");

            await handleViewRecords();

        } catch (error) {

            console.error("Update Aadhaar error:", error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // SEARCH BY NAME / REFERENCE / ADDRESS
    const handleSearchRecords = async (e) => {

        e.preventDefault();

        if (!searchValue.trim()) {
            showMessage("Please enter a search value!", "error");
            return;
        }

        setLoading(true);

        try {

            const endpoint = {
                name: "name",
                reference: "reference",
                address: "address"
            };

            const url =
                `${API_URL}/api/aadhaar/search/${endpoint[searchType]}` +
                `?${searchType}=${encodeURIComponent(searchValue.trim())}`;

            const response = await fetch(
                url,
                {
                    method: "GET",
                    headers: getHeaders()
                }
            );

            if (!response.ok) {

                showMessage(
                    "Search failed! Status: " + response.status,
                    "error"
                );

                return;
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                console.error("Unexpected search response:", data);
                showMessage("Invalid search response from backend!", "error");
                return;
            }

            setSearchResults(data);
            setShowSearchResults(true);
            setShowRecords(false);

            if (data.length === 0) {

                showMessage("No matching records found!", "error");

            } else {

                showMessage(
                    data.length + " matching record(s) found!",
                    "success"
                );
            }

        } catch (error) {

            console.error("Search records error:", error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // LOGOUT
    const handleLogout = () => {

        localStorage.removeItem("token");

        window.location.reload();
    };

    // LOAD DASHBOARD DATA
    useEffect(() => {
        handleViewRecords();
    }, []);

    // PROFILE PAGE
    if (showProfile) {

        return (
            <Profile
                onBack={() => setShowProfile(false)}
            />
        );
    }

    // CHANGE PASSWORD PAGE
    if (showChangePassword) {

        return (
            <ChangePassword
                onBack={() => setShowChangePassword(false)}
            />
        );
    }

    return (

        <div className="dashboard-container">

            {/* HEADER */}
            <div className="dashboard-header">

                <div>
                    <h1 className="dashboard-title">
                        Aadhaar Management System
                    </h1>

                    <p>Welcome to Dashboard</p>
                </div>

                <div className="dashboard-actions">

                    <button onClick={() => setShowProfile(true)}>
                        My Profile
                    </button>

                    <button onClick={() => setShowChangePassword(true)}>
                        Change Password
                    </button>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>

            <div className="dashboard-content">

                {/* MESSAGE */}
                {message && (

                    <div
                        role="alert"
                        style={{
                            padding: "12px",
                            marginBottom: "15px",
                            borderRadius: "6px",

                            backgroundColor:
                                messageType === "success"
                                    ? "#d4edda"
                                    : "#f8d7da",

                            color:
                                messageType === "success"
                                    ? "#155724"
                                    : "#721c24"
                        }}
                    >
                        {message}
                    </div>
                )}

                {/* STATISTICS */}
                <div className="stats-container">

                    <div className="stats-card">

                        <h3>My Aadhaar Records</h3>

                        <h1>{aadhaarList.length}</h1>

                        <p>My Registered Records</p>

                    </div>

                </div>

                {/* DASHBOARD BUTTONS */}
                <div className="dashboard-actions">

                    <button
                        onClick={handleViewRecords}
                        disabled={loading}
                    >
                        View Records
                    </button>

                    <button
                        onClick={() => {

                            setShowForm(!showForm);
                            setShowRecords(false);
                            setShowUpdateForm(false);
                            setShowSearchForm(false);
                            setShowSearchResults(false);
                            setMessage("");

                        }}
                    >
                        Add New Aadhaar
                    </button>

                    <button
                        onClick={() => {

                            setShowUpdateForm(!showUpdateForm);
                            setShowForm(false);
                            setShowRecords(false);
                            setShowSearchForm(false);
                            setShowSearchResults(false);
                            setShowUpdateFields(false);
                            setMessage("");

                        }}
                    >
                        Update Aadhaar
                    </button>

                    <button
                        onClick={() => {

                            setShowSearchForm(!showSearchForm);
                            setShowForm(false);
                            setShowUpdateForm(false);
                            setShowRecords(false);
                            setShowSearchResults(false);
                            setMessage("");

                        }}
                    >
                        Search Aadhaar
                    </button>

                </div>

                {loading && <p>Loading...</p>}

                {/* ADD AADHAAR FORM */}
                {showForm && (

                    <div className="form-card">

                        <h2>Add New Aadhaar</h2>

                        <form onSubmit={handleAddAadhaar}>

                            <input
                                type="text"
                                placeholder="Full Name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                            />

                            <input
                                type="text"
                                placeholder="Aadhaar Reference"
                                value={aadhaarReference}
                                onChange={(e) =>
                                    setAadhaarReference(e.target.value)
                                }
                                required
                            />

                            <input
                                type="text"
                                placeholder="Address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                            />

                            <button
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Adding..." : "Add Aadhaar"}
                            </button>

                        </form>

                    </div>
                )}

                {/* UPDATE AADHAAR FORM */}
                {showUpdateForm && (

                    <div className="form-card">

                        <h2>Search Aadhaar by ID</h2>

                        <input
                            type="number"
                            placeholder="Enter Aadhaar ID"
                            value={updateId}
                            onChange={(e) => setUpdateId(e.target.value)}
                        />

                        <button
                            onClick={handleSearchAadhaar}
                            disabled={loading}
                        >
                            Search
                        </button>

                        {showUpdateFields && (

                            <form onSubmit={handleUpdateAadhaar}>

                                <h3>Update Details</h3>

                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={updateFullName}
                                    onChange={(e) =>
                                        setUpdateFullName(e.target.value)
                                    }
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Aadhaar Reference"
                                    value={updateAadhaarReference}
                                    onChange={(e) =>
                                        setUpdateAadhaarReference(e.target.value)
                                    }
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Address"
                                    value={updateAddress}
                                    onChange={(e) =>
                                        setUpdateAddress(e.target.value)
                                    }
                                    required
                                />

                                <button
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? "Updating..." : "Update Aadhaar"}
                                </button>

                            </form>
                        )}

                    </div>
                )}

                {/* SEARCH FORM */}
                {showSearchForm && (

                    <div className="form-card">

                        <h2>Search Aadhaar Records</h2>

                        <form onSubmit={handleSearchRecords}>

                            <select
                                value={searchType}
                                onChange={(e) => setSearchType(e.target.value)}
                            >
                                <option value="name">
                                    Search by Name
                                </option>

                                <option value="reference">
                                    Search by Aadhaar Reference
                                </option>

                                <option value="address">
                                    Search by Address
                                </option>

                            </select>

                            <input
                                type="text"
                                placeholder="Enter search value"
                                value={searchValue}
                                onChange={(e) =>
                                    setSearchValue(e.target.value)
                                }
                                required
                            />

                            <button
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Searching..." : "Search Aadhaar"}
                            </button>

                        </form>

                    </div>
                )}

                {/* SEARCH RESULTS */}
                {showSearchResults && (

                    <div className="table-card">

                        <h2>Search Results</h2>

                        <table className="records-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Full Name</th>
                                    <th>Aadhaar Reference</th>
                                    <th>Address</th>
                                </tr>
                            </thead>

                            <tbody>

                                {searchResults.length > 0 ? (

                                    searchResults.map((item) => (

                                        <tr key={item.id}>
                                            <td>{item.id}</td>
                                            <td>{item.fullName}</td>
                                            <td>{item.aadhaarReference}</td>
                                            <td>{item.address}</td>
                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="4">
                                            No Matching Records Found
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>
                )}

                {/* ALL RECORDS */}
                {showRecords && (

                    <div className="table-card">

                        <h2>My Aadhaar Records</h2>

                        <table className="records-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Full Name</th>
                                    <th>Aadhaar Reference</th>
                                    <th>Address</th>
                                </tr>
                            </thead>

                            <tbody>

                                {aadhaarList.length > 0 ? (

                                    aadhaarList.map((item) => (

                                        <tr key={item.id}>
                                            <td>{item.id}</td>
                                            <td>{item.fullName}</td>
                                            <td>{item.aadhaarReference}</td>
                                            <td>{item.address}</td>
                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="4">
                                            No Records Found
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

        </div>
    );
}

export default Dashboard;
