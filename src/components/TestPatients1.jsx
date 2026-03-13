import React from "react";
import { useDispatch, useSelector } from "react-redux";
// NEW: Import the specific test action we just created
import { fetchTestPatients } from "../redux/healthcareSlice";

export default function TestPatients1() {
  const dispatch = useDispatch();
  
  // NEW: Read from the isolated test array, not the pagination dictionary
  const testPatients = useSelector(state => state.healthcare.testPatients);

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h2 style={{ color: "#2980b9" }}>🧪 Test Component 1 (Caching Demo)</h2>
      <p style={{ color: "#7f8c8d", marginBottom: "20px" }}>
        Currently displaying <strong>{testPatients.length}</strong> records.
      </p>
      
      <button 
        style={{ background: "#3498db", color: "white", padding: "12px 24px", border: "none", borderRadius: "6px", cursor: "pointer", marginBottom: "30px", fontWeight: "bold" }}
        onClick={() => dispatch(fetchTestPatients())}
      >
        Fetch All 10 Test Patients
      </button>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
        {testPatients.map(p => (
          <div key={p.id} style={{ background: "white", padding: "20px", borderRadius: "8px", borderTop: "4px solid #3498db" }}>
            <h3 style={{ marginTop: 0 }}>{p.name}</h3>
            <p>📧 {p.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}