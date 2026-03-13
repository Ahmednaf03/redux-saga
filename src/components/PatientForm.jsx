import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { submitPatientForm } from "../redux/healthcareSlice";

const PageContainer = styled.div`
  padding: 40px; 
  font-family: sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const StatusBanner = styled.div`
  padding: 15px;
  border-radius: 6px;
  color: white;
  font-weight: bold;
  margin-bottom: 25px;
  background-color: ${props => props.isOnline ? "#2ecc71" : "#e74c3c"};
  transition: background-color 0.3s ease;
  width: 100%; /* Match the form width */
  max-width: 400px;
  text-align: center;
  box-sizing: border-box;
`;

const FormCard = styled.form`
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  border-top: 4px solid #f39c12;
  display: flex;
  flex-direction: column;
  
  /* THE FIX: Tell it to expand up to the max-width */
  width: 100%; 
  max-width: 400px;
  box-sizing: border-box;
  gap: 15px;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 15px;
  
  /* THE FIX: Ensure inputs fill the space without overflowing */
  width: 100%;
  box-sizing: border-box;
`;

const SubmitBtn = styled.button`
  background: #f39c12;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
  width: 100%; /* Stretch button nicely */
  box-sizing: border-box;
  
  &:hover { background: #e67e22; }
`;

export default function PatientForm() {
  const dispatch = useDispatch();
  
  // Grab the network status and the offline queue from the Redux Vault
  const { isOnline, offlineQueue } = useSelector(state => state.healthcare);
  
  const [formData, setFormData] = useState({
    name: "", age: "", disease: "", doctor: "", behaviour: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dispatch the data to the Saga!
    dispatch(submitPatientForm(formData));
    
    // Clear the form
    setFormData({ name: "", age: "", disease: "", doctor: "", behaviour: "" });
  };

  return (
    <PageContainer>
      <h2>Patient Registration (Offline Queue)</h2>
      
      {/* Dynamic Banner to show if we are Online or Offline */}
      <StatusBanner isOnline={isOnline}>
        {isOnline 
          ? "✅ Network Online - Submissions will process immediately." 
          : `⚠️ Network Offline - ${offlineQueue.length} form(s) queued for sync.`}
      </StatusBanner>

      <FormCard onSubmit={handleSubmit}>
        <Input name="name" placeholder="Patient Name" value={formData.name} onChange={handleChange} required />
        <Input name="age" placeholder="Age" type="number" value={formData.age} onChange={handleChange} required />
        <Input name="disease" placeholder="Disease" value={formData.disease} onChange={handleChange} required />
        <Input name="doctor" placeholder="Doctor Assigned" value={formData.doctor} onChange={handleChange} required />
        <Input name="behaviour" placeholder="Behaviour" value={formData.behaviour} onChange={handleChange} required />
        
        <SubmitBtn type="submit">Register Patient</SubmitBtn>
      </FormCard>
    </PageContainer>
  );
}