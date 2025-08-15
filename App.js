import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LeadList from "./pages/LeadList";
import LeadDetails from "./pages/LeadDetails";
import LeadManagement from "./pages/LeadManagement";
import Dashboard from "./pages/Dashboard";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="container">
        <aside className="sidebar">
          <h1 className="logo">HSR Motors</h1>
          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/leads">Lead Listing</Link>
          </nav>
        </aside>
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/leads" element={<LeadList />} />
            <Route path="/leads/:id" element={<LeadDetails />} />
            <Route path="/manage/:id" element={<LeadManagement />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
