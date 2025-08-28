import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import AddProgressionForm from "../components/AddProgressionForm";
import ProgressionList from "../components/ProgressionList";
import Poidscharts from "../components/Poidscharts"

function Progression() {
  const [user, setUser] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, (u) => {
      if (!u) navigate("/login");
      else setUser(u);
    });
  }, []);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <AddProgressionForm onAdded={() => setRefresh(refresh + 1)} />
        <ProgressionList refresh={refresh} />
        <Poidscharts/>
      </div>
    </div>
  );
}

export default Progression;
