export default function ShapChart({ image }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="text-xl font-bold text-green-800 mb-3">📉 Why We Chose These Crops</h2>
      <p className="text-gray-600 mb-2">
        Based on your soil, weather, and market prices, here’s why these crops are a good fit:
      </p>
      <img src={`http://localhost:8000/${image}`} alt="Reasoning Chart" className="rounded-lg" />
    </div>
  );
}