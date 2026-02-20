import { useForm } from "react-hook-form";
import { submitFeedback } from "../api/FeedbackApi";
import ThankYou from "../pages/ThankYouPage";
import { useState } from "react";
import SectionSidebar from "../components/common/SectionSidebar";

import UserDetails from "../components/sections/UserDetails";
import PreEvent from "../components/sections/PreEvent";
import OnSiteExecution from "../components/sections/OnSiteExecution";
import PostEvent from "../components/sections/PostEvent";
import OpenFeedback from "../components/sections/OpenFeedback";

const EventFeedbackPage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    shouldFocusError: true,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isSubmitted) {
    return <ThankYou />;
  }

  const onSubmit = async (data) => {
    const answers = [];

    Object.entries(data.answers || {}).forEach(([qNo, val]) => {
      if (val?.rating || val?.text) {
        answers.push({
          question_no: Number(qNo),
          rating: val?.rating ? Number(val.rating) : undefined,
          text: val?.text ? val.text.trim() : undefined,
        });
      }
    });

    const payload = {
      F_name: data.F_name,
      L_name: data.L_name,
      Email: data.Email,
      Contact_no: data.Contact_no || undefined,
      Event_name: data.Event_name,
      Event_date: data.Event_date,
      Company_name: data.Company_name || undefined,
      answers,
    };

    try {
      await submitFeedback(payload);
      setIsSubmitted(true);
      reset();
    } catch (err) {
      console.error("Submit error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  const onError = (errors) => {
    const firstErrorField = Object.keys(errors)[0];

    const sectionMap = {
      F_name: "section-user",
      L_name: "section-user",
      Email: "section-user",
      Event_name: "section-user",
      Event_date: "section-user",
      answers: "section-a",
    };

    const sectionId = sectionMap[firstErrorField];

    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="max-w-7xl px-4 lg:px-8">
      <div className="flex gap-8 items-start">
        <SectionSidebar />

        <form
          onSubmit={handleSubmit(onSubmit, onError)}
          className="flex-1 space-y-12"
        >
          <section id="user-details">
            <UserDetails register={register} errors={errors} />
          </section>

          <section id="pre-event">
            <PreEvent register={register} errors={errors} />
          </section>

          <section id="onsite-execution">
            <OnSiteExecution register={register} errors={errors} />
          </section>

          <section id="post-event">
            <PostEvent register={register} errors={errors} />
          </section>

          <section id="open-feedback">
            <OpenFeedback register={register} errors={errors} />
          </section>

          <button
            type="submit"
            className="px-10 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition cursor-pointer"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
};

export default EventFeedbackPage;
