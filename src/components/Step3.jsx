const Step3 = ({ formData }) => {
  return (
    <div className="form-step">
      <h2>Review Details</h2>

      <div className="review-box">
        <p>
          <strong>Name:</strong> {formData.name}
        </p>
        <p>
          <strong>Age:</strong> {formData.age}
        </p>
        <p>
          <strong>Email:</strong> {formData.email}
        </p>
        <p>
          <strong>Phone:</strong> {formData.phone}
        </p>
      </div>

      <button
        className="btn-submit"
        onClick={() => alert("Form Submitted Successfully!")}
      >
        Submit
      </button>
    </div>
  );
};

export default Step3;
