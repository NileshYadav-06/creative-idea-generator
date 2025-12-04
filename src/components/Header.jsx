import { Sparkles, Menu, X } from "lucide-react";
import { scrollToSection } from "../utils/scrollToSection";

export default function Header({ isMenuOpen, toggleMenu }) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-purple-900/90 backdrop-blur-sm shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-6 h-6 text-pink-400" />
          <span className="text-lg font-bold text-white">Creative Spark</span>
        </div>

        <div className="hidden md:flex space-x-4">
          {[
            { id: "how-it-works-section", label: "How It Works" },
            { id: "privacy-policy-section", label: "Privacy Policy" },
            { id: "faqs-section", label: "FAQs" },
          ].map((item) => (
            <button
              key={item.id}
              className="text-sm font-medium text-gray-200 hover:text-pink-300 transition duration-150 p-2 rounded-lg hover:bg-white/10"
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          className="md:hidden text-white p-2 rounded-md hover:bg-white/10 transition"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-1 p-4 bg-purple-800/95">
          <button
            className="text-white font-medium hover:text-pink-300 p-2 rounded-md hover:bg-purple-700/80"
            onClick={() => scrollToSection("how-it-works-section", toggleMenu)}
          >
            How It Works
          </button>

          <button
            className="text-white font-medium hover:text-pink-300 p-2 rounded-md hover:bg-purple-700/80"
            onClick={() =>
              scrollToSection("privacy-policy-section", toggleMenu)
            }
          >
            Privacy Policy
          </button>

          <button
            className="text-white font-medium hover:text-pink-300 p-2 rounded-md hover:bg-purple-700/80"
            onClick={() => scrollToSection("faqs-section", toggleMenu)}
          >
            FAQs
          </button>
        </div>
      </div>
    </nav>
  );
}
