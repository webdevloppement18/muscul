import { useState } from "react";
import { auth, db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function AddProgressionForm({ onAdded }) {
  const [poids, setPoids] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = auth.currentUser;
    if (!user) return;

    const ref = collection(db, "utilisateurs", user.uid, "progressions");
    await addDoc(ref, {
      poids,
      note,
      date: serverTimestamp(),
    });

    setPoids("");
    setNote("");
    onAdded(); // callback pour rafraîchir la liste
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-700 p-4 rounded-xl text-white space-y-3"
    >
      <h3 className="text-lg font-semibold">Ajouter une progression</h3>
      <input
        type="text"
        placeholder="Poids (ex: 78 kg)"
        value={poids}
        onChange={(e) => setPoids(e.target.value)}
        className="w-full p-2 rounded bg-gray-800"
        required
      />
      <input
        type="text"
        placeholder="Note ou séance (ex: séance jambes)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full p-2 rounded bg-gray-800"
      />
      <button
        type="submit"
        className="w-full bg-red-500 hover:bg-red-600 p-2 rounded font-semibold"
      >
        Enregistrer
      </button>
    </form>
  );
}

export default AddProgressionForm;
