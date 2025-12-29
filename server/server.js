import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/recommend", async (req, res) => {
  try {
    const { watchlist } = req.body;
    if (!watchlist || !Array.isArray(watchlist)) {
      return res.status(400).json({ error: "Watchlist is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // USE V1BETA for JSON support + GEMINI 2.0 for 2025 compatibility
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const prompt = `
      Recommend 3 movies based on this watchlist. 
      Return ONLY a JSON object with this structure:
      {
        "recommendations": [
          { "title": "Movie Name", "reason": "Short reason", "confidence": 95 }
        ]
      }

      Watchlist:
      ${watchlist.map((m) => `- ${m.title || m.name}`).join("\n")}
    `;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        response_mime_type: "application/json" // Supported in v1beta
      },
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("API ERROR:", data);
      return res.status(response.status).json(data);
    }

    // Parse and send the clean JSON
    const rawText = data.candidates[0].content.parts[0].text;
    res.json(JSON.parse(rawText));

  } catch (err) {
    console.error("SERVER ERROR:", err);
    res.status(500).json({ error: "Recommendation failed", details: err.message });
  }
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));