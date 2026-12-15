import nodemailer from "nodemailer";
import { fileURLToPath } from "node:url";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  requireTLS: true,

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },

  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});

const escapeHTML = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const sendEmail = async ({ name, email, phone, message }) => {
  const date = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "long",
    timeStyle: "short",
  });

  const logoPath = fileURLToPath(
    new URL("../assets/logo.png", import.meta.url)
  );

  const mailOptions = {
    from: `"DayNight ElderCare" <${process.env.SMTP_USER}>`,

    to: process.env.ADMIN_EMAIL,

    replyTo: email,

    subject: "New Website Enquiry | DayNight ElderCare",

    text: `New Enquiry

Name: ${name}
Email: ${email}
Phone: +91 ${phone}
Message: ${message}
Received: ${date} IST`,

    attachments: [
      {
        filename: "logo.png",
        path: logoPath,
        cid: "companylogo@daynighteldercare",
      },
    ],

    html: `
    <!DOCTYPE html>
    <html>
    <body style="margin:0;padding:0;background:#f3f4f6;
    font-family:Arial,sans-serif;">

      <div style="padding:30px 12px;">

        <div style="max-width:600px;margin:auto;
        background:#ffffff;border-radius:18px;
        overflow:hidden;border:1px solid #e5e7eb;">

          <!-- Logo -->

          <div style="text-align:center;padding:24px;
          background:#ffffff;">

            <img
              src="cid:companylogo@daynighteldercare"
              alt="Day Night Elder Care"
              width="180"
              style="max-width:100%;height:auto;"
            />

          </div>

          <!-- Header -->

          <div style="background:#ec6926;
          padding:30px 20px;text-align:center;">

            <p style="color:#ffffff;font-size:12px;
            letter-spacing:3px;margin:0 0 10px;">
              WEBSITE NOTIFICATION
            </p>

            <h1 style="color:#ffffff;font-size:26px;
            margin:0;font-weight:700;">
              New Contact Enquiry
            </h1>

            <p style="color:#ffffff;font-size:14px;
            margin:12px 0 0;">
              Someone is interested in your care services.
            </p>

          </div>

          <!-- Main Content -->

          <div style="padding:28px;">

            <h2 style="font-size:20px;color:#202938;">
              Hello Team,
            </h2>

            <p style="font-size:14px;color:#64748b;
            line-height:1.7;">
              You have received a new enquiry through the
              DayNight ElderCare website.
            </p>

            <!-- Customer Details -->

            <div style="background:#fff5ed;
            border:1px solid #ffdfc4;
            border-radius:12px;padding:20px;
            margin-top:24px;overflow-wrap:anywhere;">

              <p style="font-size:11px;color:#db5b18;
              letter-spacing:1.5px;font-weight:bold;
              margin:0 0 8px;">
                CUSTOMER NAME
              </p>

              <p style="font-size:17px;color:#202938;
              font-weight:bold;margin:0 0 20px;">
                ${escapeHTML(name)}
              </p>

              <p style="font-size:11px;color:#db5b18;
              letter-spacing:1.5px;font-weight:bold;
              margin:0 0 8px;">
                EMAIL ADDRESS
              </p>

              <a href="mailto:${encodeURIComponent(email)}"
              style="font-size:15px;color:#c44b13;
              text-decoration:none;">
                ${escapeHTML(email)}
              </a>


              <p style="font-size:11px;color:#db5b18;
letter-spacing:1.5px;font-weight:bold;
margin:20px 0 8px;">
  PHONE NUMBER
</p>

<a href="tel:+91${phone}"
style="font-size:16px;color:#202938;
font-weight:bold;text-decoration:none;">
  +91 ${escapeHTML(phone)}
</a>

            </div>

            <!-- Message -->

            <h3 style="font-size:16px;color:#202938;
            margin-top:26px;">
              Customer Message
            </h3>

            <div style="background:#f8fafc;
            border-left:4px solid #ec6926;
            border-radius:8px;padding:18px;
            color:#475569;font-size:15px;
            line-height:1.8;overflow-wrap:anywhere;">
              ${escapeHTML(message).replace(/\r?\n/g, "<br>")}
            </div>

            <!-- Date -->

            <p style="font-size:13px;color:#64748b;
            margin-top:20px;">
              <strong>Received on</strong><br/>
              ${date} IST
            </p>

            <!-- Reply Button -->

            <div style="text-align:center;margin:32px 0 12px;">

              <a
                href="mailto:${encodeURIComponent(email)}?subject=Regarding%20Your%20Enquiry%20-%20Day%20Night%20Elder%20Care"
                style="background:#ec6926;
                color:#ffffff;
                padding:15px 32px;
                border-radius:30px;
                text-decoration:none;
                font-size:15px;
                font-weight:bold;
                display:inline-block;">
                Reply to Customer →
              </a>

            </div>

          </div>

          <!-- Footer -->

          <div style="background:#202938;
          padding:26px 20px;text-align:center;">

            <h3 style="color:#ffffff;
            font-size:17px;margin:0 0 8px;">
              DayNight ElderCare
            </h3>

            <p style="color:#f89a61;
            font-size:13px;margin:0 0 16px;">
              Compassionate Care, Day and Night
            </p>

            <p style="color:#cbd5e1;
            font-size:11px;line-height:1.7;margin:0;">
              This is an automated website enquiry notification.
              <br/>
              © ${new Date().getFullYear()} DayNight ElderCare.
              All Rights Reserved.
            </p>

          </div>

        </div>

      </div>

    </body>
    </html>
    `,
  };

  const info = await transporter.sendMail(mailOptions);

  console.log("Email sent successfully:", info.messageId);

  return info;
};

export default sendEmail;