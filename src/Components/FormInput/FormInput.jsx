import React from "react";
import smallCalculator from "../../assets/images/icon-calculator.svg";

const FormInput = () => {
  return (
    <form noValidate>
      {/* Amount */}
      <div className="mortgage-amount">
        <label htmlFor="amount">Mortgage Amount</label>
        <div>
          <span className="input-tag--left">$</span>
          <input type="number" id="amount" min={0} />
        </div>
      </div>
      {/* Term */}
      <div className="mortgage-term">
        <label htmlFor="term">Mortgage term</label>
        <div>
          <input type="number" id="term" min={0} />{" "}
          <span className="input-tag">years</span>
        </div>
      </div>
      {/* Interest */}
      <div className="mortgage-interest">
        <label htmlFor="interest-rate">Interest rate</label>
        <div>
          <input type="number" id="interest-rate" min={0} />
          <span className="input-tag">%</span>
        </div>
      </div>
      {/* Type */}
      <div className="mortgage-type">
        <p className="input-label">Mortage Type</p>
        {/* Repayment */}
        <label htmlFor="repayment">
          <input type="radio" name="type" value="Repayment" id="repayment" />
          <span>Repayment</span>
        </label>
        {/* Interest only */}
        <label htmlFor="interest-only">
          <input
            type="radio"
            name="type"
            value="Interest only"
            id="interest-only"
          />
          <span>Interest only</span>
        </label>
      </div>
      {/* Calculate */}
      <button id="button-calculate">
        <img src={smallCalculator} alt="Click to calculate your repayments" />
        Calculate Repayments
      </button>
    </form>
  );
};

export default FormInput;
