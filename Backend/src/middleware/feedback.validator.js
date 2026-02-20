const { body, validationResult } = require("express-validator");

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array(),
    });
  }
  next();
};

const submitFeedbackValidator = [
  body("F_name").trim().notEmpty().withMessage("First name is required"),

  body("L_name").trim().notEmpty().withMessage("Last name is required"),

  body("Email")
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail(),

  body("Contact_no")
    .optional()
    .matches(/^\+?[0-9]{10,15}$/)
    .withMessage("Enter a valid contact number"),

  body("Event_name").notEmpty().withMessage("Event name is required"),

  body("Event_date").isISO8601().withMessage("Event date must be a valid date"),

  body("Company_name")
    .optional()
    .isString()
    .withMessage("Company name must be a valid text"),

  body("answers").isArray().withMessage("Answers must be an array"),

  body("answers.*.question_no")
    .isInt({ min: 1, max: 16 })
    .withMessage("Question number must be between 1 and 16"),

  body("answers.*.rating")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),

  body("answers.*.text")
    .optional()
    .isString()
    .withMessage("Text response must be a string"),

  body("answers").custom((answers) => {
    for (let ans of answers) {
      if (ans.question_no <= 12 && !ans.rating) {
        throw new Error(`Rating is required for question ${ans.question_no}`);
      }
    }
    return true;
  }),

  validate,
];

module.exports = {
  submitFeedbackValidator,
};
