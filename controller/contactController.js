// const express = require("express")
// const Contact = require("../model/contactSchema")
// const sendMail = require("../utils/sendEmail")

// async function submitContact(req, res) {
//     try {
//         const { name, email, subject, message } = req.body
//         console.log(name)
//         console.log(email)
//         console.log(subject)
//         console.log(message)

//         const contact = await Contact.create({
//             name,
//             email,
//             message,
//             subject
//         });
//         await sendMail({
//             name,
//             email,
//             subject,
//             message,
//         });
//         return res.status(200).json({
//             success: true,
//             message: "sent successfully",
//             contact
//         })
//     } catch (error) {
//           console.error("CONTACT FORM ERROR:", error);
//     console.error("ERROR MESSAGE:", error.message);
//     console.error("ERROR CODE:", error.code);
//         return res.status(500).json({
//             success: false,
//             message: "Something went wrong",
//         });
//     }
// }
// module.exports = { submitContact }
const Contact = require("../model/contactSchema");
const {sendMail} = require("../utils/sendMail");

async function submitContact(req, res) {
    try {
        console.log("STEP 1: Contact route reached");

        const { name, email, subject, message } = req.body;

        console.log("STEP 2: Form data received");

        const contact = await Contact.create({
            name,
            email,
            subject,
            message
        });

        console.log("STEP 3: Contact saved to MongoDB");

        await sendMail({ name, email, subject, message });

        console.log("STEP 4: Email sent successfully");

        return res.status(200).json({
            success: true,
            message: "Message sent successfully!"
        });

    } catch (error) {
        console.error("CONTACT ERROR:", error.message);
        console.error("ERROR CODE:", error.code);
        console.error("ERROR STACK:", error.stack);

        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message
        });
    }
}

module.exports = { submitContact };