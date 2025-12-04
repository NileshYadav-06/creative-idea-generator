// import AccordionItem from "../components/AccordionItem";
// import { privacyItems } from "../constants/privacyItems";

// export default function PrivacyPolicy({ openIndex, toggle }) {
//   return (
//     <section id="privacy-policy-section" className="py-12 md:py-16  ">
//       <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-10 border-b pb-2 border-indigo-200">
//         Privacy Policy
//       </h2>

//       <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
//         {privacyItems.map((item, index) => (
//           <AccordionItem
//             key={index}
//             title={item.title}
//             content={item.content}
//             icon={item.icon}
//             isOpen={openIndex === index}
//             onClick={() => toggle(index)}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

import AccordionItem from "../components/AccordionItem";
import { privacyItems } from "../constants/privacyItems";

export default function PrivacyPolicy({ openIndex, toggle }) {
  return (
    <section id="privacy-policy-section" className="py-12 md:py-16">
      <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-10 border-b pb-2 border-indigo-200">
        Privacy Policy
      </h2>

      <div className="max-w-6xl mx-auto px-4">
        {" "}
        {/* FIX ADDED */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          {privacyItems.map((item, index) => (
            <AccordionItem
              key={index}
              title={item.title}
              content={item.content}
              icon={item.icon}
              isOpen={openIndex === index}
              onClick={() => toggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
