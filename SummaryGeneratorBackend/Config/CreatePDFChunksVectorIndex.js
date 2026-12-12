require("dotenv").config({ quiet: true });

const mongoose = require("mongoose");
const ConnectDatabase = require("./connection.js");
const PDFChunkDatabase = require("../Models/PDFChunkDatabase.js");

const INDEX_NAME = "pdf_chunks_vector_index";
const definition = {
  fields: [
    {
      type: "vector",
      path: "embedding",
      numDimensions: 3072,
      similarity: "euclidean",
    },
    { type: "filter", path: "chatId" },
    { type: "filter", path: "UserID" },
  ],
};

function normalize(value) {
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, normalize(value[key])]),
    );
  }
  return value;
}

async function CreatePDFChunksVectorIndex() {
  try {
    await ConnectDatabase();

    const collection = PDFChunkDatabase.collection;
    let indexes = await collection.listSearchIndexes().toArray();
    const existing = indexes.find((index) => index.name === INDEX_NAME);

    if (existing) {
      const existingDefinition =
        existing.latestDefinition || existing.definition;

      if (
        !existingDefinition ||
        JSON.stringify(normalize(existingDefinition)) !==
          JSON.stringify(normalize(definition))
      ) {
        throw new Error(
          `Atlas index ${INDEX_NAME} already exists with a different or unverifiable definition. It was not changed.`,
c        );
      }

      console.log(`Atlas Vector Search index ${INDEX_NAME} already matches.`);
    } else {
      await collection.createSearchIndex({
        name: INDEX_NAME,
        type: "vectorSearch",
        definition,
      });
      console.log(`Atlas Vector Search index ${INDEX_NAME} creation requested.`);
    }

    for (let attempt = 0; attempt < 120; attempt += 1) {
      indexes = await collection.listSearchIndexes().toArray();
      const index = indexes.find((item) => item.name === INDEX_NAME);

      if (index?.status === "READY") {
        console.log(`Atlas Vector Search index ${INDEX_NAME} is READY.`);
        return;
      }

      if (index?.status === "FAILED") {
        throw new Error(`Atlas Vector Search index ${INDEX_NAME} failed to build.`);
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    throw new Error(
      `Timed out waiting for Atlas Vector Search index ${INDEX_NAME} to become READY. Check its status in Atlas.`,
    );
  } finally {
    await mongoose.disconnect();
  }
}

CreatePDFChunksVectorIndex().catch((error) => {
  console.error("Unable to configure the PDF chunk Vector Search index:", error.message);
  process.exitCode = 1;
});
