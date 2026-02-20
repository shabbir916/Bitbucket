const express = require("express");
const router = express.Router();

const { submitFeedbackValidator } = require("../middleware/feedback.validator");
const {
  submitFeedback,
  feedbackList,
  excelExport,
  csvExport
} = require("../controllers/feedback.controller");
const isAuthenticated = require("../middleware/auth.middleware");

router.post("/", submitFeedbackValidator, submitFeedback);
router.get("/list", isAuthenticated, feedbackList);
router.get("/export/excel", isAuthenticated, excelExport);
router.get("/export/csv",isAuthenticated,csvExport)

module.exports = router;
