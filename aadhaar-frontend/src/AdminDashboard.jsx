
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

    // VIEW RECORDS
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
                showMessage("Unable to load records. Status: " + response.status, "error");
                return;
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                showMessage("Invalid response from backend!", "error");
                return;
            }

            setAadhaarList(data);
            setShowRecords(true);
            setShowSearchResults(false);

            showMessage(
                data.length > 0
                    ? "Records loaded successfully!"
                    : "No Records Found",
                data.length > 0 ? "success" : "error"
            );

        } catch (error) {

            console.error(error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // ADD RECORD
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
                showMessage("Add failed! Status: " + response.status, "error");
                return;
            }

            setFullName("");
            setAadhaarReference("");
            setAddress("");
            setShowForm(false);

            showMessage("Aadhaar added successfully!", "success");

            await handleViewRecords();

        } catch (error) {

            console.error(error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // SEARCH RECORD BY ID FOR UPDATE
    const handleSearchAadhaar = async () => {

        if (!updateId.trim()) {
            showMessage("Enter record ID!", "error");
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
                showMessage("Record not found. Status: " + response.status, "error");
                return;
            }

            const data = await response.json();

            setUpdateFullName(data.fullName || "");
            setUpdateAadhaarReference(data.aadhaarReference || "");
            setUpdateAddress(data.address || "");
            setShowUpdateFields(true);

            showMessage("Record found!", "success");

        } catch (error) {

            console.error(error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // UPDATE RECORD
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
                showMessage("Update failed! Status: " + response.status, "error");
                return;
            }

            setShowUpdateFields(false);
            setShowUpdateForm(false);
            setUpdateId("");

            showMessage("Aadhaar updated successfully!", "success");

            await handleViewRecords();

        } catch (error) {

            console.error(error);
            showMessage("Backend connection failed!", "error");

        } finally {
            setLoading(false);
        }
    };

    // SEARCH RECORDS
    const handleSearchRecords = async (e) => {

        e.preventDefault();

        const value = searchValue.trim();

        if (!value) {
            showMessage("Please enter search text!", "error");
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
                `?${searchType}=${encodeURIComponent(value)}`;

            const response = await fetch(
                url,
                {
                    method: "GET",
                    headers: getHeaders()
                }
            );

            if (!response.ok) {
                showMessage("Search failed! Status: " + response.status, "error");
                return;
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                showMessage("Invalid search response!", "error");
                return;
            }

            setSearchResults(data);
            setShowSearchResults(true);
            setShowRecords(false);

            showMessage(
                data.length > 0
                    ? `${data.length} record(s) found!`
                    : "No matching records found!",
                data.length > 0 ? "success" : "error"
            );

        } catch (error) {

            console.error(error);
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

    useEffect(() => {
        handleViewRecords();
    }, []);

    if (showProfile) {
        return <Profile onBack={() => setShowProfile(false)} />;
    }

    if (showChangePassword) {
        return <ChangePassword onBack={() => setShowChangePassword(false)} />;
    }

    return (

        <div className="dashboard-container">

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

                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </div>

            <div className="dashboard-content">

                {message && (
                    <div
                        role="alert"
                        style={{
                            padding: "12px",
                            marginBottom: "15px",
                            borderRadius: "6px",
                            background: messageType === "success" ? "#d4edda" : "#f8d7da",
                            color: messageType === "success" ? "#155724" : "#721c24"
                        }}
                    >
                        {message}
                    </div>
                )}

                <div className="stats-container">
                    <div className="stats-card">
                        <h3>My Aadhaar Records</h3>
                        <h1>{aadhaarList.length}</h1>
                        <p>My Registered Records</p>
                    </div>
                </div>

                <div className="dashboard-actions">

                    <button onClick={handleViewRecords} disabled={loading}>
                        View Records
                    </button>

                    <button onClick={() => {
                        setShowForm(true);
                        setShowUpdateForm(false);
                        setShowSearchForm(false);
                        setShowRecords(false);
                        setShowSearchResults(false);
                    }}>
                        Add New Aadhaar
                    </button>

                    <button onClick={() => {
                        setShowUpdateForm(true);
                        setShowForm(false);
                        setShowSearchForm(false);
                        setShowRecords(false);
                        setShowSearchResults(false);
                    }}>
                        Update Aadhaar
                    </button>

                    <button onClick={() => {
                        setShowSearchForm(true);
                        setShowForm(false);
                        setShowUpdateForm(false);
                        setShowRecords(false);
                        setShowSearchResults(false);
                        setSearchValue("");
                        setMessage("");
                    }}>
                        Search Aadhaar
                    </button>

                </div>

                {loading && <p>Loading...</p>}

                {/* ADD FORM */}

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
                                onChange={(e) => setAadhaarReference(e.target.value)}
                                required
                            />

                            <input
                                type="text"
                                placeholder="Address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                            />

                            <button type="submit" disabled={loading}>
                                Add Aadhaar
                            </button>

                        </form>

                    </div>
                )}

                {/* UPDATE FORM */}

                {showUpdateForm && (

                    <div className="form-card">

                        <h2>Search Aadhaar by ID</h2>

                        <input
                            type="number"
                            placeholder="Enter Record ID"
                            value={updateId}
                            onChange={(e) => setUpdateId(e.target.value)}
                        />

                        <button type="button" onClick={handleSearchAadhaar}>
                            Search
                        </button>

                        {showUpdateFields && (

                            <form onSubmit={handleUpdateAadhaar}>

                                <h3>Update Details</h3>

                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={updateFullName}
                                    onChange={(e) => setUpdateFullName(e.target.value)}
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Aadhaar Reference"
                                    value={updateAadhaarReference}
                                    onChange={(e) => setUpdateAadhaarReference(e.target.value)}
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Address"
                                    value={updateAddress}
                                    onChange={(e) => setUpdateAddress(e.target.value)}
                                    required
                                />

                                <button type="submit" disabled={loading}>
                                    Update Aadhaar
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
                                <option value="name">Search by Name</option>
                                <option value="reference">Search by Aadhaar Reference</option>
                                <option value="address">Search by Address</option>
                            </select>

                            <input
                                type="text"
                                placeholder="Enter search value"
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                readOnly={false}
                                disabled={false}
                                autoComplete="off"
                                required
                            />

                            <button type="submit" disabled={loading}>
                                Search Aadhaar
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
                                        <td colSpan="4">No Matching Records Found</td>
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
                                        <td colSpan="4">No Records Found</td>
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
