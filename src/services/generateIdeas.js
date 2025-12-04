import { ideaSchema } from "../constants/ideaSchema";

export const generateIdeas = async (productNiche, API_URL) => {
  const systemPrompt = `You are an Elite, Viral Marketing Director specializing in disruptive digital campaigns. Your goal is to generate 8 distinct, emotionally resonant, and highly actionable marketing ideas.

For each idea, use:
1. Pain/Solution
2. Status/Aspiration
3. Unexpected Narrative
4. Social Proof/Exclusivity

Return ONLY a valid JSON array matching the schema.`;

  const userQuery = `Generate 8 marketing angles, hooks, and ideas for: "${productNiche}"`;

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: ideaSchema,
    },
  };

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const result = await response.json();
  const jsonText = result.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!jsonText) throw new Error("Malformed API response");

  return JSON.parse(jsonText);
};
