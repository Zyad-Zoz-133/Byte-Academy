import './App.css'
import Courses_page from './compnents/courses/courses_page'
import Header from './layout/header'
import Footer from './layout/footer'
import { Routes, Route } from "react-router";
function App() {

  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/courses" element={<Courses_page />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App;