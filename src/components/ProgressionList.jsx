import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { format } from "date-fns";
import EditProgressionForm from "./EditProgressionForm";
import { deleteDoc, doc } from "firebase/firestore";

function ProgressionList({ refresh }) {
  const [progressions, setProgressions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const handleDelete = async (id) => {
    const user = auth.currentUser;
    const ref = doc(db, "utilisateurs", user.uid, "progressions", id);
    await deleteDoc(ref);
    fetchData(); // recharge
  };

  const fetchData = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const ref = collection(db, "utilisateurs", user.uid, "progressions");
    const q = query(ref, orderBy("date", "desc"));
    const snapshot = await getDocs(q);

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setProgressions(data);
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  return (
    <div className="mt-6 bg-gray-800 p-4 rounded-xl text-white">
      <h3 className="text-lg font-semibold mb-2">📈 Progressions</h3>

      {progressions.length === 0 && <p>Aucune donnée pour l’instant.</p>}

      <ul className="space-y-4">
        {progressions.map((p) => (
          <li key={p.id} className="border-b border-gray-600 pb-2">
            <p>
              <strong>Poids :</strong> {p.poids}
            </p>
            {p.note && (
              <p>
                <strong>Note :</strong> {p.note}
              </p>
            )}
            {p.date && (
              <p className="text-gray-400 text-sm">
                {format(p.date.toDate(), "dd/MM/yyyy HH:mm")}
              </p>
            )}

            <button
              onClick={() => setEditingId(p.id)}
              className="mt-2 text-sm text-yellow-400 hover:underline"
            >
              ✏️ Modifier
            </button>
            <button
              onClick={() => handleDelete(p.id)}
              className="mt-2 text-sm text-yellow-400 hover:underline"
            >
              ✏️ Supprimer
            </button>

            {editingId === p.id && (
              <EditProgressionForm
                progression={p}
                onClose={() => setEditingId(null)}
                onUpdated={fetchData}
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ProgressionList;
