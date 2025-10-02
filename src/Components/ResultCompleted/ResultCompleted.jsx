import React from "react";

const ResultCompleted = ({ monthlyRepayment, totalRepayment }) => {
  // Format as currency
  const formatCurrency = (value) =>
    value
      ? value.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 2,
        })
      : "$0.00";

  return (
    <div id="result-completed" aria-live="polite">
      <h2>Your Results</h2>
      <p>
        Your results are shown below based on the information you provided. To
        adjust the results, edit the form and click{" "}
        <span
          tabIndex={0}
          role="button"
          aria-label="Scroll to calculate repayments button"
          onClick={() => {
            const btn = document.getElementById("button-calculate");
            if (btn)
              btn.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              const btn = document.getElementById("button-calculate");
              if (btn)
                btn.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }}
        >
          <q>calculate repayments</q>
        </span>{" "}
        again.
      </p>

      <div className="result-figures">
        <div>
          {/* Monthly Repayments */}
          <div className="result-figure--monthly">
            <p id="monthly">Your monthly repayment</p>
            <p aria-describedby="monthly">{formatCurrency(monthlyRepayment)}</p>
          </div>
          {/* Repayment per term */}
          <div className="result-figure--term">
            <p id="daily">Total you'll repay over the term</p>
            <p aria-describedby="daily">{formatCurrency(totalRepayment)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCompleted;
