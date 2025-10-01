import React from "react";

const ResultCompleted = () => {
  return (
    <div id="result-completed">
      <h2>Your Results</h2>
      <p>
        Your results are shown below based on the information you provided. To
        adjust the results, edit the form and click <q>calculate repayments</q>{" "}
        again.
      </p>

      <div className="result-figures">
        <div>
          {/* Monthly Repayments */}
          <div className="result-figure--monthly">
            <p id="monthly">Your monthly repayment</p>
            <p aria-details="monthly">$70,000</p>
          </div>
          {/* Repayment per term */}
          <div className="result-figure--term">
            <p id="daily">Total you'll repay over the term</p>
            <p aria-details="daily">$700,000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCompleted;
