import { Key, Sparkles, Save } from "lucide-react";

export const faqItems = [
  {
    title: "Q: Is an API Key truly necessary?",
    icon: Key,
    content:
      'A: Yes, the generation feature requires a Gemini AI API key. Setting the key to "" will attempt automatic authentication.',
  },
  {
    title: "Q: How do I ensure the ideas are high quality?",
    icon: Sparkles,
    content:
      "Provide detailed niche information. More detail produces more targeted marketing ideas.",
  },
  {
    title: "Q: Can I save or export the generated ideas?",
    icon: Save,
    content:
      "Copy & paste the ideas manually for now. Export & save options are coming soon.",
  },
];
