import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function DeconnexionButton() {
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);       // 1. Déconnexion
      navigate("/");             // 2. Redirection vers la page d'accueil
    } catch (error) {
      console.error("Erreur de déconnexion :", error);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
    >
      🔓 Déconnexion
    </button>
  );
}

export default DeconnexionButton;
