import React, { useContext, useRef } from "react";
import smallCalculator from "../../assets/images/icon-calculator.svg";
import { FormInputContext } from "../../App";

const FormInput = () => {
  const userInput = useContext(FormInputContext);
  const errors = userInput.errors || {};

  const formRef = useRef();
  return (
    <form ref={formRef} noValidate>
      {/* Amount */}
      <div className="mortgage-amount">
        <div>
          <label htmlFor="amount">Mortgage Amount</label>
          <div className={errors.amnt && "input-error"}>
            <span
              className={
                errors.amnt
                  ? "input-tag--left input-tag-error"
                  : "input-tag--left"
              }
              id="amount-l"
            >
              $
            </span>
            <input
              type="number"
              id="amount"
              name="amount"
              min={0}
              aria-labelledby="amount-l"
              value={userInput.amnt}
              onChange={(e) => userInput.setAmnt(e.target.value)}
              required
              aria-invalid={!!errors.amnt}
              aria-describedby={errors.amnt && "amount-error"}
            />
          </div>
        </div>
        {errors.amnt && (
          <span className="error-message" id="amount-error">
            This field is required
          </span>
        )}
      </div>

      {/* Term */}
      <div className="mortgage-term">
        <div>
          <label htmlFor="term">Mortgage term</label>
          <div className={errors.term && "input-error"}>
            <input
              type="number"
              id="term"
              name="term"
              min={0}
              aria-labelledby="term-l"
              value={userInput.term}
              onChange={(e) => userInput.setTerm(e.target.value)}
              required
              aria-invalid={!!errors.term}
              aria-describedby={errors.term && "term-error"}
            />{" "}
            <span
              className={
                errors.term ? "input-tag input-tag-error" : "input-tag"
              }
              id="term-l"
            >
              years
            </span>
          </div>
        </div>
        {errors.term && (
          <span className="error-message" id="term-error">
            This field is required
          </span>
        )}
      </div>

      {/* Interest */}
      <div className="mortgage-interest">
        <div>
          <label htmlFor="interest-rate">Interest rate</label>
          <div className={errors.rate && "input-error"}>
            <input
              type="number"
              id="interest-rate"
              name="rate"
              min={0}
              aria-labelledby="rate-l"
              value={userInput.rate}
              onChange={(e) => userInput.setRate(e.target.value)}
              required
              aria-invalid={!!errors.rate}
              aria-describedby={errors.rate && "rate-error"}
            />
            <span
              className={
                errors.rate ? "input-tag input-tag-error" : "input-tag"
              }
              id="rate-l"
            >
              %
            </span>
          </div>
        </div>
        {errors.rate && (
          <span className="error-message" id="rate-error">
            This field is required
          </span>
        )}
      </div>

      {/* Type */}
      <fieldset className="mortgage-type">
        <legend className="input-label">Mortgage Type</legend>
        <div>
          {/* Repayment */}
          <label htmlFor="repayment">
            <input
              type="radio"
              name="type"
              value="Repayment"
              id="repayment"
              checked={userInput.type === "Repayment"}
              onChange={() => userInput.setType("Repayment")}
              aria-invalid={!!errors.type}
              aria-describedby={errors.type && "type-error"}
            />
            <span>Repayment</span>
          </label>
          {/* Interest only */}
          <label htmlFor="interest-only">
            <input
              type="radio"
              name="type"
              value="Interest only"
              id="interest-only"
              checked={userInput.type === "Interest only"}
              onChange={() => userInput.setType("Interest only")}
              aria-invalid={!!errors.type}
              aria-describedby={errors.type && "type-error"}
            />
            <span>Interest only</span>
          </label>
        </div>
        {errors.type && (
          <span className="error-message" id="type-error">
            This field is required
          </span>
        )}
      </fieldset>

      {/* Calculate */}
      <button
        id="button-calculate"
        type="submit"
        onClick={(e) => {
          e.preventDefault();
          userInput.handleCalculation();
        }}
      >
        <img src={smallCalculator} alt="Click to calculate your repayments" />
        Calculate Repayments
      </button>
    </form>
  );
};

export default FormInput;
