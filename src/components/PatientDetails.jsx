import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { fetchPatientDetails } from "../redux/healthcareSlice";

const PageContainer = styled.div`padding: 40px; font-family: sans-serif;`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
`;

const PatientBtn = styled.button`
  background: #9b59b6;
  color: white; border: none; padding: 12px 24px; 
  border-radius: 6px; cursor: pointer; font-weight: bold;
  &:hover { opacity: 0.9; }
`;

const DetailsCard = styled.div`
  background: white; 
  padding: 30px; 
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  border-top: 4px solid #9b59b6;
  min-height: 150px;
  max-width: 500px;
`;

export default function PatientDetails() {
  const dispatch = useDispatch();
  
  // Grab the loading state and the specific patient details
  const { selectedPatientDetails, isLoading } = useSelector(state => state.healthcare);

  return (
    <PageContainer>
      <h2>Patient Records (API Cancellation)</h2>
      <p style={{ color: "#7f8c8d", marginBottom: "20px" }}>
        <strong>Instructions:</strong> Click Patient 1, then immediately click Patient 2 before the loading finishes. 
        The Redux-Saga `takeLatest` effect will cancel the first request mid-flight!
      </p>
      
      <ButtonGroup>
        {/* We pass the ID to the action to fetch that specific patient */}
        <PatientBtn onClick={() => dispatch(fetchPatientDetails(1))}>Load Patient 1</PatientBtn>
        <PatientBtn onClick={() => dispatch(fetchPatientDetails(2))}>Load Patient 2</PatientBtn>
        <PatientBtn onClick={() => dispatch(fetchPatientDetails(3))}>Load Patient 3</PatientBtn>
      </ButtonGroup>

      <DetailsCard>
        {isLoading && <h3 style={{ color: "#e67e22" }}>⏳ Loading patient data (2s delay)...</h3>}
        
        {!isLoading && selectedPatientDetails && (
          <div>
            <h2 style={{ marginTop: 0, color: "#2c3e50" }}>✅ {selectedPatientDetails.name}</h2>
            <p><strong>Email:</strong> {selectedPatientDetails.email}</p>
            <p><strong>Phone:</strong> {selectedPatientDetails.phone}</p>
            <p><strong>Website:</strong> {selectedPatientDetails.website}</p>
            <p><strong>Company:</strong> {selectedPatientDetails.company?.name}</p>
          </div>
        )}
        
        {!isLoading && !selectedPatientDetails && (
          <h3 style={{ color: "#7f8c8d" }}>No patient selected.</h3>
        )}
      </DetailsCard>
    </PageContainer>
  );
}