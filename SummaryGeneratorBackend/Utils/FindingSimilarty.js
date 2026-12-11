const mongoose = require("mongoose");
const PDFTextVector = require("./VectorEmbedding.js");
const PDFChunkDatabase = require("../Models/PDFChunkDatabase.js");

const INDEX_NAME = "pdf_chunks_vector_index";
const TOP_K = 10;
const NUM_CANDIDATES = 100;
const INDEX_REFRESH_ATTEMPTS = 30;
const INDEX_REFRESH_INTERVAL_MS = 1000;

async function FindingSimilarty(PDFID, Question, UserID) {
  if (!mongoose.Types.ObjectId.isValid(UserID)) {
    throw new Error("The authenticated user ID is invalid.");
  }

  try {
    const expectedResults = Math.min(
      TOP_K,
      await PDFChunkDatabase.countDocuments({
        chatId: String(PDFID),
        UserID: new mongoose.Types.ObjectId(UserID),
      }),
    );

    if (expectedResults === 0) {
      return { chunks: [], distances: [], ids: [] };
    }

    const [queryVector] = await PDFTextVector(Question);

    if (!queryVector || queryVector.length !== 3072) {
      throw new Error("The query embedding must contain 3072 dimensions.");
    }

    let results = [];
    for (let attempt = 0; attempt < INDEX_REFRESH_ATTEMPTS; attempt += 1) {
      results = await PDFChunkDatabase.aggregate([
        {
          $vectorSearch: {
            index: INDEX_NAME,
            path: "embedding",
            queryVector,
            numCandidates: NUM_CANDIDATES,
            limit: TOP_K,
            filter: {
              chatId: String(PDFID),
              UserID: new mongoose.Types.ObjectId(UserID),
            },
          },
        },
        {
          $project: {
            _id: 0,
            chunkId: 1,
            text: 1,
            metadata: 1,
            score: { $meta: "vectorSearchScore" },
          },
        },
      ]);

      if (results.length >= expectedResults) break;
      if (attempt < INDEX_REFRESH_ATTEMPTS - 1) {
        await new Promise((resolve) =>
          setTimeout(resolve, INDEX_REFRESH_INTERVAL_MS),
        );
      }
    }

    if (results.length < expectedResults) {
      const error = new Error(
        "MongoDB Vector Search has not indexed this PDF yet. Please retry shortly.",
      );
      error.status = 503;
      throw error;
    }

    return {
      chunks: results.map((result) => result.text),
      distances: results.map((result) => result.score),
      ids: results.map((result) => result.chunkId),
    };
  } catch (error) {
    const status =
      error?.status || error?.response?.status || error?.error?.code;

    if (status === 429) {
      const err = new Error("Please try again after 24 hours.");
      err.status = 429;
      throw err;
    }

    if (status === 500) {
      const err = new Error("Please try again after some time.");
      err.status = 500;
      throw err;
    }

    throw error;
  }
}

module.exports = FindingSimilarty;
