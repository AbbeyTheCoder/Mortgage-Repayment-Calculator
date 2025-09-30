import React from "react";
import smallCalculator from "../../assets/images/icon-calculator.svg";

const FormInput = () => {
  return (
    <form noValidate>
      <div className="mortgage-amount">
        <label htmlFor="amount">Mortgage Amount</label>
        <input type="text" id="amount" />
      </div>
      <div className="mortgage-term">
        <label htmlFor="term">Mortgage term</label>
        <input type="text" id="term" />
      </div>
      <div className="mortgage-interest">
        <label htmlFor="interest-rate">Interest rate</label>
        <input type="text" id="interest-rate" />
      </div>
      <div className="mortgage-type">
        <div id="mortgage-type--repayment">
          <input type="radio" name="type" value="Repayment" />
          <label htmlFor="type">Repayment</label>
        </div>
        <div id="mortgage-type--interest-only">
          <input type="radio" name="type" value="Interest only" />
          <label htmlFor="type">Interest only</label>
        </div>
      </div>
      <button id="button-calculate">
        <img src={smallCalculator} alt="" />
        Calculate Repayments
      </button>
    </form>
  );
};

export default FormInput;
