import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import CreateAppointment from "./pages/CreateAppointment"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create" element={<CreateAppointment />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
