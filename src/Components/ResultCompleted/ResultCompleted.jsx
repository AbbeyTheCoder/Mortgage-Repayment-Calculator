import React from "react";

const ResultCompleted = () => {
  return (
    <div>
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
            <p>Your monthly repayment</p>
            <p>$70,000</p>
          </div>
          {/* Repayment per term */}
          <div className="result-figure--term">
            <p>Total you'll repay over the term</p>
            <p>$700,000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCompleted;
