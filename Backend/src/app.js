require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const session = require("express-session");

const feedbackRoutes = require("../src/routes/feedback.routes");
const authRoutes = require("../src/routes/auth.routes");

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use(
  session({
    name: "feedback.sid",
    secret: process.env.SESSION_SECRET || "feedback-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60,
      sameSite: "lax",
      secure: false,
    },
  }),
);

app.use("/api/event-feedback", feedbackRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;
