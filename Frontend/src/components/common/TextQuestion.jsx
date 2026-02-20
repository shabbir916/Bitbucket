const TextQuestion = ({ questionNo, register, placeholder }) => {
  return (
    <textarea
      {...register(`answers.${questionNo}.text`)}
      placeholder={placeholder}
      rows={4}
      className="w-full rounded-xl border p-4 text-sm resize-none bg-white focus:outline-none focus:border-blue-500"
    />
  );
};

export default TextQuestion;
