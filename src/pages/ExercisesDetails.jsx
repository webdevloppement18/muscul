import { useParams } from "react-router-dom";

const exerciseData = {
  squat: {
    nom: "Squat",
    description: "Un exercice fondamental pour les jambes, quadriceps, fessiers et bas du dos.",
    video: "https://www.youtube.com/embed/YaXPRqUwItQ",
  },
  bench: {
    nom: "Développé couché",
    description: "Exercice de base pour développer la force et le volume des pectoraux.",
    video: "https://www.youtube.com/embed/3F5sTGzUqAc",
  },
  row: {
    nom: "Rowing barre",
    description: "Travaille principalement le dos, les trapèzes et les biceps.",
    video: "https://www.youtube.com/embed/roCP6wCXPqo",
  },
  planche: {
    nom: "Planche abdominale",
    description: "Travaille principalement les abdos, la perte de poids.",
    video: "https://www.youtube.com/embed/3-JKUb8-Hbg?si=mcoiX_A9CaJ8NkPv",
  },
};

export default function ExerciseDetail() {
  const { id } = useParams();
  const exercice = exerciseData[id];

  if (!exercice) return <p className="text-white">Exercice non trouvé</p>;

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-4">{exercice.nom}</h1>
      <p className="mb-4">{exercice.description}</p>

      <div className="aspect-w-16 aspect-h-9 mb-6">
        <iframe
          className="w-full h-64 rounded-lg"
          src={exercice.video}
          title={exercice.nom}
          allowFullScreen
        ></iframe>
      </div>

      <a href="/exercices" className="text-blue-400 hover:underline">← Retour aux exercices</a>
    </div>
  );
}
