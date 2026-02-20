const RatingQuestion = ({ questionNo, register, errors }) => {
const isRequired = questionNo <= 12;
const hasError = errors?.answers?.[questionNo]?.rating;

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <span className="text-sm text-red-500 sm:w-16 font-medium">Poor</span>

        <div className="flex justify-between sm:justify-center gap-2 flex-1">
          {[1, 2, 3, 4, 5].map((num) => (
            <label key={num}>
              <input
                type="radio"
                value={num}
                {...register(`answers.${questionNo}.rating`, {
                  required: isRequired ? "This rating is required" : false,
                  valueAsNumber: true,
                })}
                className="sr-only peer"
              />
              <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg border cursor-pointer text-sm font-medium bg-white peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 hover:border-blue-400">
                {num}
              </div>
            </label>
          ))}
        </div>

        <span className="text-sm text-green-500 sm:w-16 text-right font-medium">
          Excellent
        </span>
      </div>

      {hasError && (
        <p className="text-sm text-red-500 mt-1">
          Rating is required for this question
        </p>
      )}
    </div>
  );
};

export default RatingQuestion;
