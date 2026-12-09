import courses from '../data/coursesData'
import CourseCard from './CourseCard';

export default function Courses() {


  // const freeCourses = courses.filter((course)=> (course.price??0)===0);
  

  return (
    <>
      <h2 className='title'>our courses</h2>
    <section id='courses'>

        {courses.filter((course) => (course.price ?? 0) === 0).map((course) => (
        <CourseCard
          key={course.id}
          {...course} />
      ))}
    </section>
    </>
  )
}

