import React from "react";
import bigCalculator from "../../assets/images/illustration-empty.svg";

const ResultEmpty = () => {
  return (
    <div id="result-empty" aria-live="polite">
      <img src={bigCalculator} alt="No results to show yet" />
      <h2>Results shown here</h2>
      <p>
        Complete the form and click on the{" "}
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
        button to see what your monthly repayments would be.
      </p>
    </div>
  );
};

export default ResultEmpty;
