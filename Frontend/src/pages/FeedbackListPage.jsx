import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  getFeedbackList,
  exportFeedbackExcel,
  exportFeedbackcsv,
} from "../api/FeedbackApi";
import FeedbackResponse from "../components/common/FeedbackResponse";
import FeedbackTable from "../components/common/FeedbackTable";
import ExportDropdown from "../components/common/ExportDropdown";

const FeedbackListPage = () => {
  const navigate = useNavigate();

  const [allFeedbacks, setAllFeedbacks] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  const [selectedFeedback, setSelectedFeedback] = useState(null);

  const [showExport, setShowExport] = useState(false);
  const dropdownRef = useRef(null);

  const fetchFeedbacks = async () => {
    try {
      const res = await getFeedbackList();
      const data = res.data?.data || [];
      setAllFeedbacks(data);
      setFeedbacks(data);
    } catch (err) {
      if (err?.response?.status === 401) navigate("/login");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowExport(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);

    const filtered = allFeedbacks.filter(
      (item) =>
        `${item.F_name} ${item.L_name}`.toLowerCase().includes(value) ||
        item.Email?.toLowerCase().includes(value) ||
        item.Event_name?.toLowerCase().includes(value),
    );

    setFeedbacks(filtered);
  };

  const handleExportExcel = async () => {
    try {
      setExporting(true);
      const res = await exportFeedbackExcel();
      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "event-feedback.xlsx";
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      if (err?.response?.status === 401) {
        navigate("/login");
      }
      console.error("Excel export failed", err);
    } finally {
      setExporting(false);
    }
  };

  const handleExportCSV = async () => {
    try {
      setExporting(true);
      const res = await exportFeedbackcsv();
      const blob = new Blob([res.data], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "event-feedback.csv";
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      if (err?.response?.status === 401) {
        navigate("/login");
      }
      console.error("Excel export failed", err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:text-left">
        Event Feedback List
      </h2>
      <p className="text-xs sm:text-sm text-slate-500 mb-6 sm:text-left">
        View and search submitted feedback
      </p>

      <div className="flex flex-col sm:flex-row sm:justify-between mb-6 gap-3 sm:gap-4 items-stretch sm:items-center">
        <input
          value={search}
          onChange={handleSearch}
          placeholder="Search by name, email, or event..."
          className="border rounded-xl px-3 py-2 w-full sm:w-96 text-sm"
        />
        <div className="mt-2 sm:mt-0 flex-shrink-0">
          <ExportDropdown
            show={showExport}
            exporting={exporting}
            onExportExcel={() => {
              setShowExport(false);
              handleExportExcel();
            }}
            onExportCSV={() => {
              setShowExport(false);
              handleExportCSV();
            }}
            dropdownRef={dropdownRef}
            onToggle={() => setShowExport((prev) => !prev)}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <FeedbackTable
          feedbacks={feedbacks}
          loading={loading}
          onViewFeedback={setSelectedFeedback}
        />
      </div>

      <div className="mt-6 text-xs sm:text-sm text-slate-600 sm:text-left">
        Showing <span className="font-medium">{feedbacks.length}</span>{" "}
        Feedbacks
      </div>

      <FeedbackResponse
        selectedFeedback={selectedFeedback}
        onClose={() => setSelectedFeedback(null)}
      />
    </div>
  );
};

export default FeedbackListPage;
