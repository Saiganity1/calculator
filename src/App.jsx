import { useState } from 'react';
import './App.css';


const FULLNAME = "Michael Dave Sicat";
const SECTION = "IT3A";
const SURNAME = "SICAT";


const BUTTONS = [
  ["7", "8", "9", "÷"],
  ["4", "5", "6", "*"],
  ["1", "2", "3", "-"],
  ["C", "0", "=", "+"],
];


const isOperator = (val) => ["+", "-", "*", "÷"].includes(val);

function App() {
  const [expression, setExpression] = useState("0"); 
  const [display, setDisplay] = useState("0");       
  const [lastPressed, setLastPressed] = useState(""); 

  
  const handleButtonClick = (btn) => {
    setLastPressed(btn);

    if (btn === "C") {
      setExpression("0");
      setDisplay("0");
      return;
    }
    if (btn === "=") {
      try {
        let expr = expression.replace(/÷/g, "/").replace(/×/g, "*");
        
        let result = eval(expr);
        setDisplay(String(result));
        setExpression(String(result));
      } catch {
        setDisplay("Error");
        setExpression("0");
      }
      return;
    }
    if (isOperator(btn)) {
      
      if (expression === "0" || display === "Error") {
        
        return;
      }
      
      if (isOperator(expression.slice(-1))) {
        setExpression(expression.slice(0, -1) + btn);
      } else {
        setExpression(expression + btn);
      }
      
      let match = expression.match(/(\d+\.?\d*)$/);
      setDisplay(match ? match[0] : "0");
      return;
    }
    
    if (expression === "0" || display === "Error") {
      setExpression(btn);
      setDisplay(btn);
      return;
    }
    
    if (isOperator(expression.slice(-1))) {
      setExpression(expression + btn);
      setDisplay(btn);
      return;
    }
    
    setExpression(expression + btn);
    setDisplay(display + btn);
  };

  
  const handleSurnameClick = () => {
    setDisplay(FULLNAME);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: '#f0f0f0',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <h1 style={{
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: '2rem',
        marginBottom: '30px',
        color: '#111',
      }}>
        Calculator of {FULLNAME} - {SECTION}
      </h1>
      <div style={{
        background: '#4fe713ff',
        borderRadius: '16px',
        boxShadow: '0 2px 8px #0002',
        width: '370px',
        padding: '32px 24px 24px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <div style={{
          width: '100%',
          background: '#e2f1f1ff',
          borderRadius: '8px',
          fontSize: '2rem',
          color: '#222',
          textAlign: 'right',
          padding: '16px 18px 16px 8px',
          marginBottom: '22px',
          fontFamily: 'Segoe UI, Arial, sans-serif',
        }}>
          {display}
        </div>
        <div style={{ width: '100%', marginBottom: '18px' }}>
          {BUTTONS.map((row, rIdx) => (
            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', justifyContent: 'center' }} key={rIdx}>
              {row.map((btn) => (
                <button
                  key={btn}
                  style={{
                    flex: 1,
                    height: '44px',
                    fontSize: '1.25rem',
                    background:
                      btn === "C"
                        ? "#ef4b4b"
                        : btn === "="
                        ? "#6bb3f7"
                        : btn === "+"
                        ? "#4ebc68"
                        : "#000000ff",
                    color: '#fff',
                    border: 'none',
                    borderRadius: '7px',
                    fontWeight: 500,
                    transition: 'background 0.2s',
                  }}
                  onClick={() => handleButtonClick(btn)}
                >
                  {btn}
                </button>
              ))}
            </div>
          ))}
        </div>
        <button
          style={{
            width: '100%',
            marginTop: '14px',
            height: '44px',
            fontSize: '1.15rem',
            fontWeight: 'bold',
            background: '#000000ff',
            color: '#ffffffff',
            border: 'none',
            borderRadius: '7px',
            letterSpacing: '1px',
            transition: 'background 0.2s',
          }}
          onClick={handleSurnameClick}
        >
          {SURNAME}
        </button>
      </div>
    </div>
  );
}

export default App;