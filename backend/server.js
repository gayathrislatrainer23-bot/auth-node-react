const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes =require("./routes/authRoutes")
const userRoutes =require("./routes/userRoutes");
const connectDB = require("./config/db");
const cors = require("cors");
dotenv.config();

const app = express();

app.use(express.json());
app.use("/uploads", express.static("uploads"));

dotenv.config();
connectDB();

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
app.use("/api/auth",authRoutes);
app.use("/api/user", userRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
