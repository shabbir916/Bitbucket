const ExportDropdown = ({
  exporting,
  onExportExcel,
  onExportCSV,
  dropdownRef,
  onToggle,
}) => {
  const handleChange = (e) => {
    const value = e.target.value;

    if (value === "excel") {
      onExportExcel();
    }

    if (value === "csv") {
      onExportCSV();
    }

    e.target.value = "";
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <select
        onFocus={onToggle}
        onChange={handleChange}
        disabled={exporting}
        defaultValue=""
        className="bg-blue-500 text-white font-medium px-4 py-2 rounded-lg cursor-pointer outline-none"
      >
        <option value="" disabled hidden>
          Export
        </option>
        <option value="excel" className="bg-white text-black cursor-pointer ">
          Export as Excel (.xlsx)
        </option>
        <option value="csv" className="bg-white text-black">
          Export as CSV (.csv)
        </option>
      </select>
    </div>
  );
};

export default ExportDropdown;
