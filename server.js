require('dotenv').config() //.env 
const express = require("express")
const cors = require("cors")
const contactRouter = require('./router/contactRouter')
const connectDb = require('./config/connectDB')
const app = express()

const PORT = process.env.PORT || 8000
app.use(cors())
app.use(express.json())
app.use("/api/v1/contact",contactRouter)
app.listen(PORT,()=>{
    console.log(`server started at ${PORT}`)
    connectDb()
})