import "./card.css";
import { useState } from "react";
import { applyFilters } from "../../utils/courseFillter";
export default function Filter({ courses, setfiltercoursetothecoursepage }) {
  const [search, setSearch] = useState("");
  const [courseType, setCourseType] = useState("all");

  const handleSearch = (e) => {
    let val = e.target.value;

    setSearch(val);

    setfiltercoursetothecoursepage(applyFilters(courses, val, courseType));
  };

  const handleSelect = (e) => {
    let val = e.target.value;

    setCourseType(val);

    setfiltercoursetothecoursepage(applyFilters(courses, search, val));
  };

  const handleReset = () => {
    setCourseType("all");
    setSearch("");
    setfiltercoursetothecoursepage(applyFilters(courses, "", "all"));
  };

  return (
    <div className="filter-area">
      <div className="search-bar">
        <input
          type="text"
          id="filter-search"
          placeholder=" "
          value={search}
          onChange={handleSearch}
        />
        <label htmlFor="filter-search">Search courses</label>
      </div>

      <div className="select-bar">
        <select
          name="category"
          id="category"
          value={courseType}
          onChange={handleSelect}
        >
          <option value="all">All </option>
          <option value="free">Free</option>
          <option value="paid">Paid</option>
        </select>
      </div>

      <button
        className="reset-filter-btn"
        onClick={handleReset}
        disabled={courseType === "all" && search === ""}
      >
        Reset filter
      </button>
    </div>
  );
}
