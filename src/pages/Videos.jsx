function Videos() {
  const videoList = [
    {
      title: "Développé couché – Technique",
      url: "https://www.youtube.com/embed/HBXn_SAlPw0?si=QO-qz49vO9ibfh3Y",
    },
    {
      title: "Squat – Exécution parfaite",
      url: "https://www.youtube.com/embed/YaXPRqUwItQ",
    },
    {
      title: "Soulevé de terre – Comment bien faire",
      url: "https://www.youtube.com/embed/YIqGlgzrMZI?si=fWnFgub9zNNE8WKg",
    },
  ];

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">Vidéos d'exercices</h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {videoList.map((video, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-xl shadow-md">
            <h2 className="text-lg font-semibold mb-2">{video.title}</h2>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                className="w-full h-64 rounded-md"
                src={video.url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Videos;
