import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const programmes = [
  {
    id: "full-body-debutant",
    nom: "Full Body - Débutant (3 jours)",
    niveau: "Débutant",
    objectif: "Général / Apprentissage des mouvements",
    description:
      "Programme simple et efficace pour démarrer la musculation. 3 séances par semaine.",
    jours: [
      {
        nom: "Jour 1",
        exercices: [
          { nom: "Squat", séries: "3x10", repos: "90s" },
          { nom: "Développé couché", séries: "3x10", repos: "90s" },
          { nom: "Rowing barre", séries: "3x10", repos: "90s" },
          { nom: "Crunch au sol", séries: "3x15", repos: "60s" },
        ],
      },
      {
        nom: "Jour 2",
        exercices: [
          {
            nom: "Soulevé de terre jambes tendues",
            séries: "3x10",
            repos: "90s",
          },
          { nom: "Développé militaire", séries: "3x10", repos: "90s" },
          { nom: "Tractions assistées", séries: "3x8", repos: "90s" },
          { nom: "Gainage", séries: "3x30s", repos: "30s" },
        ],
      },
      {
        nom: "Jour 3",
        exercices: [
          { nom: "Fentes", séries: "3x10/jambe", repos: "90s" },
          { nom: "Pompes", séries: "3x max", repos: "60s" },
          { nom: "Tirage horizontal poulie", séries: "3x12", repos: "60s" },
          { nom: "Relevé de jambes", séries: "3x15", repos: "60s" },
        ],
      },
    ],
  },
  {
    id: "push-pull-legs",
    nom: "Push Pull Legs - Intermédiaire (6 jours)",
    niveau: "Intermédiaire",
    objectif: "Hypertrophie",
    description:
      "Routine PPL classique pour prendre de la masse musculaire efficacement.",
    jours: [
      {
        nom: "Jour 1 – Push",
        exercices: [
          { nom: "Développé couché barre", séries: "4x8", repos: "90s" },
          { nom: "Développé incliné haltères", séries: "4x10", repos: "90s" },
          { nom: "Élévations latérales", séries: "3x15", repos: "60s" },
          {
            nom: "Extensions triceps à la corde",
            séries: "3x12",
            repos: "60s",
          },
        ],
      },
      {
        nom: "Jour 2 – Pull",
        exercices: [
          { nom: "Tractions", séries: "4x max", repos: "90s" },
          { nom: "Rowing haltères", séries: "4x10", repos: "90s" },
          { nom: "Curl biceps barre", séries: "3x12", repos: "60s" },
          { nom: "Face pulls", séries: "3x15", repos: "60s" },
        ],
      },
      {
        nom: "Jour 3 – Legs",
        exercices: [
          { nom: "Squat barre", séries: "4x8", repos: "120s" },
          { nom: "Presse à cuisses", séries: "3x12", repos: "90s" },
          { nom: "Leg curl", séries: "3x15", repos: "60s" },
          { nom: "Mollets debout", séries: "4x20", repos: "30s" },
        ],
      },
      // Répéter sur jours 4-5-6
    ],
  },

  {
    id: "split-force",
    nom: "Split Force - 5 jours (Avancé)",
    niveau: "Avancé",
    objectif: "Force + Masse",
    description:
      "Programme structuré pour gagner en force sur les mouvements de base. Volume élevé.",
    jours: [
      {
        nom: "Jour 1 – Pectoraux",
        exercices: [
          { nom: "Développé couché lourd", séries: "5x5", repos: "120s" },
          { nom: "Développé incliné", séries: "4x8", repos: "90s" },
          { nom: "Écarté poulie", séries: "3x15", repos: "60s" },
        ],
      },
      {
        nom: "Jour 2 – Dos",
        exercices: [
          { nom: "Tractions lestées", séries: "4x6", repos: "120s" },
          { nom: "Rowing barre", séries: "4x10", repos: "90s" },
          { nom: "Tirage poulie basse", séries: "3x12", repos: "60s" },
        ],
      },
      {
        nom: "Jour 3 – Jambes",
        exercices: [
          { nom: "Squat", séries: "5x5", repos: "120s" },
          {
            nom: "Soulevé de terre jambes tendues",
            séries: "4x10",
            repos: "90s",
          },
          { nom: "Leg curl", séries: "3x12", repos: "60s" },
        ],
      },
      {
        nom: "Jour 4 – Épaules",
        exercices: [
          { nom: "Développé militaire", séries: "4x8", repos: "90s" },
          { nom: "Oiseau haltères", séries: "3x15", repos: "60s" },
          { nom: "Shrugs", séries: "3x15", repos: "60s" },
        ],
      },
      {
        nom: "Jour 5 – Bras",
        exercices: [
          { nom: "Curl barre", séries: "4x10", repos: "60s" },
          { nom: "Curl incliné", séries: "3x12", repos: "60s" },
          { nom: "Extensions triceps barre", séries: "4x10", repos: "60s" },
          { nom: "Dips", séries: "3x max", repos: "90s" },
        ],
      },
    ],
  },
];

const handleAbonnement = async (programme) => {
  const user = auth.currentUser;
  if (!user) return;

  const ref = doc(
    db,
    "utilisateurs",
    user.uid,
    "programme_actif",
    "abonnement"
  );

  await setDoc(ref, {
    programmeId: programme.id,
    nom: programme.nom,
    niveau: programme.niveau,
    objectif: programme.objectif,
    description: programme.description,
    dateAbonnement: new Date(),
    jours: programme.jours,
  });

  alert("✅ Abonnement enregistré !");
};

function Programmes() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-6">🏋️ Programmes de musculation</h1>

      {!selected ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {programmes.map((p) => (
            <div
              key={p.id}
              className="bg-gray-800 p-4 rounded-xl cursor-pointer hover:bg-gray-700"
              onClick={() => setSelected(p)}
            >
              <h2 className="text-xl font-semibold">{p.nom}</h2>
              <p className="text-sm text-gray-400">
                {p.niveau} • {p.objectif}
              </p>
              <p className="mt-2">{p.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <button
            onClick={() => setSelected(null)}
            className="text-sm text-blue-400 hover:underline"
          >
            ← Retour aux programmes
          </button>

          <h2 className="text-xl font-bold">{selected.nom}</h2>
          <p className="text-gray-400">
            {selected.niveau} • {selected.objectif}
          </p>

          {selected.jours.map((jour, i) => (
            <div key={i} className="bg-gray-800 p-4 rounded-xl">
              <h3 className="text-lg font-semibold mb-2">{jour.nom}</h3>
              <ul className="space-y-1">
                {jour.exercices.map((ex, idx) => (
                  <li key={idx} className="text-sm">
                    ✅ {ex.nom} — {ex.séries} (repos : {ex.repos})
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleAbonnement(selected)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white font-semibold"
              >
                🔔 S’abonner à ce programme
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Programmes;
