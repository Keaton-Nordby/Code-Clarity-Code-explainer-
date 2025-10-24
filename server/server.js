import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";

const app = express();
const API_KEY = process.env.OPENAI_API_KEY;

app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again later.",
});
app.use(limiter);

app.use(express.json({ limit: "10mb" }));

const client = new OpenAI({ apiKey: API_KEY });

app.post("/api/explain-code", async (req, res) => {
  try {
    const { code, language } = req.body;
    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }

    const message = [
  {
    role: "user",
    content: `Explain the following ${language || "programming"} code in a **structured Markdown format** for learning purposes.

    ⚡ **Requirements:**
    1. Use **bold headers** for each major section (e.g., Classes, Functions, Key Concepts, Example Usage, Summary).  
    2. Use **bullet points** to summarize key properties, behaviors, and steps.  
    3. Include **code blocks** for examples.  
    4. Add a **Summary** section at the end highlighting the overall purpose and patterns used.  
    5. Use **subheaders** for larger code with multiple classes or functions.  
    6. Make small snippets concise (~80 words).  
    7. DO NOT output everything in a single paragraph. Structure it clearly for someone learning the code.  
    8. Optionally bold key terms or method names for emphasis.  

    Here is the code to explain:

    \`\`\`${language || ""}\n${code}\n\`\`\``
      }
  ];




    const response = await client.responses.create({
      model: "gpt-5",
      input: message,
    });

    const explanation = response.output_text;
    res.json({ explanation });


    
  } catch (err) {
    console.error("Code Explain API Error:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

const PORT = process.env.PORT || 3002

app.listen(PORT, () => {
    console.log(`API server is listening on http://localhost:${PORT}`)
})
