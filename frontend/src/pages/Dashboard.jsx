import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import api from "../api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);
  const [totalSuppliers, setTotalSuppliers] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("Token:", token);
    if (!token) {
      navigate("/login");
      return;
    }

    const userData = localStorage.getItem("user");
    console.log("User data from localStorage:", userData);
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        console.log("Parsed user:", parsedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error parsing user data:", error);
        // If user data is corrupted, create a default user object
        setUser({ 
          full_name: "User", 
          username: "user", 
          email: "user@example.com",
          role: "warehouse_manager",
          company_name: "Your Company"
        });
      }
    } else {
      // If no user data in localStorage, create a default user object
      console.log("No user data found, using default");
      setUser({ 
        full_name: "User", 
        username: "user", 
        email: "user@example.com",
        role: "warehouse_manager",
        company_name: "Your Company"
      });
    }
    setLoading(false);
    // fetch counts after user is set
    const fetchCounts = async () => {
      try {
        const [itemsRes, suppliersRes, ordersRes] = await Promise.all([
          api.get('/items/count'),
          api.get('/suppliers/count'),
          api.get('/orders/count')
        ]);
        setTotalItems(itemsRes.data.count ?? 0);
        setTotalSuppliers(suppliersRes.data.count ?? 0);
        setPendingOrders(ordersRes.data.count ?? 0);
      } catch (err) {
        console.error('Error fetching counts:', err);
      }
    };

    fetchCounts();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Warehouse Logistics & Supplier Management System</h1>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>Welcome, {user.full_name}! </h2>
          <p className="user-info">Company: {user.company_name} | Role: {user.role} | {user.email}</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Inventory Management</h3>
            <p>Track stock levels and warehouse inventory</p>
            <button className="card-btn">View Inventory</button>
          </div>

          <div className="dashboard-card">
            <h3>Purchase Orders</h3>
            <p>Manage and create purchase orders from suppliers</p>
            <button className="card-btn">View Orders</button>
          </div>

          <div className="dashboard-card">
            <h3>Supplier Management</h3>
            <p>Browse and manage supplier information</p>
            <button className="card-btn">Browse Suppliers</button>
          </div>

          <div className="dashboard-card">
            <h3>Shipments</h3>
            <p>Track inbound and outbound shipments</p>
            <button className="card-btn">View Shipments</button>
          </div>

          <div className="dashboard-card">
            <h3>Reports & Analytics</h3>
            <p>View warehouse performance and analytics</p>
            <button className="card-btn">View Reports</button>
          </div>

          <div className="dashboard-card">
            <h3>Account Settings</h3>
            <p>Update company and account information</p>
            <button className="card-btn">Edit Settings</button>
          </div>
        </div>

        <div className="quick-stats">
          <div className="stat-item">
            <h4>{totalItems}</h4>
            <p>Total Stock Items</p>
          </div>
          <div className="stat-item">
            <h4>{totalSuppliers}</h4>
            <p>Active Suppliers</p>
          </div>
          <div className="stat-item">
            <h4>{pendingOrders}</h4>
            <p>Pending Orders</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
