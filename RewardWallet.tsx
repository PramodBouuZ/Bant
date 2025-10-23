import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { doc, getDoc, collection, query, where, onSnapshot } from "firebase/firestore";

export default function RewardWallet() {
  const [rewardPoints, setRewardPoints] = useState(0);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    async function fetchRewards() {
      if (!auth.currentUser) return;
      const userDoc = await getDoc(doc(db, "users", auth.currentUser.uid));
      if (userDoc.exists()) {
        setRewardPoints(userDoc.data().rewardPoints || 0);
      }
    }
    fetchRewards();
  }, []);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, "transactions"),
      where("userId", "==", auth.currentUser.uid),
      where("type", "==", "reward")
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setHistory(snapshot.docs.map(doc => doc.data()));
    });
    return () => unsub();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Reward Wallet</h1>
      <div className="bg-green-100 text-green-800 p-4 rounded mb-4 font-semibold">
        Current Reward Points: {rewardPoints}
      </div>
      <div>
        <h2 className="font-semibold mb-2">Reward History</h2>
        {history.length === 0 ? (
          <div>No reward history yet.</div>
        ) : (
          <ul className="space-y-2">
            {history.map((tx, idx) => (
              <li key={idx} className="bg-white p-2 rounded shadow flex justify-between">
                <span>{tx.amount} points</span>
                <span className="text-xs text-gray-500">{tx.date?.toDate?.().toLocaleString() || ""}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}