function ExerciseCard({ name, category, image }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4">
      <img src={image} alt={name} className="w-full h-40 object-cover rounded-lg" />
      <h3 className="text-xl font-bold mt-2">{name}</h3>
      <p className="text-gray-500">{category}</p>
    </div>
  );
}

export default ExerciseCard;
