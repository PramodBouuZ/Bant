import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      if (!auth.currentUser) return;
      const docSnap = await getDoc(doc(db, "users", auth.currentUser.uid));
      if (docSnap.exists()) {
        setProfile(docSnap.data());
        setForm({
          name: docSnap.data().name || "",
          phone: docSnap.data().phone || ""
        });
      }
    }
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!auth.currentUser) return;
    await updateDoc(doc(db, "users", auth.currentUser.uid), {
      name: form.name,
      phone: form.phone
    });
    setSuccess("Profile updated!");
    setEditing(false);
  };

  if (!profile) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Profile</h1>
      <div className="bg-white p-4 rounded shadow max-w-md">
        <div className="mb-2">
          <span className="font-medium">Email:</span> {profile.email}
        </div>
        <div className="mb-2">
          <span className="font-medium">Name:</span>
          {editing ? (
            <input className="input input-bordered ml-2" name="name" value={form.name} onChange={handleChange} />
          ) : (
            <span className="ml-2">{profile.name}</span>
          )}
        </div>
        <div className="mb-2">
          <span className="font-medium">Phone:</span>
          {editing ? (
            <input className="input input-bordered ml-2" name="phone" value={form.phone} onChange={handleChange} />
          ) : (
            <span className="ml-2">{profile.phone}</span>
          )}
        </div>
        <div className="mb-2">
          <span className="font-medium">Total Rewards:</span> {profile.rewardPoints || 0}
        </div>
        {editing ? (
          <button className="btn btn-primary mt-2" onClick={handleSave}>Save</button>
        ) : (
          <button className="btn btn-outline mt-2" onClick={() => setEditing(true)}>Edit</button>
        )}
        {success && <div className="text-green-500 mt-2">{success}</div>}
      </div>
    </div>
  );
}