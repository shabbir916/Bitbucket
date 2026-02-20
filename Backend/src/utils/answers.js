const feedbackAnswers = (row) => {
  const answers = [];

  for (let i = 1; i <= 16; i++) {
    const value = row[`Q${i}_res`];

    if (value !== null && value !== "") {
      answers.push({
        question_no: i,
        rating: i <= 12 ? Number(value) : null,
        text: i > 12 ? value : null,
      });
    }
  }

  return answers;
};

module.exports = feedbackAnswers;
