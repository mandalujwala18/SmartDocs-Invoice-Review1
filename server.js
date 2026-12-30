
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get("/", (req, res) => {
  res.send("SmartDocs backend is running!");
});

app.post("/api/extract", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        error: "Invoice text is required"
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Extract invoice details from the following text.

Return JSON only, using this structure:
{
  "vendor": "",
  "invoiceNumber": "",
  "invoiceDate": "",
  "dueDate": "",
  "lineItems": [
    {
      "description": "",
      "quantity": 0,
      "unitPrice": 0,
      "amount": 0
    }
  ],
  "totalAmount": 0,
  "currency": ""
}

Do not invent missing information.
Use empty strings for missing text fields.
Use null for missing numeric values.

Invoice text:
${text}`,
      config: {
        responseMimeType: "application/json"
      }
    });

    const invoice = JSON.parse(response.text);

    res.json(invoice);

  } catch (error) {
   console.error("Gemini error details:", error);

    res.status(500).json({
      error: "Invoice extraction failed"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`SmartDocs server running on port ${PORT}`);
});
