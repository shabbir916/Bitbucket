import RatingQuestion from "../common/RatingQuestion";

const questions = [
  { no: 1, text: "How satisfied were you with the pre-event communication and coordination from our team?" },
  { no: 2, text: "How would you rate the readiness and accuracy of event setup data (registrations, categories, sessions, etc.)?" },
  { no: 3, text: "How effective was our support during event setup and dry runs?" },
  { no: 4, text: "How clear and timely was the information provided about processes and timelines before the event?" },
];

const PreEvent = ({ register,errors  }) => {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">Section A: Pre-Event Phase(Setup & Communication)</h2>
        <p className="text-sm text-slate-500 italic">
          (Rate 1–5 where 1 = <span className="text-red-500">Poor</span>, 5 = <span className="text-green-500">Excellent</span>)
        </p>
      </div>

      <hr className="border-slate-300" />

      {questions.map((q) => (
        <div
          key={q.no}
          className="bg-white p-6 rounded-xl border shadow-sm space-y-4"
        >
          <p className="font-medium">
            {q.no}. {q.text}
          </p>

          <RatingQuestion questionNo={q.no} register={register} errors={errors} />
        </div>
      ))}
    </section>
  );
};

export default PreEvent;
