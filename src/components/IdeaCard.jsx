import { Lightbulb, Sparkles } from "lucide-react";

export default function IdeaCard({ idea, index }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg transform transition duration-300 hover:scale-[1.01] hover:shadow-xl border border-gray-100">
      <div className="flex items-center mb-4">
        <div className="text-xl font-extrabold w-8 h-8 flex items-center justify-center bg-indigo-500 text-white rounded-full mr-3 shadow-md">
          {index + 1}
        </div>
        <h3 className="text-xl font-bold text-gray-800">{idea.angle}</h3>
      </div>

      <div className="space-y-3 text-gray-600">
        <p className="flex items-start">
          <Lightbulb className="w-5 h-5 text-indigo-400 mr-2 mt-1" />
          <span className="font-semibold text-gray-700">Hook: </span>
          {idea.hook}
        </p>

        <p className="flex items-start">
          <Sparkles className="w-5 h-5 text-pink-400 mr-2 mt-1" />
          <span className="font-semibold text-gray-700">Campaign Idea: </span>
          {idea.idea}
        </p>
      </div>
    </div>
  );
}
