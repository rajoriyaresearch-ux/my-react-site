const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const db = require("./db"); // Import DB connection

const app = express();
app.use(cors());
app.use(express.json());

// API route to SAVE admission enquiry
app.post("/api/admission-enquiry", async (req, res) => {
  const {
    academicYear,
    studentName,
    parentName,
    mobile,
    email,
    pschool,
    studentClass,
    address
  } = req.body;

  try {
    // 1. Save to Database
    const sql = `INSERT INTO enquiries (academicYear, studentName, parentName, mobile, email, pschool, studentClass, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    const [result] = await db.execute(sql, [academicYear, studentName, parentName, mobile, email, pschool, studentClass, address]);

    // 2. Send Email (keep existing logic)
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER, // hr@macrovisionknw.com
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"Macro Vision School" <${process.env.EMAIL_USER || 'hr@macrovisionknw.com'}>`,
      to: "nakulrajoriya11@gmail.com",
      subject: "New Admission Enquiry",
      html: `
        <h3>New Admission Enquiry</h3>
        <p><strong>Academic Year:</strong> ${academicYear}</p>
        <p><strong>Student Name:</strong> ${studentName}</p>
        <p><strong>Parent Name:</strong> ${parentName}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Previous School:</strong> ${pschool}</p>
        <p><strong>Class:</strong> ${studentClass}</p>
        <p><strong>Address:</strong> ${address}</p>
      `
    });

    res.status(200).json({ success: true, message: "Enquiry saved and email sent successfully" });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Operation failed",
      error: error.message
    });
  }
});

// New API route to FETCH all enquiries (for Admin Panel)
app.get("/api/enquiries", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM enquiries ORDER BY created_at DESC");
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error("DB FETCH ERROR:", error);
    res.status(500).json({ success: false, message: "Failed to fetch enquiries" });
  }
});

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate required fields
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"Macro Vision School" <${process.env.EMAIL_USER || 'hr@macrovisionknw.com'}>`,
      to: "nakulrajoriya11@gmail.com",
      subject: `Contact Form: ${subject}`,
      html: `
        <h3>New Contact Form Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${String(message).replace(/\n/g, '<br>')}</p>
      `
    });

    res.status(200).json({ success: true, message: "Message sent successfully" });

  } catch (error) {
    console.error("CONTACT MAIL ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
