import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function WalletHistory() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, "transactions"),
      where("vendorId", "==", auth.currentUser.uid)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setHistory(snapshot.docs.map(doc => doc.data()));
    });
    return () => unsub();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Wallet History</h1>
      {history.length === 0 ? (
        <div>No wallet activity yet.</div>
      ) : (
        <ul className="space-y-2">
          {history.map((tx, idx) => (
            <li key={idx} className="bg-white p-2 rounded shadow flex justify-between">
              <span>
                {tx.type === "credit" ? "+" : "-"}{tx.amount} {tx.type === "credit" ? "credits" : "lead unlock"}
              </span>
              <span className="text-xs text-gray-500">{tx.date?.toDate?.().toLocaleString() || ""}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}