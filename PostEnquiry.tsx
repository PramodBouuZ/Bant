import React, { useState } from "react";
import { db, auth } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const categories = [
  "CRM", "Cloud Telephony", "Marketing", "Web Development", "HRMS", "Other"
];

export default function PostEnquiry() {
  const [form, setForm] = useState({
    category: "",
    description: "",
    budget: "",
    city: "",
    contact: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.category || !form.description || !form.city || !form.contact) {
      setError("All fields are required.");
      return;
    }
    if (!auth.currentUser) {
      setError("You must be logged in.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "leads"), {
        category: form.category,
        description: form.description,
        budget: form.budget,
        city: form.city,
        contact: form.contact,
        status: "pending",
        userId: auth.currentUser.uid,
        assignedVendorId: "",
        createdAt: serverTimestamp()
      });
      setSuccess("Enquiry submitted! You'll be notified after approval.");
      setForm({
        category: "",
        description: "",
        budget: "",
        city: "",
        contact: ""
      });
    } catch (err: any) {
      setError("Failed to submit. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Post New Enquiry</h1>
      <form className="bg-white p-4 rounded shadow space-y-3 max-w-lg" onSubmit={handleSubmit}>
        <div>
          <label className="block mb-1 font-medium">Category</label>
          <select
            className="input input-bordered w-full"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            className="input input-bordered w-full"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Budget</label>
          <input
            className="input input-bordered w-full"
            name="budget"
            type="text"
            value={form.budget}
            onChange={handleChange}
            placeholder="e.g., $1000"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">City/Location</label>
          <input
            className="input input-bordered w-full"
            name="city"
            type="text"
            value={form.city}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Contact Info</label>
          <input
            className="input input-bordered w-full"
            name="contact"
            type="text"
            value={form.contact}
            onChange={handleChange}
            required
            placeholder="Email or Phone"
          />
        </div>
        {error && <div className="text-red-600">{error}</div>}
        {success && <div className="text-green-600">{success}</div>}
        <button
          className="btn btn-primary w-full mt-2"
          type="submit"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Enquiry"}
        </button>
      </form>
    </div>
  );
}