import express from "express";
import cors from "cors";
import workflowRoutes from "./routes/workflowRoutes.js";
import { generateText } from "./ai.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use(workflowRoutes);

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "AI Workflow Builder Backend is running!"
  });
});


// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});