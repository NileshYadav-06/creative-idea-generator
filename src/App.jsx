// import React, { useState, useCallback } from "react";
// import {
//   Sparkles,
//   Loader,
//   Send,
//   Lightbulb,
//   Cpu,
//   Target,
//   ListChecks,
//   Shield,
//   UserX,
//   Lock,
//   Key,
//   Save,
//   ChevronDown,
//   Menu,
//   X,
// } from "lucide-react";

// // Configuration variables provided by the environment

// const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

// // The API URL is simplified to rely on the environment's automatic header injection for authorization.
// const MODEL_NAME = import.meta.env.VITE_MODEL_NAME;
// const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${apiKey}`;
// // JSON Schema for structured output
// const ideaSchema = {
//   type: "ARRAY",
//   description: "A list of 5 to 10 unique marketing ideas.",
//   items: {
//     type: "OBJECT",
//     properties: {
//       angle: {
//         type: "STRING",
//         description:
//           "A creative marketing angle or theme for the product/niche.",
//       },
//       hook: {
//         type: "STRING",
//         description: "A catchy headline or opening hook based on the angle.",
//       },
//       idea: {
//         type: "STRING",
//         description: "A brief, actionable campaign idea or ad concept.",
//       },
//     },
//     required: ["angle", "hook", "idea"],
//   },
// };

// // Component for a single Idea Card
// const IdeaCard = ({ idea, index }) => (
//   <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg transform transition duration-300 hover:scale-[1.01] hover:shadow-xl border border-gray-100">
//     <div className="flex items-center mb-4">
//       <div className="text-xl font-extrabold w-8 h-8 flex items-center justify-center bg-indigo-500 text-white rounded-full mr-3 shadow-md">
//         {index + 1}
//       </div>
//       <h3 className="text-xl font-bold text-gray-800">{idea.angle}</h3>
//     </div>

//     <div className="space-y-3 text-gray-600">
//       <p className="flex items-start">
//         <Lightbulb className="w-5 h-5 text-indigo-400 mr-2 mt-1 shrink-0" />
//         <span className="font-semibold text-gray-700">Hook: </span>
//         {idea.hook}
//       </p>
//       <p className="flex items-start">
//         <Sparkles className="w-5 h-5 text-pink-400 mr-2 mt-1  shrink-0" />
//         <span className="font-semibold text-gray-700">Campaign Idea: </span>
//         {idea.idea}
//       </p>
//     </div>
//   </div>
// );

// // New Accordion Item Component
// const AccordionItem = ({ title, content, icon: Icon, isOpen, onClick }) => (
//   <div className="border-b border-gray-200">
//     <button
//       className="flex justify-between items-center w-full py-4 text-left font-semibold text-lg text-gray-700 hover:text-indigo-600 transition duration-150"
//       onClick={onClick}
//     >
//       <div className="flex items-center">
//         <Icon className="w-6 h-6 mr-3 text-indigo-500  shrink-0" />
//         {title}
//       </div>
//       <ChevronDown
//         className={`w-5 h-5 transform transition-transform duration-300 ${
//           isOpen ? "rotate-180" : "rotate-0"
//         }`}
//       />
//     </button>
//     <div
//       className={`overflow-hidden transition-all duration-500 ease-in-out ${
//         isOpen ? "max-h-96 opacity-100 py-2" : "max-h-0 opacity-0"
//       }`}
//       style={{ maxHeight: isOpen ? "1000px" : "0px" }} // Use a high max-height for smooth transition
//     >
//       <p className="text-gray-600 pb-4 pl-9">{content}</p>
//     </div>
//   </div>
// );

// // Main Application Component
// const App = () => {
//   const [niche, setNiche] = useState("");
//   const [ideas, setIdeas] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [isMenuOpen, setIsMenuOpen] = useState(false); // New state for mobile menu

//   // State for the Accordions (index of the open item)
//   const [openPrivacy, setOpenPrivacy] = useState(null);
//   const [openFaq, setOpenFaq] = useState(null);

//   // Accordion data
//   const privacyItems = [
//     {
//       title: "Data Collection & Input Usage",
//       icon: Shield,
//       content:
//         "We only collect the minimum required data: your product/niche input. This text is sent directly to the Gemini API for generation. We do not store, log, or index this input on our servers.",
//     },
//     {
//       title: "User Identification and Tracking",
//       icon: UserX,
//       content:
//         "This tool does not use cookies, user accounts, or persistent identifiers to track individual users. The service is entirely stateless and anonymous from an application perspective.",
//     },
//     {
//       title: "API Key Security",
//       icon: Lock,
//       content:
//         "The API key (which you provide) is stored only within the front-end code for direct API calls. It is your responsibility to manage the security and usage limits associated with that key. This application does not expose the key to unauthorized third parties.",
//     },
//   ];

