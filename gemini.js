const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: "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"
});

async function getAnswer(question) {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: question,
      },
    ],
    model: "llama-3.3-70b-versatile",
  });

  return chatCompletion.choices[0].message.content;
}

module.exports = getAnswer;