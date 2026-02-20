const ExcelJS = require("exceljs");
const db = require("../config/db");
const sendFeedbackEmail = require("../email/SendFeedbackEmail");
const QUESTION_MAP = require("../utils/questions");
const feedbackAnswers = require("../utils/answers");

const submitFeedback = (req, res) => {
  const {
    F_name,
    L_name,
    Email,
    Contact_no,
    Event_name,
    Event_date,
    Company_name,
    answers,
  } = req.body;

  const feedbackData = {};

  answers.forEach((ans) => {
    if (ans.rating !== undefined) {
      feedbackData[`Q${ans.question_no}_res`] = ans.rating;
    }
    if (ans.text) {
      feedbackData[`Q${ans.question_no}_res`] = ans.text;
    }
  });

  const insertData = {
    F_name,
    L_name,
    Email,
    Contact_no,
    Event_name,
    Event_date,
    Company_name,
    ...feedbackData,
  };

  db.query(
    "INSERT INTO event_feedback SET ?",
    insertData,
    async (err, result) => {
      if (err) {
        console.error("Insert error:", err);
        return res.status(500).json({
          message: "Failed to submit feedback",
        });
      }

      try {
        await sendFeedbackEmail({
          F_name,
          L_name,
          Email,
          Contact_no,
          Event_name,
          Event_date,
          Company_name,
          answers,
          feedbackId: result.insertId,
        });
      } catch (emailErr) {
        console.error("Email send error:", emailErr);
      }

      return res.status(201).json({
        message: "Feedback submitted successfully",
        feedbackId: result.insertId,
      });
    },
  );
};

const feedbackList = async (req, res) => {
  try {
    const { search } = req.query;

    let query = `
      SELECT 
        id,
        F_name,
        L_name,
        Email,
        Event_name,
        Event_date,
        Submitted_at,
        Q1_res, Q2_res, Q3_res, Q4_res,
        Q5_res, Q6_res, Q7_res, Q8_res,
        Q9_res, Q10_res, Q11_res, Q12_res,
        Q13_res, Q14_res, Q15_res, Q16_res
      FROM event_feedback
    `;

    const values = [];

    if (search) {
      query += `
        WHERE 
          F_name LIKE ? OR
          L_name LIKE ? OR
          Email LIKE ? OR
          Event_name LIKE ?
      `;

      const searchValue = `%${search}%`;
      values.push(searchValue, searchValue, searchValue, searchValue);
    }

    query += ` ORDER BY Submitted_at DESC`;

    db.query(query, values, (err, results) => {
      if (err) {
        console.error("DB Error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to fetch feedback list",
        });
      }

      const formattedResults = results.map((row) => ({
        id: row.id,
        F_name: row.F_name,
        L_name: row.L_name,
        Email: row.Email,
        Event_name: row.Event_name,
        Event_date: row.Event_date,
        Submitted_at: row.Submitted_at,
        answers: feedbackAnswers(row),
      }));

      return res.status(200).json({
        success: true,
        count: formattedResults.length,
        data: formattedResults,
      });
    });
  } catch (error) {
    console.error("Server Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const excelExport = (req, res) => {
  try {
    const query = `
      SELECT *
      FROM event_feedback
      ORDER BY Submitted_at DESC
    `;

    db.query(query, async (err, results) => {
      if (err) {
        console.error("DB Error:", err);
        return res.status(500).json({ message: "Failed to export feedback" });
      }

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Event Feedback");

      
      const columns = [
        { header: "Attendee Name", key: "name", width: 30 },
        { header: "Email", key: "Email", width: 30 },
        { header: "Event Name", key: "Event_name", width: 25 },
        { header: "Event Date", key: "Event_date", width: 18 },
      ];

      
      for (let i = 1; i <= 16; i++) {
        columns.push({
          header: QUESTION_MAP[i], 
          key: `Q${i}`,
          width: 60,
        });
      }

      columns.push({
        header: "Submission Date",
        key: "Submitted_at",
        width: 22,
      });

      worksheet.columns = columns;

      
      results.forEach((row) => {
        const record = {
          name: `${row.F_name} ${row.L_name}`,
          Email: row.Email,
          Event_name: row.Event_name,
          Event_date: new Date(row.Event_date).toLocaleDateString("en-GB"),
          Submitted_at: new Date(row.Submitted_at).toLocaleDateString("en-GB"),
        };

        for (let i = 1; i <= 16; i++) {
          record[`Q${i}`] = row[`Q${i}_res`] ?? "";
        }

        worksheet.addRow(record);
      });

      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      );
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=event-feedback.xlsx",
      );

      await workbook.xlsx.write(res);
      res.end();
    });
  } catch (error) {
    console.error("Excel export error:", error);
    res.status(500).json({ message: "Excel export failed" });
  }
};

const csvExport = (req, res) => {
  try {
    const query = `
      SELECT *
      FROM event_feedback
      ORDER BY Submitted_at DESC
    `;

    db.query(query, (err, results) => {
      if (err) {
        console.error("CSV DB Error:", err);
        return res.status(500).json({ message: "CSV export failed" });
      }

      
      const headers = ["Attendee Name", "Email", "Event Name", "Event Date"];

      for (let i = 1; i <= 16; i++) {
        headers.push(QUESTION_MAP[i]); 
      }

      headers.push("Submission Date");

      let csv =
        headers.map((h) => `"${h.replace(/"/g, '""')}"`).join(",") + "\n";

      results.forEach((row) => {
        const record = [
          `${row.F_name} ${row.L_name}`,
          row.Email,
          row.Event_name,
          new Date(row.Event_date).toLocaleDateString("en-GB"),
        ];

        for (let i = 1; i <= 16; i++) {
          record.push(row[`Q${i}_res`] ?? "");
        }

        record.push(new Date(row.Submitted_at).toLocaleDateString("en-GB"));

        csv +=
          record.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",") +
          "\n";
      });

      res.setHeader("Content-Type", "text/csv");
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=event-feedback.csv",
      );

      res.status(200).send(csv);
    });
  } catch (error) {
    console.error("CSV Export Error:", error);
    res.status(500).json({ message: "CSV export failed" });
  }
};

module.exports = { submitFeedback, feedbackList, excelExport, csvExport };
