import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

//////////////////////////////////////////////////////
// CHAT WITH PDF
//////////////////////////////////////////////////////

app.post("/api/chat-pdf", async (req, res) => {
  try {
    const { message, pdfContent } = req.body;

    if (!message || !pdfContent) {
      return res.status(400).json({
        error: "Missing data",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `
You are an AI assistant.

Answer ONLY from the provided PDF.

Rules:
- If answer is not present, say "Not found in document"
- Keep answers clear
- Use bullet points when needed

PDF:
${pdfContent}
`,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    return res.json({
      reply: completion.choices[0].message.content,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      error: "AI Error",
    });
  }
});

//////////////////////////////////////////////////////
// SUMMARIZE PDF
//////////////////////////////////////////////////////

app.post("/api/summarize-pdf", async (req, res) => {
  try {
    const { pdfContent, summaryLength, summaryStyle } = req.body;

    if (!pdfContent) {
      return res.status(400).json({
        error: "Missing PDF content",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
Return ONLY valid JSON.

{
  "executiveSummary": "",
  "mainTopics": [],
  "keyInsights": [],
  "importantFacts": [],
  "conclusion": ""
}
`,
        },
        {
          role: "user",
          content: `
Summarize:

${pdfContent}

Style: ${summaryStyle}
Length: ${summaryLength}
`,
        },
      ],

      temperature: 0.2,
    });

    let raw =
      completion.choices[0].message.content || "";

    raw = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(raw);

    return res.json({
      summary: result,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      error: "Summary failed",
    });
  }
});

//////////////////////////////////////////////////////
// GENERATE NOTES
//////////////////////////////////////////////////////

app.post("/api/generate-notes", async (req, res) => {
  try {
    const { pdfContent } = req.body;

    if (!pdfContent) {
      return res.status(400).json({
        error: "Missing PDF content",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
Convert PDF into study notes.

Return ONLY JSON:

[
 {
   "title":"",
   "icon":"",
   "content":""
 }
]
`,
        },
        {
          role: "user",
          content: pdfContent,
        },
      ],
    });

    let raw =
      completion.choices[0].message.content || "";

    raw = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(raw);

    return res.json({
      notes: result,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      error: "Notes generation failed",
    });
  }
});

//////////////////////////////////////////////////////
// RESUME ANALYZER
//////////////////////////////////////////////////////

app.post("/api/analyze-resume", async (req, res) => {
  try {
    const { resumeText } = req.body;

    if (!resumeText) {
      return res.status(400).json({
        error: "Missing resume text",
      });
    }

    console.log("RESUME LENGTH:", resumeText.length);

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
You are an ATS Resume Analyzer.

Return ONLY valid JSON.

{
  "atsScore": 0,
  "jobMatchPercentage": 0,
  "strengths": [],
  "weaknesses": [],
  "missingKeywords": [],
  "recommendedSkills": [],
  "suggestedImprovements": []
}
`,
        },
        {
          role: "user",
          content: resumeText,
        },
      ],

      temperature: 0.2,
    });

    let raw =
      completion.choices[0].message.content || "";

    raw = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(raw);

    return res.json({
      analysis: result,
    });
  } catch (err) {
    console.log("Resume Error:", err);

    return res.status(500).json({
      error: "Resume analysis failed",
    });
  }
});

//////////////////////////////////////////////////////
// RESEARCH INSIGHTS
//////////////////////////////////////////////////////

app.post("/api/research-insights", async (req, res) => {
  try {
    const { pdfContent } = req.body;

    if (!pdfContent) {
      return res.status(400).json({
        error: "Missing PDF content",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
Return ONLY valid JSON.

{
  "abstractSummary":"",
  "researchQuestion":"",
  "methodology":"",
  "keyFindings":[],
  "limitations":[],
  "futureScope":[],
  "citations":[
    {
      "title":"",
      "authors":"",
      "year":0
    }
  ]
}
`,
        },
        {
          role: "user",
          content: pdfContent,
        },
      ],

      temperature: 0.2,
    });

    let raw =
      completion.choices[0].message.content || "";

    raw = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(raw);

    return res.json({
      insights: result,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      error: "Research analysis failed",
    });
  }
});

//////////////////////////////////////////////////////
// CONTRACT ANALYSIS
//////////////////////////////////////////////////////

app.post("/api/analyze-contract", async (req, res) => {
  try {
    console.log("CONTRACT ROUTE HIT");

    const { contractText } = req.body;

    if (!contractText) {
      return res.status(400).json({
        error: "Missing contract text",
      });
    }

    console.log("TEXT LENGTH:", contractText.length);

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
You are an expert legal contract analyst.

Return ONLY valid JSON.

{
  "criticalClauses": [],
  "obligations": [],
  "deadlines": [
    {
      "date": "",
      "description": ""
    }
  ],
  "riskAreas": [
    {
      "label": "",
      "status": "safe"
    }
  ],
  "potentialIssues": [],
  "recommendations": []
}

Rules:
- Analyze ONLY the contract
- Extract clauses
- Extract obligations
- Extract deadlines
- Identify risks
- Suggest improvements
- Return strict JSON only
`,
        },
        {
          role: "user",
          content: contractText,
        },
      ],

      temperature: 0.2,
    });

    let raw =
      completion.choices[0].message.content || "";

    console.log(raw);

    raw = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(raw);

    return res.json({
      analysis: result,
    });
  } catch (err) {
    console.log("Contract Analysis Error:", err);

    return res.status(500).json({
      error: "Contract analysis failed",
    });
  }
});

//////////////////////////////////////////////////////
// SERVER
//////////////////////////////////////////////////////

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});