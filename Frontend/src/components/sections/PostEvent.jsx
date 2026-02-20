import RatingQuestion from "../common/RatingQuestion";

const questions = [
  {
    no: 11,
    text: "How satisfied are you with the post-event reports and analytics provided (attendance, leads, engagement, etc.)?",
  },
  {
    no: 12,
    text: "Overall, how would you rate the end-to-end experience of working with our team?",
  },
];

const PostEvent = ({ register, errors }) => {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">
          Section C: Post-Event & Overall Experience
        </h2>
        <p className="text-sm text-slate-500 italic">
          (Rate 1–5 where 1 = <span className="text-red-500">Poor</span>, 5 ={" "}
          <span className="text-green-500">Excellent</span>)
        </p>
      </div>

      <hr className="border-slate-300" />

      {questions.map((q) => (
        <div key={q.no} className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="font-medium mb-4">
            {q.no}. {q.text}
          </p>

          <RatingQuestion
            questionNo={q.no}
            register={register}
            errors={errors}
          />
        </div>
      ))}
    </section>
  );
};

export default PostEvent;
