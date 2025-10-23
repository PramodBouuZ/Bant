import React, { useState } from "react";
import { registerUser, googleLogin } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [role, setRole] = useState<"user" | "vendor">("user");
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerUser(form.email, form.password, form.name, form.phone, role);
      navigate(`/${role}/dashboard`);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin(role);
      navigate(`/${role}/dashboard`);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white rounded p-6 shadow">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex gap-4 mb-2">
          <label>
            <input type="radio" name="role" value="user" checked={role === "user"} onChange={() => setRole("user")} />
            <span className="ml-1">User</span>
          </label>
          <label>
            <input type="radio" name="role" value="vendor" checked={role === "vendor"} onChange={() => setRole("vendor")} />
            <span className="ml-1">Vendor</span>
          </label>
        </div>
        <input className="input input-bordered w-full" name="name" placeholder="Full Name" required onChange={handleChange} />
        <input className="input input-bordered w-full" name="phone" placeholder="Phone" required onChange={handleChange} />
        <input className="input input-bordered w-full" type="email" name="email" placeholder="Email" required onChange={handleChange} />
        <input className="input input-bordered w-full" type="password" name="password" placeholder="Password" required onChange={handleChange} />
        {error && <div className="text-red-500">{error}</div>}
        <button className="btn btn-primary w-full" type="submit">Register</button>
      </form>
      <button className="btn btn-outline w-full mt-3" onClick={handleGoogle}>Sign up with Google</button>
    </div>
  );
}