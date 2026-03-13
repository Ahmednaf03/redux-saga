import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const NavContainer = styled.nav`
  background-color: #2c3e50;
  padding: 15px 30px;
  display: flex;
  justify-content: space-between; /* Pushes Brand left, Links right */
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
`;

const Brand = styled.div`
  color: white;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1px;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 20px;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: bold;
  font-size: 15px;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    background-color: #3498db;
    transform: translateY(-2px);
  }
`;

export default function Navbar() {
  return (
    <NavContainer>
      <Brand>🏥 MediConnect Dashboard</Brand>
      <NavLinks>
        <NavLink to="/">👨‍⚕️ Patients</NavLink>
        <NavLink to="/test1">🧪 Test Patients 1</NavLink>
        <NavLink to="/test2">🧪 Test Patients 2</NavLink>
        {/* <NavLink to="/appointments">📅 Appointments</NavLink> */}
        {/* <NavLink to="/records">📂 Medical Records</NavLink> */}
        <NavLink to="/form">📝 New Patient Form</NavLink>
        <NavLink to="/details">🔍 Patient Details</NavLink>
      </NavLinks>
    </NavContainer>
  );
}