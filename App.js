import React from 'react';
import './App.css';

// Child component that receives data via props
const WelcomeMessage = (props) => {
  return (
    <div className="welcome-card">
      <h1>Hello, {props.name}!</h1>
      <p>Welcome to the Web Programming Lab. We are excited to have a student from <strong>{props.city}</strong> working on React today.</p>
      <div className="additional-paragraph">
        <p>
          This application demonstrates the use of functional components to create 
          reusable UI elements and the passing of data from a parent to a child 
          component using properties (props).
        </p>
      </div>
    </div>
  );
};

// Main Parent Component
function App() {
  const studentName = "Sakshi Shukla"; // [cite: 9]
  const regNo = "24BCT0150"; // [cite: 8]

  return (
    <div className="app-container">
      {/* Student Identification Header */}
      <div className="student-info-bar">
        <span><strong>Name:</strong> {studentName}</span>
        <span><strong>Reg No:</strong> {regNo}</span>
      </div>

      {/* Rendering the component and passing props */}
      <WelcomeMessage name={studentName} city="Vellore" />
    </div>
  );
}

export default App;