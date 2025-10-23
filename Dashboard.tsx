import React from "react";
import { Link, Routes, Route, Navigate } from "react-router-dom";
import Overview from "./Overview";
import Leads from "./Leads";
import ManageUsers from "./ManageUsers";
import Analytics from "./Analytics";
import Payments from "./Payments";

export default function AdminDashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white border-r hidden md:block">
        <nav className="h-full flex flex-col justify-between">
          <ul className="mt-6 space-y-2">
            <li>
              <Link to="overview" className="block px-4 py-2 hover:bg-gray-200 rounded">Dashboard</Link>
            </li>
            <li>
              <Link to="leads" className="block px-4 py-2 hover:bg-gray-200 rounded">Leads</Link>
            </li>
            <li>
              <Link to="manage-users" className="block px-4 py-2 hover:bg-gray-200 rounded">Users & Vendors</Link>
            </li>
            <li>
              <Link to="analytics" className="block px-4 py-2 hover:bg-gray-200 rounded">Analytics</Link>
            </li>
            <li>
              <Link to="payments" className="block px-4 py-2 hover:bg-gray-200 rounded">Payments</Link>
            </li>
          </ul>
          <div className="mb-6 px-4">
            <button className="w-full bg-red-100 text-red-600 py-2 rounded hover:bg-red-200">
              Logout
            </button>
          </div>
        </nav>
      </aside>
      <main className="flex-1 p-4 overflow-auto">
        <Routes>
          <Route path="/" element={<Navigate to="overview" />} />
          <Route path="overview" element={<Overview />} />
          <Route path="leads" element={<Leads />} />
          <Route path="manage-users" element={<ManageUsers />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="payments" element={<Payments />} />
        </Routes>
      </main>
    </div>
  );
}