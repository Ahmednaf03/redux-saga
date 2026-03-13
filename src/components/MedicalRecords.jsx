import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { fetchMedicalRecords } from "../redux/healthcareSlice";

const PageContainer = styled.div`padding: 40px; font-family: sans-serif;`;
const ActionBtn = styled.button`
  background: #e74c3c; color: white; border: none; padding: 12px 24px; 
  border-radius: 6px; cursor: pointer; margin-bottom: 30px; font-weight: bold;
`;
const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;
const Card = styled.div`
  background: white; padding: 20px; border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  border-top: 4px solid #e74c3c;
`;

export default function MedicalRecords() {
  const dispatch = useDispatch();
  // FIX: Make sure this is pulling from .medicalRecords!
  const records = useSelector(state => state.healthcare.medicalRecords)

  return (
    <PageContainer>
      <h2>Patient Records</h2>
      <ActionBtn onClick={() => dispatch(fetchMedicalRecords())}>Load Records</ActionBtn>
      
      <CardGrid>
        {records.map(r => (
          <Card key={r.id}>
            <h3 style={{ marginTop: 0, textTransform: "capitalize" }}>{r.title.substring(0, 25)}...</h3>
            <p style={{ color: "#7f8c8d" }}>{r.body.substring(0, 80)}...</p>
          </Card>
        ))}
      </CardGrid>
    </PageContainer>
  );
}