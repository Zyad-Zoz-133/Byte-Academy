import './App.css'
import Courses_page from './compnents/courses/courses_page'
import Header from './layout/header'
import Footer from './layout/footer'
import NotFound from './pages/Notfound'
import { Routes, Route } from "react-router";
function App() {

  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Courses_page />} />
          <Route path="/courses" element={<Courses_page />} />
          <Route path="/about" element={<Courses_page />} />
          <Route path="/contact" element={<Courses_page />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App;