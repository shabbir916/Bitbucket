import QUESTION_MAP from "../../utils/questions";

const FeedbackResponse = ({ selectedFeedback, onClose }) => {
  if (!selectedFeedback) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-3xl p-6 max-h-[80vh] overflow-y-auto">
        <h3 className="text-xl font-semibold mb-4">
          {selectedFeedback.Event_name} - Feedback from {selectedFeedback.F_name} {selectedFeedback.L_name}
        </h3>
        <div className="space-y-4">
          {(selectedFeedback.answers || []).map((a, idx) => (
            <div key={idx} className="border rounded-lg p-4">
              <p className="font-medium">{QUESTION_MAP[a.question_no]}</p>
              <p className="mt-1 text-slate-600 bg-blue-500 rounded-md px-3 py-1 text-white width-content inline-block">
                {a.rating ? `Rating: ${a.rating} / 5` : a.text || "-"}
              </p>
            </div>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-6 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer tracking-wider"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default FeedbackResponse;