//   const faqItems = [
//     {
//       title: "Q: Is an API Key truly necessary?",
//       icon: Key,
//       content:
//         'A: Yes. The generation feature requires access to the Gemini AI model, which is authenticated via your personal API key. The tool cannot function without it. Please refer to the instructions to obtain a free key from Google AI Studio. NOTE: If you are seeing errors, your key may be expired, and setting the key to "" will attempt automatic authentication.',
//     },
//     {
//       title: "Q: How do I ensure the ideas are high quality?",
//       icon: Sparkles,
//       content:
//         "A: The system uses an advanced prompt that instructs the AI to operate as an 'Elite, Viral Marketing Director.' Providing a highly specific and detailed niche or product description (e.g., 'Eco-friendly shoes for marathon runners in cold climates') yields the best, most targeted results.",
//     },
//     {
//       title: "Q: Can I save or export the generated ideas?",
//       icon: Save,
//       content:
//         "A: While the tool does not currently offer cloud storage, you can easily copy and paste the generated ideas into a document or spreadsheet. We recommend doing so immediately, as the ideas are cleared when the page refreshes.",
//     },
//   ];

//   const togglePrivacy = (index) =>
//     setOpenPrivacy(openPrivacy === index ? null : index);
//   const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);
//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

//   // Function to handle scrolling when a header link is clicked
//   const scrollToSection = (id) => {
//     const element = document.getElementById(id);
//     if (element) {
//       // Close menu on click for mobile
//       if (isMenuOpen) {
//         setIsMenuOpen(false);
//       }
//       // Use smooth behavior and account for the fixed header height (approx 80px)
//       const yOffset = -80;
//       const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
//       window.scrollTo({ top: y, behavior: "smooth" });
//     }
//   };

//   const generateIdeas = useCallback(async (productNiche) => {
//     if (!productNiche.trim()) {
//       setError("Please enter a product or niche to generate ideas.");
//       return;
//     }

//     setIsLoading(true);
//     setIdeas([]);
//     setError(null);

//     // --- ENHANCED SYSTEM PROMPT FOR SUPERIOR CREATIVITY ---
//     const systemPrompt = `You are an Elite, Viral Marketing Director specializing in disruptive digital campaigns. Your goal is to generate 8 distinct, emotionally resonant, and highly actionable marketing ideas for the user's product/niche.

//         For each idea, you must use an advanced marketing angle framework, such as:
//         1. **Pain/Solution:** Exaggerating the pre-product pain point and offering the product as the definitive, easy escape.
//         2. **Status/Aspiration:** Positioning the product as a gateway to an elevated social status or aspirational lifestyle.
//         3. **Unexpected Narrative:** Using a bizarre, counter-intuitive, or highly shareable story hook that disrupts the feed.
//         4. **Social Proof/Exclusivity:** Leveraging herd mentality (everyone's doing it) combined with scarcity (act now).

//         Your response MUST be a single JSON array conforming strictly to the provided schema. Do not include any text, reasoning, or markdown outside the JSON object.`;

//     const userQuery = `Generate 8 creative marketing angles, hooks, and campaign ideas for the following product or niche: "${productNiche}"`;

//     const payload = {
//       contents: [{ parts: [{ text: userQuery }] }],
//       systemInstruction: { parts: [{ text: systemPrompt }] },
//       generationConfig: {
//         responseMimeType: "application/json",
//         responseSchema: ideaSchema,
//       },
//     };

//     const maxRetries = 3;
//     let lastError = null;

//     for (let attempt = 0; attempt < maxRetries; attempt++) {
//       try {
//         const response = await fetch(API_URL, {
//           method: "POST",
//           // The Content-Type header is required for JSON payloads
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         });

//         if (!response.ok) {
//           throw new Error(
//             `HTTP error! status: ${response.status}. This usually indicates a problem with the API key or request payload.`
//           );
//         }

//         const result = await response.json();

//         const jsonText = result.candidates?.[0]?.content?.parts?.[0]?.text;
//         if (!jsonText) {
//           throw new Error("Received empty or malformed response from API.");
//         }

