// File: /src/app/api/send-email/route.ts
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Build HTML email
    const html = `
      <h2 style="font-family: Arial, sans-serif; color: #333;">New Submission from Website</h2>
      <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif;">
        <tbody>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Subject</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.subject || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Name</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.name || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Email</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.email || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Phone</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.phone || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Company</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.company || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Project Type</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.projectType || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Budget</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.budget || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Timeline</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.timeline || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Description</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.description || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Meeting Type</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.meetingType || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Date</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.date || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Time</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.time || "N/A"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>Additional Notes</strong></td>
            <td style="border: 1px solid #ddd; padding: 8px;">${data.notes || "N/A"}</td>
          </tr>
        </tbody>
      </table>
    `;

    // Determine secure flag dynamically
    const smtpPort = Number(process.env.SMTP_PORT);
    const secure = smtpPort === 465; // SSL
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: smtpPort,
      secure,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      // fallback for TLS if port 587
      ...(smtpPort === 587 ? { requireTLS: true } : {}),
    });

    const mailOptions = {
      from: `"TechArtistry Website" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      subject: data.subject || "New Submission from Website",
      html,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({
      success: false,
      error: (error as Error).message,
    });
  }
}
