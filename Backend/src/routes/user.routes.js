
const express = require("express");

const {
    registerUser,
    loginUser,
    logoutUser
} = require("../controllers/user.controller");

const verifyToken = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", verifyToken, logoutUser);

router.get("/profile", verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: "User profile fetched successfully",
        user: req.user
    });
});

module.exports = router;
