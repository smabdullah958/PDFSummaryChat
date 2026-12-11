require("dotenv").config();

const PortNo = process.env.Port;
const FrontendURL = process.env.FrontendURL;

console.log("Port No:", PortNo, "Frontend URL:", FrontendURL);

const cookieParser = require("cookie-parser");
const express = require("express");
const App = express();
const cors = require("cors");
const ConnectDatabase = require("./Config/connection.js");

App.set("trust proxy", 1);

// Middleware
App.use(cookieParser());

App.use(
  cors({
    origin: FrontendURL,
    credentials: true,
  }),
);

App.use(express.json());

// File Upload Configuration
const upload = require("./Config/multerConfig");

// Routes
const AuthController = require("./Routes/AuthRoute");
const SummaryRoute = require("./Routes/SummaryRoutes");
const PDFChat = require("./Routes/PDFChatRoute.js");

App.use("/AuthRoute", AuthController);
App.use("/SummaryRoute", upload.single("pdf"), SummaryRoute);
App.use("/PDFChat", upload.single("pdf"), PDFChat);

// Start Server
async function StartServer() {
  try {
    await ConnectDatabase();

    App.listen(PortNo, () => {
      console.log(`Server listening on port ${PortNo}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);

    process.exitCode = 1;
  }
}

StartServer();
