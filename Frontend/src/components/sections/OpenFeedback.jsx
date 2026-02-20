import TextQuestion from "../common/TextQuestion";

const questions = [
  { no: 13, text: "What aspects of our service did you find most valuable?" },
  {
    no: 14,
    text: "Were there any challenges or pain points you experienced during any phase?",
  },
  {
    no: 15,
    text: "What improvements or features would you suggest for future events?",
  },
  {
    no: 16,
    text: "Would you recommend our services to other event organizers? Why or why not?",
  },
];

const OpenFeedback = ({ register, errors }) => {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">Section D: Open Feedback</h2>
        <p className="text-sm text-slate-500 italic">(Short text responses)</p>
      </div>

      <hr className="border-slate-300" />

      {questions.map((q) => (
        <div key={q.no} className="space-y-2">
          <label className="font-medium ">
            {q.no}. {q.text}
          </label>

          <TextQuestion
            questionNo={q.no}
            register={register}
            errors={errors}
            placeholder="Your answer here..."
          />
        </div>
      ))}
    </section>
  );
};

export default OpenFeedback;
