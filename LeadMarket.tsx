import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { collection, query, where, onSnapshot, doc, getDoc, updateDoc, addDoc, serverTimestamp } from "firebase/firestore";

export default function LeadMarket() {
  const [leads, setLeads] = useState<any[]>([]);
  const [vendor, setVendor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [unlocking, setUnlocking] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.currentUser) return;
    const vendorRef = doc(db, "vendors", auth.currentUser.uid);
    getDoc(vendorRef).then((snap) => {
      if (snap.exists()) setVendor(snap.data());
    });
  }, []);

  useEffect(() => {
    if (!vendor) return;
    const q = query(
      collection(db, "leads"),
      where("status", "==", "approved"),
      where("category", "in", vendor.categories.length ? vendor.categories : [""])
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setLeads(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, [vendor]);

  async function unlockLead(lead: any) {
    if (!auth.currentUser || !vendor) return;
    if (vendor.walletBalance < 1) {
      alert("Not enough credits. Please recharge wallet.");
      return;
    }
    setUnlocking(lead.id);

    // 1. Deduct credits
    const vendorRef = doc(db, "vendors", auth.currentUser.uid);
    await updateDoc(vendorRef, {
      walletBalance: vendor.walletBalance - 1,
      totalLeadsPurchased: (vendor.totalLeadsPurchased || 0) + 1,
    });

    // 2. Update lead with assigned vendor
    const leadRef = doc(db, "leads", lead.id);
    await updateDoc(leadRef, {
      assignedVendorId: auth.currentUser.uid,
      status: "sold",
    });

    // 3. Add transaction
    await addDoc(collection(db, "transactions"), {
      vendorId: auth.currentUser.uid,
      amount: 1,
      type: "purchase",
      date: serverTimestamp(),
      leadId: lead.id,
    });

    setUnlocking(null);
    // Optionally: show a toast/success message
  }

  if (!vendor) return <div>Loading vendor info...</div>;
  if (loading) return <div>Loading leads...</div>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Lead Market</h1>
      {leads.length === 0 ? (
        <div>No leads available for your selected categories.</div>
      ) : (
        <div className="space-y-4">
          {leads.map(lead => (
            <div key={lead.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">{lead.category}</div>
                <div className="text-gray-600 text-sm">{lead.description}</div>
                <div className="text-gray-500 text-xs">City: {lead.city} | Budget: {lead.budget}</div>
                {lead.assignedVendorId === auth.currentUser.uid && (
                  <div className="mt-2 text-green-700">
                    <strong>Contact:</strong> {lead.contact}
                  </div>
                )}
              </div>
              <div>
                {lead.assignedVendorId === auth.currentUser.uid ? (
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded">Unlocked</span>
                ) : (
                  <button
                    className="btn btn-primary"
                    disabled={unlocking === lead.id}
                    onClick={() => unlockLead(lead)}
                  >
                    {unlocking === lead.id ? "Unlocking..." : "Unlock Lead (-1 credit)"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}