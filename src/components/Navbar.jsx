import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import DeconnexionButton from "./DeconexionButton";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Exercices", path: "/exercices" },
    { name: "Programmes", path: "/programmes" },
    { name: "Profil", path: "/profil" },
    { name: "Progression", path: "/progression" },
    { name: "Programmes", path: "/programmes" },
    { name: "Mon Programme", path: "/mon-programme" },
    { name: "suivi entrainement ", path: "/journal" },
  ];

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold text-red-500">MuscuPro</div>

        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path} className="hover:text-red-400">
              {link.name}
            </Link>
          ))}
        </div>
        <DeconnexionButton />
        <button
          className="md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="block text-white hover:text-red-400"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
