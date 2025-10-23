import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";

export default function Analytics() {
  const [leads, setLeads] = useState<any[]>([]);
  const [categories, setCategories] = useState<{[key: string]: number}>({});

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "leads"), (snapshot) => {
      const docs = snapshot.docs.map(doc => doc.data());
      setLeads(docs);

      // Category distribution
      const cats: {[key: string]: number} = {};
      docs.forEach(l => {
        cats[l.category] = (cats[l.category] || 0) + 1;
      });
      setCategories(cats);
    });
    return () => unsub();
  }, []);

  // Leads per day
  const leadsByDay = Object.values(leads.reduce((acc: any, lead) => {
    const d = lead.createdAt?.toDate?.().toISOString().slice(0,10) || "unknown";
    acc[d] = acc[d] || { date: d, leads: 0 };
    acc[d].leads += 1;
    return acc;
  }, {}));

  const categoryData = Object.entries(categories).map(([name, value]) => ({ name, value }));
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#6f42c1", "#2ecc40"];

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Leads per Day</h2>
          <LineChart width={350} height={200} data={leadsByDay}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="leads" stroke="#8884d8" />
          </LineChart>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Top Categories</h2>
          <PieChart width={350} height={200}>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={70}
              fill="#8884d8"
              label
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>
  );
}