import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import './App.css'
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/doctor' element={<DoctorDashboard />} />
        <Route path='/patient' element={<PatientDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
