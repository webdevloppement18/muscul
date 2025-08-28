import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nom, setNom] = useState("");
  const [objectif, setObjectif] = useState("");
  const [poids, setPoids] = useState("");
  const [erreur, setErreur] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setErreur("");

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      // On sauvegarde les données personnalisées
      await setDoc(doc(db, "utilisateurs", uid), {
        nom,
        email,
        objectif,
        poids,
        createdAt: new Date(),
      });

      navigate("/profil");
    } catch (error) {
      setErreur("Erreur lors de l'inscription : " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <form
        onSubmit={handleSignup}
        className="bg-gray-800 p-6 rounded-xl w-full max-w-md shadow-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Inscription</h2>
        {erreur && <p className="text-red-500">{erreur}</p>}

        <input
          type="text"
          placeholder="Nom complet"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-white"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-white"
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-white"
          required
        />
        <input
          type="text"
          placeholder="Objectif (ex: prise de masse)"
          value={objectif}
          onChange={(e) => setObjectif(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-white"
        />
        <input
          type="text"
          placeholder="Poids (ex: 78 kg)"
          value={poids}
          onChange={(e) => setPoids(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-white"
        />

        <button
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 p-2 rounded font-semibold"
        >
          S’inscrire
        </button>
      </form>
    </div>
  );
}

export default Signup;
