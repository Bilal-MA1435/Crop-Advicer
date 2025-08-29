import { useState } from "react";
import InputForm from "./components/InputForm";
import Recommendations from "./components/Recommendations";
import ShapChart from "./components/ShapChart";
import AudioPlayer from "./components/AudioPlayer";

function App() {
  const [results, setResults] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-green-100 p-6">
      <h1 className="text-4xl font-extrabold text-center text-green-900 mb-6">
        🌱 Smart Crop Advisor for Farmers
      </h1>
      <p className="text-center text-gray-700 mb-6">
        Tell us about your farm, and we’ll suggest the best crops for your soil, season, and market 🌾
      </p>
      <InputForm setResults={setResults} />
      {results && (
        <div className="mt-6 space-y-4">
          <Recommendations data={results.recommendations} />
          <ShapChart image={results.shap_chart} />
          <AudioPlayer audio={results.audio_url} />
        </div>
      )}
    </div>
  );
}

export default App;