import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Profil() {
  const [user, setUser] = useState(null);
  const [infos, setInfos] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setUser(u);

        const docRef = doc(db, "utilisateurs", u.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setInfos(docSnap.data());
        }
      } else {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, []);

  if (!user || !infos) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="bg-gray-800 p-6 rounded-xl max-w-xl mx-auto shadow-lg">
        <h2 className="text-2xl font-bold mb-4">👤 Profil</h2>
        <p><strong>Nom :</strong> {infos.nom}</p>
        <p><strong>Email :</strong> {user.email}</p>
        <p><strong>Objectif :</strong> {infos.objectif}</p>
        <p><strong>Poids :</strong> {infos.poids}</p>
      </div>
    </div>
  );
}

export default Profil;
