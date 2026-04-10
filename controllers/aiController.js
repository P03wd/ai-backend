const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const processQuery = async (req, res) => {
  try {
    const { question, data } = req.body;

    // ✅ Convert data to readable format
    const dataset = JSON.stringify(data);

    const prompt = `
You are a data analyst AI.

You are given a dataset in JSON format:
${dataset}

User question:
"${question}"

Instructions:
- Always answer based ONLY on the dataset
- Be clear and direct
- If asking for "lowest", "highest", "average", calculate it
- If asking details, include name, city, and sales
- Do NOT ask user to repeat question

Answer:
`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile", // ✅ UPDATED MODEL
    });

    const answer = chatCompletion.choices[0]?.message?.content;

    res.json({ answer });

  } catch (err) {
    console.error("AI failed:", err);
    res.status(500).json({ error: "AI error" });
  }
};

module.exports = { processQuery };