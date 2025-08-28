import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { deleteDoc } from "firebase/firestore";

function MonProgramme() {
  const [programme, setProgramme] = useState(null);

  const handleDesabonnement = async () => {
  const user = auth.currentUser;
  const ref = doc(db, "utilisateurs", user.uid, "programme_actif", "abonnement");
  await deleteDoc(ref);
  setProgramme(null);
};

  useEffect(() => {
    const fetchProgramme = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const ref = doc(db, "utilisateurs", user.uid, "programme_actif", "abonnement");
      const snapshot = await getDoc(ref);

      if (snapshot.exists()) {
        setProgramme(snapshot.data());
      }
    };

    fetchProgramme();
  }, []);

  if (!programme) return <p className="text-black p-4">Aucun programme actif</p>;

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">📆 Mon Programme Actuel</h1>

      <h2 className="text-xl font-semibold">{programme.nom}</h2>
      <p className="text-sm text-gray-400">
        {programme.niveau} • {programme.objectif}
      </p>
      <p className="my-2">{programme.description}</p>

      {programme.jours.map((jour, i) => (
        <div key={i} className="bg-gray-800 p-4 mt-4 rounded-xl">
          <h3 className="text-lg font-semibold mb-2">{jour.nom}</h3>
          <ul className="space-y-1">
            {jour.exercices.map((ex, j) => (
              <li key={j}>
                ✅ {ex.nom} — {ex.séries} (repos : {ex.repos})
              </li>
            ))}
          </ul>
          <button onClick={handleDesabonnement}>
            se desabonner

          </button>
        </div>
      ))}
    </div>
  );
}

export default MonProgramme;
