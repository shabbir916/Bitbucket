const QUESTION_MAP = require("../utils/questions");

const renderRating = (value) => {
  if (typeof value === "number") {
    return `
      <span style="
        display:inline-block;
        margin-top:6px;
        padding:4px 10px;
        border-radius:12px;
        background:#155DFC;
        color:#ffffff;
        font-size:13px;
        font-weight:600;
      ">
        Rating: ${value} / 5
      </span>
    `;
  }

  return `
    <div style="
      margin-top:6px;
      padding:8px 10px;
      background:#F1F5F9;
      border-radius:6px;
      font-size:13px;
      color:#0F172A;
    ">
      ${value || "-"}
    </div>
  `;
};

const feedbackEmailTemplate = (data) => {
  return `
    <div style="
      font-family: Arial, sans-serif;
      background:#0B0B0B;
      color:#FFFFFF;
      padding:20px;
    ">

      <h2 style="margin-bottom:12px;">New Event Feedback Received</h2>

      <p><b>Name:</b> ${data.F_name} ${data.L_name}</p>
      <p><b>Email:</b> ${data.Email}</p>
      <p><b>Event:</b> ${data.Event_name}</p>
      <p><b>Date:</b> ${data.Event_date}</p>

      <hr style="margin:16px 0;border-color:#333;" />

      <h3 style="margin-bottom:12px;">Feedback</h3>

      ${data.answers
        .map(
          (a) => `
            <div style="
              margin-bottom:14px;
              padding:12px;
              background:#111827;
              border-radius:8px;
            ">
              <div style="
                font-size:14px;
                font-weight:600;
                line-height:1.4;
              ">
                ${QUESTION_MAP[a.question_no] || `Question ${a.question_no}`}
              </div>

              ${renderRating(a.rating ?? a.text)}
            </div>
          `,
        )
        .join("")}

    </div>
  `;
};

module.exports = feedbackEmailTemplate;
