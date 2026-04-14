const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const processQuery = async (query, data) => {
  try {
    // ✅ Safety checks
    if (!query) return "There is no question to answer.";
    if (!data || data.length === 0) return "No data available.";

    // ✅ Convert dataset to string
    const dataset = JSON.stringify(data);

    // ✅ AI Prompt
    const prompt = `
You are a smart data analyst AI.

Dataset:
${dataset}

User Question:
"${query}"

Instructions:
- Answer ONLY using the dataset
- Be short and clear
- If "top" or "highest" → give highest sales
- If "lowest" → give lowest sales
- If "average" → calculate average
- If "city" → include city name
- Always include name and sales if relevant
- Do NOT say "I don't know" unless truly not possible

Answer:
`;

    // ✅ Call Groq AI
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
    });

    const answer = chatCompletion.choices[0]?.message?.content;

    return answer || "No response from AI";

  } catch (err) {
    console.error("🔥 AI CONTROLLER ERROR:", err);
    return "AI failed to process the request.";
  }
};

module.exports = { processQuery };