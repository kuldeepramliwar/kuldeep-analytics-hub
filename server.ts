import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { google } from "googleapis";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/submit-access", async (req, res) => {
    const { name, email, phone } = req.body;
    const timestamp = new Date().toISOString();

    try {
      await logToSheets("AccessLog", [timestamp, name, email, phone || "N/A"]);
      await sendEmailNotification("New Portfolio Access Request", `
        Name: ${name}
        Email: ${email}
        Phone: ${phone || "N/A"}
        Timestamp: ${timestamp}
      `);
      res.json({ success: true });
    } catch (error) {
      console.error("Error in /api/submit-access:", error);
      res.status(500).json({ error: "Failed to log access" });
    }
  });

  app.post("/api/submit-rating", async (req, res) => {
    const { type, rating, visitorEmail } = req.body;
    const timestamp = new Date().toISOString();

    try {
      await logToSheets("RatingsLog", [timestamp, visitorEmail || "Anonymous", type, rating]);
      await sendEmailNotification(`New Portfolio Rating: ${type}`, `
        Type: ${type}
        Rating: ${rating} Stars
        Visitor: ${visitorEmail || "Anonymous"}
        Timestamp: ${timestamp}
      `);
      res.json({ success: true });
    } catch (error) {
      console.error("Error in /api/submit-rating:", error);
      res.status(500).json({ error: "Failed to log rating" });
    }
  });

  // Helper: Log to Google Sheets
  async function logToSheets(range, values) {
    if (!process.env.GOOGLE_SHEETS_ID || !process.env.GOOGLE_PRIVATE_KEY) {
      console.warn("Google Sheets credentials missing. Skipping log.");
      return;
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: `${range}!A:Z`,
      valueInputOption: "USER_ENTERED",
      requestBody: { values: [values] },
    });
  }

  // Helper: Send Email Notification
  async function sendEmailNotification(subject, text) {
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
      console.warn("Gmail credentials missing. Skipping email notification.");
      return;
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER, // Send to self
      subject: `[Portfolio Alert] ${subject}`,
      text,
    });
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
