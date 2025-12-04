import { Target, Cpu, ListChecks } from "lucide-react";

export default function HowItWorks() {
  return (
    <section id="how-it-works-section" className="py-12 md:py-16">
      <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-10 border-b pb-2 border-pink-200">
        How Creative Spark Works
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center p-6 bg-white rounded-xl shadow-lg border-t-4 border-indigo-500 hover:shadow-xl transition">
          <Target className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">1. Define Your Target</h3>
          <p className="text-gray-600 text-sm">
            Input your niche with as much detail as possible.
          </p>
        </div>

        <div className="text-center p-6 bg-white rounded-xl shadow-lg border-t-4 border-purple-500 hover:shadow-xl transition">
          <Cpu className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">2. AI Strategy Processing</h3>
          <p className="text-gray-600 text-sm">
            Gemini applies marketing frameworks to your input.
          </p>
        </div>

        <div className="text-center p-6 bg-white rounded-xl shadow-lg border-t-4 border-pink-500 hover:shadow-xl transition">
          <ListChecks className="w-12 h-12 text-pink-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">3. Structured Output</h3>
          <p className="text-gray-600 text-sm">
            Receive 8 actionable marketing ideas instantly.
          </p>
        </div>
      </div>
    </section>
  );
}
