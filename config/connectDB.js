const dns = require("dns")

const mongoose = require("mongoose")
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected successfully")

    } catch (error) {
        console.log(error.message)
    }
}
module.exports = connectDb