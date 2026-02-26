const Step2 = ({ formData, setFormData }) => {
  return (
    <div className="form-step">
      <h2>Contact Details</h2>

      <div className="input-group">
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>

      <div className="input-group">
        <label>Phone</label>
        <input
          type="text"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
      </div>
    </div>
  );
};

export default Step2;
