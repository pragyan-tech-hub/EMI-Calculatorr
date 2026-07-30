import { useState } from "react";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(5);

  const calculateEMI = () => {
    const principal = Number(loanAmount);
    const monthlyRate = Number(interestRate) / 12 / 100;
    const months = Number(loanTenure) * 12;

    if (principal <= 0 || months <= 0) return 0;

    if (monthlyRate === 0) {
      return principal / months;
    }

    return (
      (principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
    );
  };

  const emi = calculateEMI();
  const totalPayment = emi * loanTenure * 12;
  const totalInterest = totalPayment - loanAmount;

  return (
    <div className="container">
      <div className="card">
        <h1>EMI Calculator</h1>

        <div className="input-group">
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label>Interest Rate (%)</label>
          <input
            type="number"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            value={loanTenure}
            onChange={(e) => setLoanTenure(Number(e.target.value))}
          />
        </div>

        <div className="result">
          <h2>Loan Summary</h2>

          <p>
            <strong>Monthly EMI:</strong> ₹ {emi.toFixed(2)}
          </p>

          <p>
            <strong>Total Interest:</strong> ₹ {totalInterest.toFixed(2)}
          </p>

          <p>
            <strong>Total Payment:</strong> ₹ {totalPayment.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;