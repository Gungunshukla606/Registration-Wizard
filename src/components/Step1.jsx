const Step1 = ({ formData, setFormData }) => {
  return (
    <div className="form-step">
      <h2>Basic Details</h2>

      <div className="input-group">
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div className="input-group">
        <label>Age</label>
        <input
          type="number"
          placeholder="Enter your age"
          value={formData.age}
          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
        />
      </div>
    </div>
  );
};

export default Step1;
