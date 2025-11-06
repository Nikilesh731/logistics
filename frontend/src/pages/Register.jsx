import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import "./Auth.css";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("warehouse_manager");
  const [companyName, setCompanyName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/register", { 
        full_name: fullName, 
        username, 
        email, 
        password,
        role,
        company_name: companyName,
        contact_phone: contactPhone,
        company_address: companyAddress
      });
      console.log("Registration response:", res.data);
      // Store token and user data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      console.log("Stored user data:", localStorage.getItem("user"));
      navigate("/dashboard");
    } catch (error) {
      console.error("Registration error:", error);
      setError(error.response?.data?.msg || "Registration Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Warehouse Logistics & Supplier Management</h2>
        <h3>Register</h3>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSignup}>
          <input type="text" placeholder="Enter Full Name"
            value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          
          <input type="text" placeholder="Enter Username"
            value={username} onChange={(e) => setUsername(e.target.value)} required />
          
          <input type="email" placeholder="Enter Email"
            value={email} onChange={(e) => setEmail(e.target.value)} required />

          <input type="password" placeholder="Enter Password (min 8 chars)"
            value={password} onChange={(e) => setPassword(e.target.value)} required />

          <input type="text" placeholder="Enter Company Name"
            value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />

          <input type="tel" placeholder="Enter Contact Phone"
            value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} required />

          <input type="text" placeholder="Enter Company Address (optional)"
            value={companyAddress} onChange={(e) => setCompanyAddress(e.target.value)} />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="warehouse_manager">Warehouse Manager</option>
            <option value="supplier">Supplier</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit">Register</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
