import React from "react";
import bigCalculator from "../../assets/images/illustration-empty.svg";

const ResultEmpty = () => {
  return (
    <div id="result-empty">
      <img src={bigCalculator} alt="" />
      <h2>Results shown here</h2>
      <p>
        Complete the form and click on the <q>calculate repayments</q> button to
        see what your monthly repayments would be.
      </p>
    </div>
  );
};

export default ResultEmpty;
