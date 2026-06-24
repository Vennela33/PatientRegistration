import React from "react";
import AdditionalInfo from "./pages/AdditionalInfo/AdditionalInfo";
import MainLayout from "./Layout/MainLayout";
import Registration from "./pages/PatientInfo/Registration";
import MedicalHistory from "./pages/Medical history/MedicalHistory";
import Insurance from "./pages/Insurance/Insurance";
import HealthRecords from "./pages/HealthRecords/HealthRecords";
import Review from "./pages/ReviewComplete/ReviewComplete";
import AccountCreated from "./pages/AccountCreated/AccountCreated";
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
return (
  <>
    <Routes>
      <Route element={<MainLayout/>}>
      <Route path="/" element={<Registration/>}/>
      <Route path="/additionalinfo" element={<AdditionalInfo/>}/>
      <Route path="/medicalhistory" element={<MedicalHistory/>}/>
      <Route path="/insurance" element={<Insurance/>}/>
      <Route path="/healthrecords" element={<HealthRecords/>}/>
      <Route path="/review" element={<Review/>}/>
      
      </Route>
      <Route path="/accountcreated" element={<AccountCreated/>}/>
    </Routes>
  </>
);
}

export default App;