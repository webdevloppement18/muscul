import { Link } from "react-router-dom";

const exercises = [
  { id: "squat", nom: "Squat", muscle: "Jambes" },
  { id: "bench", nom: "Développé couché", muscle: "Pectoraux" },
  { id: "row", nom: "Rowing barre", muscle: "Dos" },
  { id: "planche", nom: "planche", muscle: "Abdominaux" },

];

export default function Exercises() {
  return (
    <div className="p-6 text-white bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">🏋️ Exercices</h1>
      <ul className="space-y-4">
        {exercises.map((exo) => (
          <li key={exo.id} className="p-4 bg-gray-800 rounded-lg shadow-md">
            <Link to={`/exercise/${exo.id}`} className="text-lg font-semibold text-blue-400 hover:underline">
              {exo.nom}
            </Link>
            <p className="text-sm text-gray-400">Muscle : {exo.muscle}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
