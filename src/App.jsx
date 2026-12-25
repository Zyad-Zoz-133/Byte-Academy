import './App.css'
import Courses_page from './compnents/courses_page'
import Header from './layout/header'
import Footer from './layout/footer'

function App() {

  return (
    <>
      <Header />

      <main>
        <Courses_page />
       
      </main>

      <Footer />
    </>
  )
}

export default App;