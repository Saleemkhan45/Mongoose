const express = require("express");
const connectDB = require('./db')
const User = require('./models/User')

const app = express()
app.use(express.json())

connectDB();