import { useState } from "react";
import axios from "axios";

export default function InputForm({ setResults }) {
  const [district, setDistrict] = useState("");
  const [season, setSeason] = useState("");
  const [soil, setSoil] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await axios.post("http://localhost:8000/recommend", {
      district,
      season,
      soil
    });
    setResults(response.data);
  };

  return (
    <form onSubmit={handleSubmit} 
      className="max-w-lg mx-auto bg-yellow-50 p-6 rounded-xl shadow-lg space-y-4 border-2 border-green-200">
      
      <label className="block font-medium text-green-800">
        📍 Which district are you farming in?
      </label>
      <input type="text" placeholder="e.g. Tumkur"
        className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500"
        value={district} onChange={(e) => setDistrict(e.target.value)}
      />

      <label className="block font-medium text-green-800">
        ☀️ What is the current season?
      </label>
      <input type="text" placeholder="e.g. Kharif / Rabi"
        className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500"
        value={season} onChange={(e) => setSeason(e.target.value)}
      />

      <label className="block font-medium text-green-800">
        🌾 What type of soil do you have?
      </label>
      <input type="text" placeholder="e.g. Red, Black, Sandy"
        className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500"
        value={soil} onChange={(e) => setSoil(e.target.value)}
      />

      <button type="submit"
        className="w-full bg-green-700 text-white p-3 rounded-lg hover:bg-green-800 text-lg font-semibold">
        🌱 Find My Best Crops
      </button>
    </form>
  );
}