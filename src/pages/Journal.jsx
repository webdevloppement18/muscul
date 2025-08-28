import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  doc,
  setDoc,
  getDocs,
  collection,
  query,
  orderBy
} from "firebase/firestore";

function Journal() {
  const [notes, setNotes] = useState([]);
  const [nouvelleNote, setNouvelleNote] = useState("");
  const [exercices, setExercices] = useState("");
  const [jourProgramme, setJourProgramme] = useState("");

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;

    const fetchNotes = async () => {
      const q = query(
        collection(db, "utilisateurs", user.uid, "journal"),
        orderBy("date", "desc")
      );
      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setNotes(data);
    };

    fetchNotes();
  }, [user]);

  const enregistrerNote = async () => {
    const date = new Date().toISOString().split("T")[0]; // yyyy-mm-dd
    const ref = doc(db, "utilisateurs", user.uid, "journal", date);

    await setDoc(ref, {
      date,
      jourProgramme,
      notes: nouvelleNote,
      exercicesRealises: exercices.split("\n").map((ligne) => {
        const [nom, charge = "", reps = ""] = ligne.split(" - ");
        return { nom, charge, reps };
      }),
    });

    setNouvelleNote("");
    setJourProgramme("");
    setExercices("");
    window.location.reload();
  };

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">📝 Journal d'entraînement</h1>

      <div className="bg-gray-800 p-4 rounded-xl mb-6 space-y-3">
        <input
          type="text"
          placeholder="Jour du programme (ex: Jour 1 - Push)"
          className="w-full p-2 rounded text-black"
          value={jourProgramme}
          onChange={(e) => setJourProgramme(e.target.value)}
        />

        <textarea
          rows={2}
          className="w-full p-2 rounded text-black"
          placeholder="Notes (ressenti, forme, objectifs...)"
          value={nouvelleNote}
          onChange={(e) => setNouvelleNote(e.target.value)}
        />

        <textarea
          rows={4}
          className="w-full p-2 rounded text-black"
          placeholder={`Exercices réalisés (format :\nDéveloppé couché - 70kg - 4x8)`}
          value={exercices}
          onChange={(e) => setExercices(e.target.value)}
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
          onClick={enregistrerNote}
        >
          ✅ Enregistrer ma séance
        </button>
      </div>

      <h2 className="text-xl font-semibold mb-2">📅 Mes anciennes séances</h2>
      {notes.length === 0 ? (
        <p className="text-gray-400">Aucune entrée pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {notes.map((note) => (
            <div key={note.id} className="bg-gray-800 p-4 rounded-xl">
              <h3 className="text-lg font-bold">{note.date}</h3>
              <p className="text-sm text-gray-400">{note.jourProgramme}</p>
              <p className="mt-2">{note.notes}</p>
              <ul className="mt-2 text-sm text-gray-300">
                {note.exercicesRealises.map((ex, i) => (
                  <li key={i}>• {ex.nom} — {ex.charge} — {ex.reps}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Journal;
