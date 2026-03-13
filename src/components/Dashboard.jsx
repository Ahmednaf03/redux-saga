import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { 
  FETCH_PATIENTS, 
  FETCH_APPOINTMENTS, 
  FETCH_MEDICAL_RECORDS 
} from "../redux/actions";

// --- Styled Components ---
const DashboardContainer = styled.div`
  padding: 40px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f4f7f6;
  min-height: 100vh;
`;

const Header = styled.h1`
  color: #2c3e50;
  border-bottom: 2px solid #3498db;
  padding-bottom: 10px;
  margin-bottom: 20px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 40px;
`;

const ActionBtn = styled.button`
  background-color: #3498db;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #2980b9;
  }
`;

const DataGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
`;

const Card = styled.div`
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);

  h2 {
    color: #2c3e50;
    margin-top: 0;
  }
`;

const List = styled.ul`
  list-style-type: none;
  padding: 0;
`;

const ListItem = styled.li`
  padding: 10px;
  border-bottom: 1px solid #eee;
  color: #555;

  &:last-child {
    border-bottom: none;
  }
`;

// --- React Component ---
function Dashboard() {
  const dispatch = useDispatch();
  
  // 1. Listen to the Redux vault
  const patients = useSelector(state => state.patients);
  const appointments = useSelector(state => state.appointments);
  const records = useSelector(state => state.medicalRecords);

  return (
    <DashboardContainer>
      <Header>👨‍⚕️ Doctor Dashboard</Header>
      <p style={{ color: "#7f8c8d", marginBottom: "30px" }}>
        Click the buttons below to trigger the Redux-Saga background workers!
      </p>

      {/* 2. Dispatch the exact ACTION TYPE strings to wake up the Watcher Sagas */}
      <ButtonGroup>
        <ActionBtn onClick={() => dispatch({ type: FETCH_PATIENTS })}>
          Load Patients
        </ActionBtn>
        <ActionBtn onClick={() => dispatch({ type: FETCH_APPOINTMENTS })}>
          Load Appointments
        </ActionBtn>
        <ActionBtn onClick={() => dispatch({ type: FETCH_MEDICAL_RECORDS })}>
          Load Medical Records
        </ActionBtn>
      </ButtonGroup>

      {/* 3. Render the data from the Redux store inside our Styled Cards */}
      <DataGrid>
        
        <Card>
          <h2>Patients ({patients.length})</h2>
          <List>
            {patients.map(p => (
              <ListItem key={p.id}><strong>{p.name}</strong> <br/> {p.email}</ListItem>
            ))}
          </List>
        </Card>

        <Card>
          <h2>Appointments ({appointments.length})</h2>
          <List>
            {appointments.map(a => (
              <ListItem key={a.id}>Room 101: {a.title.slice(0, 20)}...</ListItem>
            ))}
          </List>
        </Card>

        <Card>
          <h2>Records ({records.length})</h2>
          <List>
            {records.map(r => (
              <ListItem key={r.id}>Diagnosis: {r.title.slice(0, 20)}...</ListItem>
            ))}
          </List>
        </Card>

      </DataGrid>
    </DashboardContainer>
  );
}

export default Dashboard;