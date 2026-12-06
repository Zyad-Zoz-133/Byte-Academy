import courses from '../data/coursesData'
import CourseCard from './CourseCard';

export default function Courses() {
  return (
    <>
      <h2 className='title'>our courses</h2>
    <section id='courses'>

      {courses.map((course) => (
        <CourseCard
          key={course.id}
          {...course} />
      ))}
    </section>
    </>
  )
}

