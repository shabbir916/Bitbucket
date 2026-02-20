import RatingQuestion from "../common/RatingQuestion";

const questions = [
  {
    no: 5,
    text: "How would you rate the registration and check-in process (speed, accuracy, staff coordination)?",
  },
  {
    no: 6,
    text: "How satisfied were you with the badge printing process and queue management?",
  },
  {
    no: 7,
    text: "How would you rate the session scanning and tracking efficiency?",
  },
  {
    no: 8,
    text: "How effective was the booth scanning and lead management system for sponsors/exhibitors?",
  },
  {
    no: 9,
    text: "How smooth was the gift scanning and distribution management process?",
  },
  {
    no: 10,
    text: "How reliable were the onsite systems and devices (network, scanners, tablets, etc.)?",
  },
];

const OnSiteExecution = ({ register,errors }) => {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">Section B: Onsite Execution</h2>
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

          <RatingQuestion questionNo={q.no} register={register} errors={errors} />
        </div>
      ))}
    </section>
  );
};

export default OnSiteExecution;
