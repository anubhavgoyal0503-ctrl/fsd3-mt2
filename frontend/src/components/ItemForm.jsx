import { useState } from "react";

const initialValues = {
  itemName: "",
  description: "",
  reportType: "Lost",
  category: "Electronics",
  location: "",
  reportDate: new Date().toISOString().slice(0, 10),
  studentName: "",
  rollNumber: "",
  contactEmail: "",
};

function ItemForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Item name
          <input name="itemName" value={form.itemName} onChange={handleChange} required />
        </label>
        <label>
          Report type
          <select name="reportType" value={form.reportType} onChange={handleChange}>
            <option>Lost</option>
            <option>Found</option>
          </select>
        </label>
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            <option>Electronics</option>
            <option>ID Card</option>
            <option>Books</option>
            <option>Bags</option>
            <option>Accessories</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Location
          <input name="location" value={form.location} onChange={handleChange} required />
        </label>
        <label>
          Report date
          <input type="date" name="reportDate" value={form.reportDate} onChange={handleChange} required />
        </label>
        <label>
          Student name
          <input name="studentName" value={form.studentName} onChange={handleChange} required />
        </label>
        <label>
          Roll number
          <input name="rollNumber" value={form.rollNumber} onChange={handleChange} required />
        </label>
        <label>
          Contact email
          <input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange} required />
        </label>
        <label className="full-width">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} required />
        </label>
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Report"}
      </button>
    </form>
  );
}

export default ItemForm;
