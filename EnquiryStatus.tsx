import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { collection, query, where, onSnapshot, DocumentData } from "firebase/firestore";

type LeadStatus = "pending" | "approved" | "sold";

export default function EnquiryStatus() {
  const [leads, setLeads] = useState<DocumentData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, "leads"),
      where("userId", "==", auth.currentUser.uid)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setLeads(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Enquiry Status</h1>
      {loading ? (
        <div>Loading...</div>
      ) : leads.length === 0 ? (
        <div>No enquiries found.</div>
      ) : (
        <div className="space-y-4">
          {leads.map(lead => (
            <div key={lead.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">{lead.category}</div>
                <div className="text-gray-600 text-sm">{lead.description}</div>
                <div className="text-gray-500 text-xs">{lead.city} | Budget: {lead.budget}</div>
              </div>
              <span className={
                "px-2 py-1 rounded text-xs font-bold " +
                (lead.status === "pending" ? "bg-yellow-100 text-yellow-800"
                  : lead.status === "approved" ? "bg-green-100 text-green-800"
                  : "bg-blue-100 text-blue-800")
              }>
                {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}