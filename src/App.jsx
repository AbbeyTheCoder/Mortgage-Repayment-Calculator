import React, { createContext, useState } from "react";
import FormInput from "./Components/FormInput/FormInput";
import ResultEmpty from "./Components/ResultEmpty/ResultEmpty";
import ResultCompleted from "./Components/ResultCompleted/ResultCompleted";
import "./App.css";

const FormInputContext = createContext();
const App = () => {
  const [amnt, setAmnt] = useState(0);
  const [term, setTerm] = useState(0);
  const [rate, setRate] = useState(0);
  const [type, setType] = useState(null);
  const [triedSubmit, settriedSubmit] = useState(false);
  const [monthlyRepayment, setMonthlyRepayment] = useState(0);
  const [totalRepayment, setTotalRepayment] = useState(0);
  const [errors, setErrors] = useState({});

  // Calculates the monthly mortgage repayment
  function calculateRepayment({ amount, term, rate, type }) {
    const principal = parseFloat(amount);
    const years = parseFloat(term);
    const annualRate = parseFloat(rate) / 100;
    const months = years * 12;
    const monthlyRate = annualRate / 12;

    if (type === "Interest only") {
      // Only pay interest each month
      return principal * monthlyRate;
    } else {
      // Standard repayment: principal + interest
      if (monthlyRate === 0) return principal / months;
      return (
        (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
      );
    }
  }

  // Validation function
  const validate = (amntVal, termVal, rateVal, typeVal) => {
    const newErrors = {};
    if (!amntVal || isNaN(amntVal) || parseFloat(amntVal) <= 0)
      newErrors.amnt = true;
    if (!termVal || isNaN(termVal) || parseFloat(termVal) <= 0)
      newErrors.term = true;
    if (!rateVal || isNaN(rateVal) || parseFloat(rateVal) <= 0)
      newErrors.rate = true;
    if (!typeVal) newErrors.type = true;
    return newErrors;
  };

  const handleCalculation = () => {
    settriedSubmit(true);
    const newErrors = validate(amnt, term, rate, type);
    setErrors(newErrors);

    // Focus management: focus first invalid field
    if (Object.keys(newErrors).length > 0) {
      setMonthlyRepayment(0);
      setTotalRepayment(0);
      setTimeout(() => {
        if (newErrors.amnt) {
          const el = document.getElementById("amount");
          if (el) el.focus();
        } else if (newErrors.term) {
          const el = document.getElementById("term");
          if (el) el.focus();
        } else if (newErrors.rate) {
          const el = document.getElementById("interest-rate");
          if (el) el.focus();
        } else if (newErrors.type) {
          // Focus the first radio button
          const el = document.getElementById("repayment");
          if (el) el.focus();
        }
      }, 0);
      return;
    }

    const inputData = {
      amount: amnt,
      term: term,
      rate: rate,
      type: type,
    };
    const monthly = calculateRepayment(inputData);
    setMonthlyRepayment(monthly);
    const months = parseFloat(term) * 12;
    if (type === "Interest only") {
      setTotalRepayment(monthly * months + parseFloat(amnt));
    } else {
      setTotalRepayment(monthly * months);
    }
  };

  const handleReset = () => {
    setAmnt(0);
    setTerm(0);
    setRate(0);
    setType(null);
    settriedSubmit(false);
    setMonthlyRepayment(0);
    setTotalRepayment(0);
    setErrors({});
  };

  return (
    <FormInputContext.Provider
      value={{
        amnt,
        setAmnt: (val) => {
          setAmnt(val);
          if (triedSubmit) setErrors(validate(val, term, rate, type));
        },
        term,
        setTerm: (val) => {
          setTerm(val);
          if (triedSubmit) setErrors(validate(amnt, val, rate, type));
        },
        rate,
        setRate: (val) => {
          setRate(val);
          if (triedSubmit) setErrors(validate(amnt, term, val, type));
        },
        type,
        setType: (val) => {
          setType(val);
          if (triedSubmit) setErrors(validate(amnt, term, rate, val));
        },
        triedSubmit,
        settriedSubmit,
        handleCalculation,
        errors,
      }}
    >
      <main>
        <div id="left">
          <header>
            <h1>Mortgage Calculator</h1>
            <button className="button-reset" onClick={handleReset}>
              Clear All
            </button>
          </header>
          <FormInput />
        </div>

        <section className="results">
          {Object.keys(errors).length > 0 || !totalRepayment ? (
            <ResultEmpty />
          ) : (
            <ResultCompleted
              monthlyRepayment={monthlyRepayment}
              totalRepayment={totalRepayment}
            />
          )}
        </section>
      </main>
    </FormInputContext.Provider>
  );
};

export { FormInputContext };
export default App;
