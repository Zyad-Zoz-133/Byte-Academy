import "./card.css";
function CourseCard(courseData) {

      

      return (
            <div className='courseCard'>
                  <div className="course-Details">
                        <span className='courseTitle'>{courseData.title}</span>
                        <p className='cardDescription'>{courseData.description}</p>
                        <div className="course-category">{courseData.category}</div>
                  </div>
                  <hr className="cardDivider" />
                  <div className="course-meta">
                        <span className="course-price">{courseData.price} $</span>
                        <span className="course-time">{courseData.duration}</span>
                  </div>
                  <button className="btn-view-more">View more</button>
            </div>
           
      )

}

export default CourseCard;