//         const parsedIdeas = JSON.parse(jsonText);

//         if (Array.isArray(parsedIdeas) && parsedIdeas.length > 0) {
//           setIdeas(parsedIdeas);
//           return; // Success, exit function
//         } else {
//           throw new Error(
//             "API returned valid JSON, but the array was empty or invalid."
//           );
//         }
//       } catch (err) {
//         lastError = err;
//         if (attempt < maxRetries - 1) {
//           // Exponential backoff
//           await new Promise((resolve) =>
//             setTimeout(resolve, Math.pow(2, attempt) * 1000)
//           );
//         }
//       }
//     }

//     console.error(
//       "Failed to generate ideas after multiple retries:",
//       lastError
//     );
//     setError(
//       `Failed to generate ideas. Error: ${lastError.message}. If the error is 400 or 403, please confirm your API key is valid or ensure the key variable is blank for automatic authentication.`
//     );
//   }, []); // Empty dependency array for useCallback, as dependencies are stable

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     generateIdeas(niche).finally(() => setIsLoading(false));
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center">
//       {/* Fixed Navigation Header - IMPROVED RESPONSIVENESS/AESTHETICS */}
//       <nav className="fixed top-0 left-0 w-full z-50 bg-purple-900/90 backdrop-blur-sm shadow-lg">
//         <div className="max-w-6xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3">
//           {/* Logo/Title Link */}
//           <div className="flex items-center space-x-2  shrink-0">
//             <Sparkles className="w-6 h-6 text-pink-400" />
//             <span className="text-lg font-bold text-white block">
//               Creative Spark
//             </span>
//           </div>

//           {/* Navigation Links (Hidden on small screens) */}
//           <div className="hidden md:flex space-x-4">
//             <a
//               href="#how-it-works"
//               className="text-sm font-medium text-gray-200 hover:text-pink-300 transition duration-150 p-2 rounded-lg hover:bg-white/10"
//               onClick={(e) => {
//                 e.preventDefault();
//                 scrollToSection("how-it-works-section");
//               }}
//             >
//               How It Works
//             </a>
//             <a
//               href="#privacy-policy"
//               className="text-sm font-medium text-gray-200 hover:text-pink-300 transition duration-150 p-2 rounded-lg hover:bg-white/10"
//               onClick={(e) => {
//                 e.preventDefault();
//                 scrollToSection("privacy-policy-section");
//               }}
//             >
//               Privacy Policy
//             </a>
//             <a
//               href="#faqs"
//               className="text-sm font-medium text-gray-200 hover:text-pink-300 transition duration-150 p-2 rounded-lg hover:bg-white/10"
//               onClick={(e) => {
//                 e.preventDefault();
//                 scrollToSection("faqs-section");
//               }}
//             >
//               FAQs
//             </a>
//           </div>

//           {/* Mobile Menu Button (Shown on small screens) */}
//           <button
//             className="md:hidden text-white p-2 rounded-md hover:bg-white/10 transition duration-150"
//             onClick={toggleMenu}
//             aria-label="Toggle menu"
//           >
//             {isMenuOpen ? (
//               <X className="w-6 h-6" />
//             ) : (
//               <Menu className="w-6 h-6" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Menu Drawer (Conditionally rendered) */}
//         <div
//           className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
//             isMenuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div className="flex flex-col space-y-1 p-4 bg-purple-800/95">
//             <a
//               href="#how-it-works"
//               className="text-white font-medium hover:text-pink-300 p-2 rounded-md hover:bg-purple-700/80"
//               onClick={(e) => {
//                 e.preventDefault();
//                 scrollToSection("how-it-works-section");
//               }}
//             >
//               How It Works
//             </a>
//             <a
//               href="#privacy-policy"
//               className="text-white font-medium hover:text-pink-300 p-2 rounded-md hover:bg-purple-700/80"
//               onClick={(e) => {
//                 e.preventDefault();
//                 scrollToSection("privacy-policy-section");
//               }}
//             >
//               Privacy Policy
//             </a>
//             <a
//               href="#faqs"
//               className="text-white font-medium hover:text-pink-300 p-2 rounded-md hover:bg-purple-700/80"
//               onClick={(e) => {
//                 e.preventDefault();
//                 scrollToSection("faqs-section");
//               }}
//             >
//               FAQs
//             </a>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content (pt-20 adds top padding to account for fixed header) */}
//       <div className="w-full flex flex-col items-center pt-20">
//         {/* Visual Gradient Block (Existing Header Section) */}
//         <div
//           className="w-full max-w-6xl text-center py-12 px-6 rounded-b-[40px] shadow-2xl
//                                 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white
//                                 lg:rounded-xl mb-10"
//         >
//           <Sparkles
//             className="w-12 h-12 mx-auto mb-3 text-white"
//             strokeWidth={2.5}
//           />
//           <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
//             Creative Campaign Spark
//           </h1>
//           <p className="text-xl font-light opacity-90">
//             Generate unique marketing angles, hooks, and ad ideas.
//           </p>
//         </div>

