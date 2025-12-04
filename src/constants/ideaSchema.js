export const ideaSchema = {
  type: "ARRAY",
  description: "A list of 5 to 10 unique marketing ideas.",
  items: {
    type: "OBJECT",
    properties: {
      angle: { type: "STRING" },
      hook: { type: "STRING" },
      idea: { type: "STRING" },
    },
    required: ["angle", "hook", "idea"],
  },
};
