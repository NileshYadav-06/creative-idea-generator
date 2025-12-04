import { ChevronDown } from "lucide-react";

export default function AccordionItem({
  title,
  content,
  icon: Icon,
  isOpen,
  onClick,
}) {
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={onClick}
        className="flex justify-between items-center w-full py-4 text-left font-semibold text-lg text-gray-700 hover:text-indigo-600 transition duration-150"
      >
        <div className="flex items-center">
          <Icon className="w-6 h-6 mr-3 text-indigo-500" />
          {title}
        </div>

        <ChevronDown
          className={`w-5 h-5 transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 py-2" : "max-h-0 opacity-0"
        }`}
        style={{ maxHeight: isOpen ? "1000px" : "0px" }}
      >
        <p className="text-gray-600 pb-4 pl-9">{content}</p>
      </div>
    </div>
  );
}
