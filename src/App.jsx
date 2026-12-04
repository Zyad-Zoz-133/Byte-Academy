import './App.css'
import CourseCard from './compnents/CourseCard'
import Header from './layout/header'
import Footer from './layout/footer'

function App() {

  return (
    <>
      <Header />

      <main>
        <h2 className='title'>our courses</h2>
        <section id='courses'>
          <CourseCard
            id={1}
            title="HTML Fundamentals"
            description="Learn HTML from scratch and build modern web pages"
            category="Web Development"
            duration="3 Weeks"
            price={299}
          />
          <CourseCard
            id={1}
            title="HTML Fundamentals"
            description="Learn HTML from scratch and build modern web pages"
            category="Web Development"
            duration="3 Weeks"
            price={299}
          />
          <CourseCard
            id={1}
            title="HTML Fundamentals"
            description="Learn HTML from scratch and build modern web pages"
            category="Web Development"
            duration="3 Weeks"
            price={299}
          />
          <CourseCard
            id={1}
            title="HTML Fundamentals"
            description="Learn HTML from scratch and build modern web pages"
            category="Web Development"
            duration="3 Weeks"
            price={299}
          />
        </section>
      </main>

      <Footer />
    </>
  )
}

export default App;