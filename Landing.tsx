import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex flex-col items-center justify-center">
      <img src="/logo.png" alt="BANT Confirm Logo" className="w-24 h-24 mb-6" />
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 text-center">
        Welcome to BANT Confirm
      </h1>
      <p className="text-lg md:text-xl text-blue-700 mb-8 text-center">
        The trusted business enquiry marketplace for Customers and Vendors.
      </p>
      <div className="flex gap-4 mb-8">
        <Link to="/register" className="btn btn-primary px-6 py-2 text-lg">Get Started</Link>
        <Link to="/login" className="btn btn-outline px-6 py-2 text-lg">Login</Link>
      </div>
      <div className="text-gray-500 mt-8 text-center max-w-md">
        <p>
          BANT Confirm matches your business needs with verified vendors. 
          <br /> Earn rewards, manage leads, and grow your business with our secure, real-time platform.
        </p>
      </div>
      <footer className="absolute bottom-4 w-full text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} BANT Confirm | All Rights Reserved
      </footer>
    </div>
  );
}