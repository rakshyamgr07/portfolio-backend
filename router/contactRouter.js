const express = require("express");
const {submitContact} = require("../controller/contactController");
const route = express.Router()

route.post("/", submitContact)

module.exports = route