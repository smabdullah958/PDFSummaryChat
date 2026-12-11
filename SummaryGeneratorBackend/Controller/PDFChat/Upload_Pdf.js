let PDFTextExtractor = require("../../Utils/TextExtractor.js");
let PDFTextMongoDb = require("../../Utils/PDFTextMongoDb.js");
let ChatDatabase = require("../../Models/PDFDatabase.js");
let PDFChunkDatabase = require("../../Models/PDFChunkDatabase.js");
let Chat = async (req, res) => {
  //to store the id  of a pdf text
  let saveTextID = null;
  try {
    if (!req.file) {
      return res.status(400).json({ errorMessage: "PDF file is required" });
    }

    if (req.file.size > 5 * 1024 * 1024) {
      console.log("File Size received:"); // Debugging line
      return res.status(400).json({ errorMessage: "PDF is exceeds than 5MB" });
    }

    // pdf text extractor
    let PDFText = await PDFTextExtractor(req.file.buffer);
    if (!PDFText.text) {
      return res.status(400).json({ errorMessage: "empty pdf" });
    }
    //create instance of chat database
    let ChatData = new ChatDatabase({
      Text: PDFText.text,
      UserID: req.user._id,
    });
    // store text in database
    let result = await ChatData.save();
    //store pdf id
    saveTextID = result._id;
    await PDFTextMongoDb(
      PDFText.text,
      result._id.toString(),
      req.user._id,
    );

    res.status(200).json({
      message: "Chat saved successfully",
      ShowChat: true,
      ChatId: result._id,
    });
  } catch (error) {
    console.log("internal eror", error);

    if (saveTextID) {
      try {
        await PDFChunkDatabase.deleteMany({ chatId: saveTextID.toString() });
        await ChatDatabase.findByIdAndDelete(saveTextID);
      } catch (cleanupError) {
        console.error("Failed to clean up incomplete PDF ingestion:", cleanupError.message);
      }
    }

    //if APi is a free tier is completed than show issue
    if (error?.status === 429) {
      return res.status(429).json({
        errorMessage: error.message || "plz try again after 24 hour",
      });
    }

    //only 100 pages are allowed for chat
    if (error?.status === 410) {
      return res.status(400).json({
        errorMessage: error.message || "only 100 pages are allowed",
      });
    }

    res.status(500).json({
      errorMessage: error.message || "Please try  again after  some time",
    });
  }
};
module.exports = Chat;
