const mongoose = require("mongoose");
const PDFTextVector = require("./VectorEmbedding.js");
const createChunks = require("./CreateChunks.js");
const PDFChunkDatabase = require("../Models/PDFChunkDatabase.js");

const EMBEDDING_DIMENSIONS = 3072;

async function PDFTextMongoDb(text, chatId, userId) {
  const chunks = createChunks(text, 700);

  if (chunks.length === 0) {
    throw new Error("No readable text chunks were produced from this PDF.");
  }

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new Error("The authenticated user ID is invalid.");
  }

  const vectors = await PDFTextVector(chunks);

  if (vectors.length !== chunks.length) {
    throw new Error("The embedding service returned an unexpected vector count.");
  }

  const chunkDocuments = chunks.map((chunk, chunkIndex) => {
    const embedding = vectors[chunkIndex];

    if (!Array.isArray(embedding) || embedding.length !== EMBEDDING_DIMENSIONS) {
      throw new Error(
        `Embedding ${chunkIndex} must contain ${EMBEDDING_DIMENSIONS} dimensions.`,
      );
    }

    return {
      chunkId: `${chatId}_chunk_${chunkIndex}`,
      chatId: String(chatId),
      UserID: userId,
      chunkIndex,
      text: chunk,
      embedding,
      metadata: { chatId: String(chatId) },
    };
  });

  await PDFChunkDatabase.insertMany(chunkDocuments);
  return true;
}

module.exports = PDFTextMongoDb;
