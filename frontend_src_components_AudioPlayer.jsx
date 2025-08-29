import ReactAudioPlayer from "react-audio-player";

export default function AudioPlayer({ audio }) {
  return (
    <div className="bg-yellow-50 p-4 rounded-xl shadow">
      <h2 className="text-xl font-bold text-green-800 mb-3">👂 Listen to Advice in Your Language</h2>
      <p className="text-gray-600 mb-2">Click play to hear farming guidance:</p>
      <ReactAudioPlayer src={`http://localhost:8000/${audio}`} controls className="w-full" />
    </div>
  );
}