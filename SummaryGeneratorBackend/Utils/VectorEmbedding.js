let { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

let apiKeys = [
  process.env.ChatSummary1,
  process.env.ChatSummary2,
  process.env.ChatSummary3,
  process.env.ChatSummary4,
  process.env.ChatSummary5,
  process.env.ChatSummary6,
  process.env.ChatSummary7,
].filter(Boolean);

let PDFTextVector = async (data) => {
  let lastError = null;

  //  Try each API key one by one
  for (let key of apiKeys) {
    try {
      const ai = new GoogleGenAI({ apiKey: key }); //  Use ONE key at a time
      const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: data,
      });

      const vectors = response.embeddings?.map((embedding) => embedding.values);

      if (
        !vectors ||
        vectors.length !== (Array.isArray(data) ? data.length : 1) ||
        vectors.some((vector) => !Array.isArray(vector) || vector.length !== 3072)
      ) {
        throw new Error("Embedding response did not contain valid 3072-dimension vectors.");
      }

      console.log(`Generated ${vectors.length} 3072-dimension embedding(s).`);
      return vectors;
    } catch (error) {
      lastError = error;
      console.warn(` API key failed, trying next...`);
      continue; // Try next key
    }
  }

  //  All keys failed, throw error
  console.error("All embedding API keys failed:", lastError?.message);

  const status =
    lastError?.status || lastError?.response?.status || lastError?.error?.code;

  if (status === 429) {
    const err = new Error("Please try again after 24 hours");
    err.status = 429;
    throw err;
  }

  if (status === 500) {
    const err = new Error("Please try again after some time");
    err.status = 500;
    throw err;
  }

  // Generic error
  const err = new Error("Failed to generate embeddings");
  err.status = 500;
  throw err;
};

module.exports = PDFTextVector;
