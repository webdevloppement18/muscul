import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Exercises from "./pages/Exercises";

import Navbar from "./components/Navbar";
import Profil from "./pages/Profil";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Progression from "./pages/Progression";
import Programmes from "./pages/Programmes";
import MonProgramme from "./pages/MonProgramme";
import Journal from "./pages/Journal";
import ExerciseDetail from "./pages/ExercisesDetails";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 text-gray-800">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exercices" element={<Exercises />} />
          <Route path="/exercise/:id" element={<ExerciseDetail />} />
          
          <Route path="/profil" element={<Profil />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/progression" element={<Progression />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/mon-programme" element={<MonProgramme />} />
          <Route path="/journal" element={<Journal />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
