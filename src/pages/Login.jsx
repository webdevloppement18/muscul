import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErreur("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/profil");
    } catch (error) {
      setErreur("Échec de la connexion. Vérifie tes identifiants.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-gray-800 p-6 rounded-xl w-full max-w-md shadow-lg"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Connexion</h2>

        {erreur && <p className="text-red-500 mb-4">{erreur}</p>}

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-4 rounded bg-gray-700 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full p-2 mb-4 rounded bg-gray-700 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 p-2 rounded font-semibold"
        >
          Se connecter
        </button>
      </form>
      <p className="text-sm mt-4 text-center">
        Pas encore de compte ?{" "}
        <a href="/signup" className="text-red-400 hover:underline">
          Inscris-toi ici
        </a>
      </p>
    </div>
  );
}

export default Login;
