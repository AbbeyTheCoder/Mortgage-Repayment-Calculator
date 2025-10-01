import React from "react";
import FormInput from "./Components/FormInput/FormInput";
import ResultEmpty from "./Components/ResultEmpty/ResultEmpty";
import ResultCompleted from "./Components/ResultCompleted/ResultCompleted";
import "./App.css";

const App = () => {
  return (
    <main>
      <div id="left">
        <header>
          <h1>Mortgage Calculator</h1>
          <button className="button-reset">Clear All</button>
        </header>
        <FormInput />
      </div>

      <section className="results">
        {/* <ResultEmpty /> */}
        <ResultCompleted />
      </section>
    </main>
  );
};

export default App;
