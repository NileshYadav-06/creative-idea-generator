import { Shield, UserX, Lock } from "lucide-react";

export const privacyItems = [
  {
    title: "Data Collection & Input Usage",
    icon: Shield,
    content:
      "We only collect the minimum required data: your product/niche input. This text is sent directly to the Gemini API for generation. We do not store, log, or index this input on our servers.",
  },
  {
    title: "User Identification and Tracking",
    icon: UserX,
    content:
      "This tool does not use cookies, user accounts, or persistent identifiers to track individual users. The service is entirely stateless and anonymous from an application perspective.",
  },
  {
    title: "API Key Security",
    icon: Lock,
    content:
      "The API key (which you provide) is stored only within the front-end code for direct API calls. It is your responsibility to manage the security and usage limits associated with that key. This application does not expose the key to unauthorized third parties.",
  },
];
