import { Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="w-full max-w-6xl text-center py-12 px-6 rounded-b-[40px] shadow-2xl bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white lg:rounded-xl mb-10 mt-20">
      <Sparkles
        className="w-12 h-12 mx-auto mb-3 text-white"
        strokeWidth={2.5}
      />
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
        Creative Campaign Spark
      </h1>
      <p className="text-xl font-light opacity-90">
        Generate unique marketing angles, hooks, and ad ideas.
      </p>
    </div>
  );
}
