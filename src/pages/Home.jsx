

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white px-4">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-center">
        Bienvenue sur <span className="text-red-500">MuscuPro</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-300 max-w-2xl text-center mb-8">
        Explore des centaines d'exercices, construis ton programme personnalisé,
        et atteins tes objectifs plus vite.
      </p>

      <div className="mt-12 max-w-4xl">
        <img
          src="/img/OIP.jpg"
          alt="musculation"
          className="rounded-2xl shadow-lg w-full"
        />
      </div>
      
    </div>
  );
}

export default Home;
