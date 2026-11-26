const express = require("express")
const Contact = require("../model/contactSchema")
const sendMail = require("../utils/sendEmail")

async function submitContact(req, res) {
    try {
        const { name, email, subject, message } = req.body
        console.log(name)
        console.log(email)
        console.log(subject)
        console.log(message)

        const contact = await Contact.create({
            name,
            email,
            message,
            subject
        });
        await sendMail({
            name,
            email,
            subject,
            message,
        });
        return res.status(200).json({
            success: true,
            message: "sent successfully",
            contact
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
}
module.exports = { submitContact }