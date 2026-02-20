import api from "./axios";

const submitFeedback = (payload) => {
  return api.post("/event-feedback/", payload);
};

const getFeedbackList = () => {
  return api.get("/event-feedback/list", {
    withCredentials: true,
  });
};

const exportFeedbackExcel = () => {
  return api.get("/event-feedback/export/excel", {
    responseType: "blob",
    withCredentials: true,
  });
};

const exportFeedbackcsv = () => {
  return api.get("/event-feedback/export/csv", {
    responseType: "blob",
    withCredentials: true,
  });
};

export { submitFeedback,getFeedbackList,exportFeedbackExcel,exportFeedbackcsv };
