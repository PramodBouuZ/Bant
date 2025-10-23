import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, query, where, onSnapshot, doc, updateDoc } from "firebase/firestore";

export default function Leads() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "leads"), where("status", "==", "pending"));
    const unsub = onSnapshot(q, (snapshot) => {
      setLeads(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  async function approveLead(leadId: string) {
    await updateDoc(doc(db, "leads", leadId), { status: "approved" });
    // Fire a Cloud Function for rewarding and notifications
  }

  async function rejectLead(leadId: string) {
    await updateDoc(doc(db, "leads", leadId), { status: "rejected" });
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Pending Leads</h1>
      {loading ? (
        <div>Loading...</div>
      ) : leads.length === 0 ? (
        <div>No pending leads.</div>
      ) : (
        <div className="space-y-3">
          {leads.map(lead => (
            <div key={lead.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">{lead.category}</div>
                <div className="text-gray-600">{lead.description}</div>
                <div className="text-gray-500 text-xs">{lead.city} | Budget: {lead.budget}</div>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-success" onClick={() => approveLead(lead.id)}>Approve</button>
                <button className="btn btn-error" onClick={() => rejectLead(lead.id)}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}