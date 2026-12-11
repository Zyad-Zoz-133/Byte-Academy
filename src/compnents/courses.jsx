import courses from '../data/coursesData'
import CourseCard from './CourseCard';
import States from './States';

export default function Courses() {


  // const freeCourses = courses.filter((course)=> (course.price??0)===0);


  return (
    <>
      <h2 className='title'>our courses</h2>
      <States course={courses}/>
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

