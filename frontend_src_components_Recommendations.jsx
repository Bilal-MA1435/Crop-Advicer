export default function Recommendations({ data }) {
  return (
    <div className="bg-green-100 p-4 rounded-xl shadow">
      <h2 className="text-xl font-bold text-green-800 mb-3">✅ Your Top Crop Choices</h2>
      <ul className="list-disc list-inside space-y-1">
        {data.map((crop, idx) => (
          <li key={idx} className="text-lg text-gray-800">🌾 {crop}</li>
        ))}
      </ul>
    </div>
  );
}