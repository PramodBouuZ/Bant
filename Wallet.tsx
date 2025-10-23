import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { doc, getDoc, updateDoc, addDoc, serverTimestamp } from "firebase/firestore";
// Import Razorpay/Stripe integration as needed

export default function Wallet() {
  const [vendor, setVendor] = useState<any>(null);
  const [adding, setAdding] = useState(false);
  const [amount, setAmount] = useState(1);

  useEffect(() => {
    if (!auth.currentUser) return;
    getDoc(doc(db, "vendors", auth.currentUser.uid)).then(snap => {
      if (snap.exists()) setVendor(snap.data());
    });
  }, []);

  // Dummy recharge handler (replace with real payment integration)
  async function handleRecharge() {
    if (!auth.currentUser) return;
    setAdding(true);
    // After payment success (simulate here):
    const vendorRef = doc(db, "vendors", auth.currentUser.uid);
    await updateDoc(vendorRef, {
      walletBalance: (vendor.walletBalance || 0) + amount,
    });
    await addDoc(collection(db, "transactions"), {
      vendorId: auth.currentUser.uid,
      amount,
      type: "credit",
      date: serverTimestamp(),
    });
    setAdding(false);
    setAmount(1);
    alert("Wallet recharged successfully!");
    // Reload vendor info
    getDoc(doc(db, "vendors", auth.currentUser.uid)).then(snap => {
      if (snap.exists()) setVendor(snap.data());
    });
  }

  if (!vendor) return <div>Loading wallet...</div>;
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Wallet Balance</h1>
      <div className="bg-blue-100 text-blue-800 p-4 rounded mb-4 font-semibold">
        Credits: {vendor.walletBalance || 0}
      </div>
      <div className="bg-white p-4 rounded shadow max-w-xs">
        <h2 className="font-medium mb-2">Recharge Wallet</h2>
        <input
          type="number"
          min={1}
          className="input input-bordered w-full mb-2"
          value={amount} onChange={e => setAmount(parseInt(e.target.value) || 1)}
        />
        <button className="btn btn-primary w-full" onClick={handleRecharge} disabled={adding}>
          {adding ? "Processing..." : "Recharge"}
        </button>
        <div className="text-xs text-gray-500 mt-1">* Integrate Razorpay/Stripe for real payments</div>
      </div>
    </div>
  );
}