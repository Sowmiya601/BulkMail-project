import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
const app = express();

// Middleware
app.use(cors()); // Frontend-Backend connect பண்ண
app.use(express.json());

// Email Transporter Setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Gmail address from .env
    pass: process.env.EMAIL_PASS  // App password from .env
  }
});

// Route to Send Mail
app.post("/sendemail", async (req, res) => {
  const { msg, emailList } = req.body;

  console.log("Incoming email list:", emailList);

  try {
    for (let i = 0; i < emailList.length; i++) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: emailList[i], // each recipient
        subject: "Bulk Mail - Test",
        text: msg
      });
      console.log(`✅ Email sent to: ${emailList[i]}`);
    }

    res.status(200).json({ success: true, message: "Emails sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: "Failed to send emails", error });
  }
});

app.listen(5000, () => {
  console.log("Server started on port 5000...");
});
