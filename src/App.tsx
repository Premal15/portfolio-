import { Route, Routes } from 'react-router-dom'
import Nav from './sections/Nav'
import Footer from './sections/Footer'
import Home from './pages/Home'
import ProjectCaseStudy from './pages/ProjectCaseStudy'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
