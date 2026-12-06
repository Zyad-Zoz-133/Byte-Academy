import "./card.css";
function CourseCard({ title, description, category, price = 0, duration }) {

      return (
            <div className='courseCard'>
                  <div className="course-Details">
                        <span className='courseTitle'>{title}</span>
                        <p className='cardDescription'>{description}</p>
                        <div className="course-category">{category}</div>
                  </div>
                  <hr className="cardDivider" />
                  <div className="course-meta">
                        <span className="course-price">{price === 0 ? "Free" : `${price} $`}</span>
                        <span className="course-time">{duration==undefined ? "No lessons yet!": duration}</span>
                  </div>
                  <button className="btn-view-more">View more</button>
            </div>
      )

}

export default CourseCard;