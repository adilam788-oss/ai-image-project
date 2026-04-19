import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" })); // important for image

// test route
app.get("/", (req, res) => {
  res.json({ message: "Backend running ✅" });
});

// 🔥 AI route (fake for now)
app.post("/analyze", (req, res) => {
  const { image } = req.body;

  if (!image) {
    return res.status(400).json({ error: "No image provided" });
  }

  // fake AI response
  res.json({
    result: "AI says: This image looks amazing! 🤖",
  });
});

const PORT = 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
