const transporter = require("../config/email");
const feedbackEmailTemplate = require("./FeedbackEmailTemplate");

const sendFeedbackEmail = async (feedbackData) => {
  const mailOptions = {
    from: `"Event Feedback" <${process.env.EMAIL_USER}>`,
    to: process.env.TEST_EMAIL,
    subject: "New Feedback Submitted",
    html: feedbackEmailTemplate(feedbackData),
  };

  return transporter.sendMail(mailOptions);
};

module.exports = sendFeedbackEmail;
