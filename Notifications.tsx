import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function Notifications() {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, "notifications"),
      where("recipientId", "==", auth.currentUser.uid)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setNotifications(snapshot.docs.map(doc => doc.data()));
    });
    return () => unsub();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Notifications</h1>
      {notifications.length === 0 ? (
        <div>No notifications yet.</div>
      ) : (
        <ul className="space-y-3">
          {notifications.map((n, idx) => (
            <li key={idx} className="bg-white p-3 rounded shadow">
              <div className="font-medium">{n.message}</div>
              <div className="text-xs text-gray-400">
                {n.createdAt?.toDate?.().toLocaleString() || ""}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}