
import "./card.css";

export default function States({ course = [] }) {
  const totalCourses = course.length;

  const freeCourses = course.filter(
    (item) => (item.price ?? 0) === 0
  ).length;

  const categoriesCount = new Set(
    course.map((item) => item.category)
  ).size;

  return (
    <section className="course-stats">
      <div className="states-title">
        <h2>Course Statistics</h2>
        <span>A quick look at your courses</span>
      </div>

      <div className="stats-cards">
        <div className="stats-card">
          <span className="stats-card-title">TOTAL COURSES</span>
          <span className="stats-card-num">
            {String(totalCourses).padStart(2, "0")}
          </span>
          <span className="stats-card-detail">Available courses</span>
        </div>

        <div className="stats-card">
          <span className="stats-card-title">FREE COURSES</span>
          <span className="stats-card-num">{String(freeCourses).padStart(2, "0")}</span>
          <span className="stats-card-detail">Free learning resources</span>
        </div>

        <div className="stats-card">
          <span className="stats-card-title">CATEGORIES</span>
          <span className="stats-card-num">{String(categoriesCount).padStart(2, "0")}</span>
          <span className="stats-card-detail">Different categories</span>
        </div>
      </div>
    </section>
  );
}