//         <div className="w-full max-w-4xl px-4">
//           {/* Input Form */}
//           <form
//             onSubmit={handleSubmit}
//             className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200 mb-8"
//           >
//             <label
//               htmlFor="niche-input"
//               className="block text-lg font-semibold text-gray-700 mb-3"
//             >
//               Enter your Product or Niche (e.g., "AI-powered recipe app" or
//               "Eco-friendly coffee mugs")
//             </label>
//             <div className="flex flex-col sm:flex-row gap-3">
//               <input
//                 id="niche-input"
//                 type="text"
//                 value={niche}
//                 onChange={(e) => setNiche(e.target.value)}
//                 placeholder="e.g., Sustainable running shoes"
//                 className=" grow p-4 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 text-lg shadow-sm"
//                 disabled={isLoading}
//                 required
//               />
//               <button
//                 type="submit"
//                 className="shrink-0 w-full sm:w-auto px-8 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition duration-200 transform hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
//                 disabled={isLoading || !niche.trim()}
//               >
//                 {isLoading ? (
//                   <div className="flex items-center justify-center">
//                     <Loader className="w-6 h-6 animate-spin mr-2" />
//                     Generating...
//                   </div>
//                 ) : (
//                   <div className="flex items-center justify-center">
//                     <Send className="w-5 h-5 mr-2" />
//                     Generate Ideas
//                   </div>
//                 )}
//               </button>
//             </div>
//           </form>

//           {/* Error Message */}
//           {error && (
//             <div
//               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative mb-6 shadow-md"
//               role="alert"
//             >
//               <strong className="font-bold">Error:</strong>
//               <span className="block sm:inline ml-2">{error}</span>
//             </div>
//           )}

//           {/* Results Display */}
//           {ideas.length > 0 && (
//             <div className="space-y-6 mb-12">
//               <h2 className="text-3xl font-extrabold text-gray-800 border-b pb-2 border-indigo-200">
//                 Generated Ideas for "{niche}"
//               </h2>
//               <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
//                 {ideas.map((idea, index) => (
//                   <IdeaCard key={index} idea={idea} index={index} />
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* ------------------------------------------------------------------ */}
//           {/* NEW: HOW IT WORKS SECTION */}
//           {/* ------------------------------------------------------------------ */}
//           <section id="how-it-works-section" className="py-12 md:py-16">
//             <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-10 border-b pb-2 border-pink-200">
//               How Creative Spark Works
//             </h2>
//             <div className="grid md:grid-cols-3 gap-8">
//               <div className="text-center p-6 bg-white rounded-xl shadow-lg border-t-4 border-indigo-500 transition duration-300 hover:shadow-xl">
//                 <Target className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
//                 <h3 className="text-xl font-bold mb-3 text-gray-800">
//                   1. Define Your Target
//                 </h3>
//                 <p className="text-gray-600 text-sm">
//                   Input your product or niche with as much detail as possible.
//                   This defines the goal for the AI director.
//                 </p>
//               </div>
//               <div className="text-center p-6 bg-white rounded-xl shadow-lg border-t-4 border-purple-500 transition duration-300 hover:shadow-xl">
//                 <Cpu className="w-12 h-12 text-purple-500 mx-auto mb-4" />
//                 <h3 className="text-xl font-bold mb-3 text-gray-800">
//                   2. AI Strategy Processing
//                 </h3>
//                 <p className="text-gray-600 text-sm">
//                   The Gemini LLM, acting as a Viral Marketing Director, applies
//                   advanced creative frameworks (Pain/Solution, Status,
//                   Narrative) to your input.
//                 </p>
//               </div>
//               <div className="text-center p-6 bg-white rounded-xl shadow-lg border-t-4 border-pink-500 transition duration-300 hover:shadow-xl">
//                 <ListChecks className="w-12 h-12 text-pink-500 mx-auto mb-4" />
//                 <h3 className="text-xl font-bold mb-3 text-gray-800">
//                   3. Structured Campaign Output
//                 </h3>
//                 <p className="text-gray-600 text-sm">
//                   Receive 8 unique, ready-to-use ideas structured into Angle,
//                   Hook, and Campaign Idea for immediate deployment.
//                 </p>
//               </div>
//             </div>
//           </section>

