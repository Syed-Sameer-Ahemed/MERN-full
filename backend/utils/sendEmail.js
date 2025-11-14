import nodemailer from "nodemailer";

const sendEmail = async (to, subject, message) => {
  try {
    // Create transporter (email sending service)
    const transporter = nodemailer.createTransport({
      service: "gmail", // You can change this to Outlook, Yahoo, etc.
      auth: {
        user: process.env.EMAIL_USER, // Your email address
        pass: process.env.EMAIL_PASS, // Your email password or App Password
      },
    });

    // Email options
    const mailOptions = {
      from: `"Hospital Management" <${process.env.EMAIL_USER}>`,
      to, // Recipient email
      subject, // Email subject
      html: `
        <div style="font-family:Arial, sans-serif; padding:10px;">
          <h2 style="color:#007bff;">${subject}</h2>
          <p>${message}</p>
          <hr />
          <p>Thank you,<br/>Hospital Management System</p>
        </div>
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent: ${info.response}`);
  } catch (error) {
    console.error(`❌ Email sending failed: ${error.message}`);
  }
};

export default sendEmail;
