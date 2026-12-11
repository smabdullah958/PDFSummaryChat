const mongoose = require("mongoose");

const PDFChunkSchema = new mongoose.Schema(
  {
    chunkId: {
      type: String,
      required: true,
      unique: true,
    },
    chatId: {
      type: String,
      required: true,
      index: true,
    },
    UserID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    chunkIndex: {
      type: Number,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    embedding: {
      type: [Number],
      required: true,
      validate: {
        validator: (vector) => vector.length === 3072,
        message: "PDF chunk embeddings must contain 3072 dimensions.",
      },
    },
    metadata: {
      chatId: {
        type: String,
        required: true,
      },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("PDFChunk", PDFChunkSchema, "pdf_chunks");
