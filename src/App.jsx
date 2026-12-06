import './App.css'
import Courses from './compnents/courses'
import Header from './layout/header'
import Footer from './layout/footer'

function App() {

  return (
    <>
      <Header />

      <main>
        <Courses />
      </main>

      <Footer />
    </>
  )
}

export default App;