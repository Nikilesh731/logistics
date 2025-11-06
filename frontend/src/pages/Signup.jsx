import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../api";
import "./Auth.css";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    
    if (!fullName || !username || !email || !password) {
      setError("All fields are required!");
      return;
    }

    setError("");
    try {
      const res = await register({
        full_name: fullName,
        username: username,
        email: email,
        password: password
      });

      // Store token and user data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.msg || "Registration Failed!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Sign Up</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSignup}>
          <input 
            type="text" 
            placeholder="Enter Full Name"
            value={fullName} 
            onChange={(e) => setFullName(e.target.value)} 
            required 
          />
          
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
          />

          <button type="submit">Sign Up</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

