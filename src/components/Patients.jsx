import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { fetchPatients, setPage } from "../redux/healthcareSlice";

const PageContainer = styled.div`padding: 40px; font-family: sans-serif;`;
const ActionBtn = styled.button`
  background: #3498db; color: white; border: none; padding: 12px 24px; 
  border-radius: 6px; cursor: pointer; margin-bottom: 30px; font-weight: bold;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const Card = styled.div`
  background: white; 
  padding: 20px; 
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  border-top: 4px solid #3498db;
`;

const PaginationControls = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  font-weight: bold;
`;

const PageBtn = styled.button`
  background: ${props => props.disabled ? "#bdc3c7" : "#2c3e50"};
  color: white; border: none; padding: 8px 16px; border-radius: 4px;
  cursor: ${props => props.disabled ? "not-allowed" : "pointer"};
`;

export default function Patients() {
  const dispatch = useDispatch();
  
  // 1. Read the new dictionary from Redux
  const { patientsByPage, currentPage, isLoading } = useSelector(state => state.healthcare);

  // 2. Fetch data whenever the page changes
  useEffect(() => {
    dispatch(fetchPatients(currentPage));
  }, [dispatch, currentPage]);

  // 3. THE FIX: Safely grab the current page's data. 
  // If undefined, default to an empty array so .length doesn't crash!
  const visiblePatients = patientsByPage[currentPage] || [];
  
  // 4. Safely check if we successfully pre-fetched the next page
  const nextData = patientsByPage[currentPage + 1];
  const hasNextPage = nextData && nextData.length > 0;

  return (
    <PageContainer>
      <h2>Patient Directory (Lookahead Pre-fetching)</h2>
      {isLoading && visiblePatients.length === 0 && <p>Loading data...</p>}
      
      <CardGrid>
        {visiblePatients.map(p => (
          <Card key={p.id}>
            <h3 style={{ marginTop: 0 }}>{p.name}</h3>
            <p style={{ color: "#7f8c8d", margin: "5px 0" }}>📧 {p.email}</p>
            <p style={{ color: "#7f8c8d", margin: "5px 0" }}>📞 {p.phone.split(' ')[0]}</p>
          </Card>
        ))}
      </CardGrid>

      <PaginationControls>
        <PageBtn 
          disabled={currentPage === 1} 
          onClick={() => dispatch(setPage(currentPage - 1))}
        >
          Prev Page
        </PageBtn>
        
        <span>Page {currentPage}</span>
        
        <PageBtn 
          // Disable the button if the background Saga found out the next page is empty!
          disabled={!hasNextPage} 
          onClick={() => dispatch(setPage(currentPage + 1))}
        >
          Next Page
        </PageBtn>
      </PaginationControls>
    </PageContainer>
  );
}