import { useState } from 'react';
import courses from '../../data/coursesData'
import CourseCard from './CourseCard';
import States from './States';
import Filter from './filter';
import Empty from '../emptyState';
export default function Courses_page() {

  const [filterdArray, setFilterdArray] = useState(courses);

  const getfilterObject = (filterdObject) => {
    setFilterdArray(filterdObject);
  }

  return (
    <div id='course-page'>
      <States course={filterdArray} />
      <Filter courses={courses} setfiltercoursetothecoursepage={getfilterObject} />
      {
        (filterdArray.length === 0) ? (
          <Empty message={"No courses found!"} class='empty-filterdlist' />
        )
          :
          (
            <section id='courses'>

              {filterdArray.map((course) => (
                <CourseCard
                  key={course.id}
                  {...course} />
              ))}
            </section>
          )
      }
    </div>
  )
}

