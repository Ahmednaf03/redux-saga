import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { fetchAppointments } from "../redux/healthcareSlice";

const PageContainer = styled.div`padding: 40px; font-family: sans-serif;`;
const ActionBtn = styled.button`
  background: #2ecc71; color: white; border: none; padding: 12px 24px; 
  border-radius: 6px; cursor: pointer; margin-bottom: 30px; font-weight: bold;
`;
const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
`;
const Card = styled.div`
  background: white; padding: 20px; border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  border-top: 4px solid #2ecc71;
`;

export default function Appointments() {
  const dispatch = useDispatch();
  
  // FIX: Make sure this is pulling from .appointments!
  const appointments = useSelector(state => state.healthcare.appointments)

  return (
    <PageContainer>
      <h2>Schedule</h2>
      <ActionBtn onClick={() => dispatch(fetchAppointments())}>Load Appointments</ActionBtn>
      
      <CardGrid>
        {appointments.map(a => (
          <Card key={a.id}>
            <h3 style={{ marginTop: 0 }}>Appt #{a.id}</h3>
            <p style={{ textTransform: "capitalize" }}>{a.title}</p>
            <p style={{ color: a.completed ? "green" : "#e67e22", fontWeight: "bold" }}>
              Status: {a.completed ? "Completed" : "Pending"}
            </p>
          </Card>
        ))}
      </CardGrid>
    </PageContainer>
  );
}