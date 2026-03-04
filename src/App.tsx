import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './features/home'
import ProgressionCalculator from './features/progression-calculator'
import TimelineEditor from './features/timeline-editor'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="progression-calculator" element={<ProgressionCalculator />} />
          <Route path="timeline-editor" element={<TimelineEditor />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
