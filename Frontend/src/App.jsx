import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import EventFeedbackPage from "./pages/EventFeedbackPage";
import LoginPage from "./pages/LoginPage";
import FeedbackListPage from "./pages/FeedbackListPage";
import ProtectedRoute from "./routes/ProtectedRoute";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen w-full bg-slate-100">
        <header className="bg-white shadow-sm">
          <div className="mx-auto px-6 py-4">
            <h1 className="px-4 text-xl font-bold text-slate-800">
              Event Feedback System
            </h1>
          </div>
        </header>

        <main className="py-10">
          <Routes>
            <Route path="/" element={<EventFeedbackPage />} />

            <Route path="/login" element={<LoginPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/feedback-list" element={<FeedbackListPage />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
