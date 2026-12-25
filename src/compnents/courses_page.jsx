import { useState } from 'react';
import courses from '../data/coursesData'
import CourseCard from './CourseCard';
import States from './States';
import Filter from './filter';
export default function Courses_page() {

  const [filterdArray,setFilterdArray]=useState(courses);

  const getfilterObject= (filterdObject)=>{
    setFilterdArray (filterdObject);
  }

  return (
    <div id='course-page'>
      <States course={courses}/>
      <Filter courses={courses} setfiltercoursetothecoursepage={getfilterObject}/>
    <section id='courses'>

        {filterdArray.map((course) => (
        <CourseCard
          key={course.id}
          {...course} />
      ))}
    </section>
    </div>
  )
}

