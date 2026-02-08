const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/quizApp", {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    quizzesTaken: { type: Number, default: 0 },
    totalScore: { type: Number, default: 0 }
});

const User = mongoose.model("User", UserSchema);

app.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        name,
        email,
        password: hashedPassword
    });

    await newUser.save();
    res.json({ message: "Registration successful" });
});

// LOGIN
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return res.json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.json({ message: "Invalid password" });
    }

    const token = jwt.sign({ userId: user._id }, "secretkey");

    res.json({
        message: "Login successful",
        token,
        user: {
            name: user.name,
            email: user.email,
            quizzesTaken: user.quizzesTaken,
            totalScore: user.totalScore
        }
    });
});

app.post("/save-score", async (req, res) => {
    const { email, score } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.json({ message: "User not found" });
    }

    user.quizzesTaken += 1;
    user.totalScore += score;

    await user.save();

    res.json({ message: "Score saved successfully" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
