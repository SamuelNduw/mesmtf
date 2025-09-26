import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home"
import './App.css'
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import MedicalRecords from "./pages/MedicalRecords.jsx";
import Appointments from "./pages/Appointments.jsx";
import Diagnosis from "./pages/Diagnosis.jsx";
import TreatmentAndPrescriptions from "./pages/Treatment&Prescriptions.jsx";
import Pharmacy from "./pages/Pharmacy.jsx";
import Reports from "./pages/Reports.jsx";

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/doctor' element={<DoctorDashboard />} />
        <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/records" element={<MedicalRecords />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/diagnosis" element={<Diagnosis />} />
          <Route path="/prescriptions" element={<TreatmentAndPrescriptions />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/reports" element={<Reports />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
