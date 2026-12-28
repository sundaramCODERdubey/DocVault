
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const documentRoutes = require("./routes/document.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://docvault-frontend-e03c.onrender.com"
    ],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/v1/documents", documentRoutes);
app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to DocVault API"
    });
});

module.exports = app;
