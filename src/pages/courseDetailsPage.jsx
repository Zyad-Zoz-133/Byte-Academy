import { useParams, Link } from "react-router";
import courses from '../data/coursesData'
import "./CourseDetailsPage.css";

export default function CourseDetailsPage() {
  const { id } = useParams();

  const course = courses.find((item) => item.id === Number(id));
  const courseIndex = courses.findIndex((item) => item.id === Number(id));

  
  
  
  if (!course) {
    return (
      <div className="course-not-found">
        <h1>404</h1>
        <h2>Course Not Found</h2>
        <p>
          Sorry, the course you're looking for doesn't exist
          or may have been removed.
        </p>

        <Link to="/courses" className="back-link">
          Back to Courses
        </Link>
      </div>
    );
  }
  
  const  NextCourseID = courses[courseIndex+1];
  const  prevCourseID = courses[courseIndex-1];

  return (
    <main className="course-details">

      <Link to="/courses" className="back-link">
        ← Back to Courses
      </Link>

      <header className="details-header">
        <div className="details-category">
          {course.category}
        </div>

        <h1>{course.title}</h1>

        <p>{course.longDescription}</p>

        <div className="details-badges">
          <span>{course.level}</span>
          <span>{course.duration || "Not specified"}</span>
          <span>{course.lessons} Lessons</span>
          <span>
            {course.price === undefined || course.price === null
              ? "Price not specified"
              : course.price === 0
                ? "Free"
                : `$${course.price}`}
          </span>
        </div>
      </header>

      <section className="details-content">

        <div className="details-main">

          <div className="details-section">
            <h2>About This Course</h2>
            <p>{course.description}</p>
            <p>{course.longDescription}</p>
          </div>

          <div className="details-section">
            <h2>What You'll Learn</h2>

            <ul className="learning-list">
              {course.whatYouWillLearn.map((skill, index) => (
                <li key={index}>
                  <span>✓</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="details-section">
            <h2>Requirements</h2>

            <ul>
              {course.requirements.map((requirement, index) => (
                <li key={index}>{requirement}</li>
              ))}
            </ul>
          </div>

        </div>

        <aside className="details-sidebar">
          <h2>Course Information</h2>

          <div className="info-item">
            <span>Category</span>
            <strong>{course.category}</strong>
          </div>

          <div className="info-item">
            <span>Level</span>
            <strong>{course.level}</strong>
          </div>

          <div className="info-item">
            <span>Duration</span>
            <strong>{course.duration || "Not specified"}</strong>
          </div>

          <div className="info-item">
            <span>Lessons</span>
            <strong>{course.lessons}</strong>
          </div>

          <div className="info-item">
            <span>Price</span>
            <strong>
              {course.price === undefined || course.price === null
                ? "Free"
                : course.price === 0
                  ? "Free"
                  : `$${course.price}`}
            </strong>
          </div>

          <Link to="/courses" className="details-button">
            Explore More Courses
          </Link>
        </aside>

      </section>

      <section className="details-section suitable-section">
        <h2>Who Is This Course For?</h2>
        <p>{course.suitableFor}</p>
      </section>

      <div className="course-navigation">

        {prevCourseID ? (
          <Link to={`/courses/${prevCourseID.id}`} className="prev-course">
            ← {prevCourseID.title.split(" ")[0]}...
          </Link>
        ) : (
          <span></span>
        )}

        {NextCourseID ? (
          <Link to={`/courses/${NextCourseID.id}`} className="next-course">
            {NextCourseID.title.split(" ")[0]}... →
          </Link>
        ) : (
          <span></span>
        )}

      </div>

    </main>
  );
}