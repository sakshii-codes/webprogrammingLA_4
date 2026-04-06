import React, { useState } from 'react';

const Calculator = () => {
  // useState Hook for state management 
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  // Arrow functions for event handling 
  const handleAddition = () => {
    // Type conversion using Number() to ensure numeric addition 
    setResult(Number(num1) + Number(num2));
  };

  const handleSubtraction = () => {
    setResult(Number(num1) - Number(num2));
  };

  return (
    <div className="calculator-card">
      <h2>Basic Calculator</h2>
      
      {/* Controlled components: inputs tied to state  */}
      <div className="input-group">
        <input 
          type="number" 
          value={num1} 
          onChange={(e) => setNum1(e.target.value)} 
          placeholder="Enter first number"
        />
        <input 
          type="number" 
          value={num2} 
          onChange={(e) => setNum2(e.target.value)} 
          placeholder="Enter second number"
        />
      </div>

      <div className="button-group">
        <button onClick={handleAddition}>Add (+)</button>
        <button onClick={handleSubtraction}>Subtract (-)</button>
      </div>

      {result !== null && (
        <div className="result-display">
          <h3>Result: {result}</h3>
        </div>
      )}
    </div>
  );
};

export default Calculator;