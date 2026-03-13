import React, { useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import store from "./redux/store";
import { setNetworkStatus } from "./redux/healthcareSlice";

import Navbar from "./components/Navbar";
import Patients from "./components/Patients";
import Appointments from "./components/Appointments";
import MedicalRecords from "./components/MedicalRecords";
import PatientsDuplicate from "./components/TestPatients1";

// Import the new components we are about to create!
import PatientForm from "./components/PatientForm";
import PatientDetails from "./components/PatientDetails";
import TestPatients1 from "./components/TestPatients1";
import TestPatients2 from "./components/TestPatients2";

// We extract the inner content so we can use Redux hooks like useDispatch
function AppContent() {
  const dispatch = useDispatch();

  // --- Feature 2: Global Network Listener ---
  useEffect(() => {
    const handleOnline = () => dispatch(setNetworkStatus(true));
    const handleOffline = () => dispatch(setNetworkStatus(false));

    // Listen to the browser's built-in Wi-Fi events
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [dispatch]);

  return (
    <Router>
      {/* Navbar sits outside the Routes so it never unmounts */}
      <Navbar />
      
      {/* The Routes control which component is displayed */}
      <div style={{ backgroundColor: "#f4f7f6", minHeight: "100vh" }}>
        <Routes>
          <Route path="/" element={<Patients />} />
          <Route path="/test1" element={<TestPatients1 />} />
          <Route path="/test2" element={<TestPatients2 />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/records" element={<MedicalRecords />} />
          
          {/* New Routes for Assignment Features */}
          <Route path="/form" element={<PatientForm />} />
          <Route path="/details" element={<PatientDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;