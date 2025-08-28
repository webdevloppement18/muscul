import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db, auth } from "../firebase";

function EditProgressionForm({ progression, onClose, onUpdated }) {
  const [poids, setPoids] = useState(progression.poids);
  const [note, setNote] = useState(progression.note || "");

  const handleUpdate = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;

    const ref = doc(db, "utilisateurs", user.uid, "progressions", progression.id);
    await updateDoc(ref, {
      poids,
      note,
    });

    onUpdated(); // recharge la liste
    onClose();   // ferme le formulaire
  };

  return (
    <form
      onSubmit={handleUpdate}
      className="bg-gray-700 p-4 rounded-xl space-y-3 text-white mt-2"
    >
      <h3 className="text-lg font-semibold">✏️ Modifier</h3>
      <input
        type="text"
        value={poids}
        onChange={(e) => setPoids(e.target.value)}
        className="w-full p-2 rounded bg-gray-800"
        required
      />
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full p-2 rounded bg-gray-800"
      />
      <div className="flex justify-between gap-2">
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded font-semibold"
        >
          Enregistrer
        </button>
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}

export default EditProgressionForm;
