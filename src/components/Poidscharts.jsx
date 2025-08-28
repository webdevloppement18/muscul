import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  getDocs,
  query,
  orderBy
} from "firebase/firestore";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { format } from "date-fns";

function PoidsChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchProgressions = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const ref = collection(db, "utilisateurs", user.uid, "progressions");
      const q = query(ref, orderBy("date", "asc"));
      const snapshot = await getDocs(q);

      const parsedData = snapshot.docs
        .map((doc) => doc.data())
        .filter((entry) => entry.poids && entry.date)
        .map((entry) => ({
          date: format(entry.date.toDate(), "dd/MM"),
          poids: parseFloat(entry.poids),
        }));

      setData(parsedData);
    };

    fetchProgressions();
  }, []);

  if (data.length === 0) return <p className="text-gray-400">Pas assez de données pour afficher un graphique.</p>;

  return (
    <div className="bg-gray-800 text-white p-4 rounded-xl mt-6">
      <h3 className="text-lg font-semibold mb-4">📈 Évolution du poids</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid stroke="#444" />
          <XAxis dataKey="date" stroke="#ccc" />
          <YAxis domain={["auto", "auto"]} stroke="#ccc" />
          <Tooltip />
          <Line type="monotone" dataKey="poids" stroke="#f87171" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PoidsChart;
