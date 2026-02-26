const ProgressBar = ({ step, totalSteps = 3 }) => {
  return (
    <div className="progress-container">
      <div className="progress-line"></div>

      <div
        className="progress-active"
        style={{
          width: `${((step - 1) / (totalSteps - 1)) * 100}%`,
        }}
      ></div>

      {[...Array(totalSteps)].map((_, index) => {
        const currentStep = index + 1;

        let stepClass = "progress-step";
        if (currentStep < step) {
          stepClass += " completed";
        } else if (currentStep === step) {
          stepClass += " active";
        }

        return (
          <div key={index} className={stepClass}>
            {currentStep < step ? "✔" : currentStep}
          </div>
        );
      })}
    </div>
  );
};

export default ProgressBar;