//           {/* ------------------------------------------------------------------ */}
//           {/* NEW: PRIVACY POLICY SECTION (Accordion) */}
//           {/* ------------------------------------------------------------------ */}
//           <section id="privacy-policy-section" className="py-12 md:py-16">
//             <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-10 border-b pb-2 border-indigo-200">
//               Privacy Policy
//             </h2>
//             <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
//               {privacyItems.map((item, index) => (
//                 <AccordionItem
//                   key={index}
//                   title={item.title}
//                   content={item.content}
//                   icon={item.icon}
//                   isOpen={openPrivacy === index}
//                   onClick={() => togglePrivacy(index)}
//                 />
//               ))}
//             </div>
//           </section>

//           {/* ------------------------------------------------------------------ */}
//           {/* NEW: FAQs SECTION (Accordion) */}
//           {/* ------------------------------------------------------------------ */}
//           <section id="faqs-section" className="py-12 md:py-16">
//             <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-10 border-b pb-2 border-pink-200">
//               Frequently Asked Questions (FAQs)
//             </h2>
//             <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
//               {faqItems.map((item, index) => (
//                 <AccordionItem
//                   key={index}
//                   title={item.title}
//                   content={item.content}
//                   icon={item.icon}
//                   isOpen={openFaq === index}
//                   onClick={() => toggleFaq(index)}
//                 />
//               ))}
//             </div>
//           </section>
//         </div>

//         {/* Footer / Spacer */}
//         <div className="py-12"></div>
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useState, useCallback } from "react";
import { Loader, Send } from "lucide-react";

import Header from "./components/Header";
import IdeaCard from "./components/IdeaCard";
import HeroSection from "./sections/Hero";
import HowItWorks from "./sections/HowItWorks";
import PrivacyPolicy from "./sections/PrivacyPolicy";
import FAQs from "./sections/FAQs";

import { generateIdeas } from "./services/generateIdeas";

const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
const MODEL = import.meta.env.VITE_MODEL_NAME;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;

export default function App() {
  const [niche, setNiche] = useState("");
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [openPrivacy, setOpenPrivacy] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await generateIdeas(niche, API_URL);
      setIdeas(response);
    } catch (err) {
      setError(err.message);
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      <Header isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />

      <div className="w-full flex flex-col items-center pt-20">
        <HeroSection />

        <div className="w-full max-w-4xl px-4">
          {/* INPUT FORM - unchanged */}
          <form
            onSubmit={handleGenerate}
            className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200 mb-8"
          >
            <label
              htmlFor="niche"
              className="block text-lg font-semibold text-gray-700 mb-3"
            >
              Enter your Product or Niche
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="niche"
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="e.g., sustainable running shoes"
                className="grow p-4 border border-gray-300 rounded-xl focus:ring-indigo-500 text-lg shadow-sm"
                required
                disabled={isLoading}
              />

              <button
                type="submit"
                disabled={!niche.trim() || isLoading}
                className="shrink-0 w-full sm:w-auto px-8 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition hover:scale-[1.02]"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <Loader className="animate-spin w-6 h-6 mr-2" />
                    Generating...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Send className="w-5 h-5 mr-2" />
                    Generate Ideas
                  </div>
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-xl shadow-md mb-6">
              {error}
            </div>
          )}

          {ideas.length > 0 && (
            <div className="space-y-6 mb-12">
              <h2 className="text-3xl font-extrabold text-gray-800 border-b pb-2">
                Generated Ideas for "{niche}"
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                {ideas.map((idea, index) => (
                  <IdeaCard key={index} idea={idea} index={index} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sections */}
        <HowItWorks />

        <PrivacyPolicy
          openIndex={openPrivacy}
          toggle={(i) => setOpenPrivacy(openPrivacy === i ? null : i)}
        />

        <FAQs
          openIndex={openFaq}
          toggle={(i) => setOpenFaq(openFaq === i ? null : i)}
        />

        <div className="py-12"></div>
      </div>
    </div>
  );
}
