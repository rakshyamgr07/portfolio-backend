const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const sendMail = async ({ name, email, subject, message }) => {
    return await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.SMTP_USER,
        replyTo: email,
        subject: `New Portfolio Message from ${name}`,
        text: `
            Name: ${name}
            Email: ${email}
            Subject: ${subject}

            Message:
            ${message}
        `,
    });
};

module.exports = {sendMail};