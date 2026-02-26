import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import ProgressBar from "./components/ProgressBar";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
  });

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "auto",
        padding: "20px",
        whitespace: "nowrap",
      }}
    >
      <h1>Registration Wizard</h1>

      <ProgressBar step={step} totalSteps={3} />

      {step === 1 && <Step1 formData={formData} setFormData={setFormData} />}

      {step === 2 && <Step2 formData={formData} setFormData={setFormData} />}

      {step === 3 && <Step3 formData={formData} />}

      <div style={{ marginTop: "20px" }}>
        {step > 1 && <button onClick={() => setStep(step - 1)}>Back</button>}

        {step < 3 && (
          <button
            onClick={() => setStep(step + 1)}
            style={{ marginLeft: "10px" }}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
