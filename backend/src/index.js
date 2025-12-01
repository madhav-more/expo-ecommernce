import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Optional: Allow Express to read JSON
app.use(express.json());

const PORT = process.env.PORT || 6000;

app.get("/", (req, res) => {
  res.send("API is running… 🚀");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

