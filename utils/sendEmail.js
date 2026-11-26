await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `New portfolio Message from ${name}`,
        text: `
            Name: ${name}
            Email: ${email}
            Subject: ${subject}

             Message:
            ${message}
            `
    });

