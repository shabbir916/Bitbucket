const FeedbackTable = ({ feedbacks, loading, onViewFeedback }) => (
  <div className="bg-white rounded-xl shadow overflow-x-auto">
    <table className="min-w-full">
      <thead className="bg-slate-50">
        <tr>
          <th className="px-6 py-4 text-left">Attendee name</th>
          <th className="px-6 py-4 text-left">Email</th>
          <th className="px-6 py-4 text-left">Event name</th>
          <th className="px-6 py-4 text-left">Submission date</th>
          <th className="px-6 py-4 text-left">Feedback</th>
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <tr>
            <td colSpan="5" className="py-10 text-center">
              Loading...
            </td>
          </tr>
        ) : (
          feedbacks.map((item) => (
            <tr key={item.id}>
              <td className="px-6 py-4">
                {item.F_name} {item.L_name}
              </td>
              <td className="px-6 py-4">{item.Email}</td>
              <td className="px-6 py-4">{item.Event_name}</td>
              <td className="px-6 py-4">{item.Submitted_at}</td>
              <td className="px-6 py-4">
                <button
                  onClick={() => onViewFeedback(item)}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  View Feedback
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default FeedbackTable;
