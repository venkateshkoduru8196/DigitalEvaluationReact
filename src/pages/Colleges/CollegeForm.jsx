// import { useState, useEffect } from "react";

// function CollegeForm({ onSubmit, selectedCollege, clearSelection }) {
//   const [form, setForm] = useState({
//     collegeCode: "",
//     collegeName: "",
//     city: "",
//     state: "",
//     country: ""
//   });

//   useEffect(() => {
//     if (selectedCollege) {
//       setForm(selectedCollege);
//     }
//   }, [selectedCollege]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(form);
//     setForm({
//       collegeCode: "",
//       collegeName: "",
//       city: "",
//       state: "",
//       country: ""
//     });
//   };

//   return (
//     <form className="college-form" onSubmit={handleSubmit}>
//       <h3 className="form-title">
//         {selectedCollege ? "Edit College" : "Add College"}
//       </h3>

//       <div className="form-grid">
//         <input name="collegeCode" placeholder="Code" value={form.collegeCode} onChange={handleChange} />
//         <input name="collegeName" placeholder="Name" value={form.collegeName} onChange={handleChange} required />
//         <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
//         <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
//         <input name="country" placeholder="Country" value={form.country} onChange={handleChange} />
//       </div>

//       <div className="form-actions">
//         <button type="submit" className="btn primary">Save</button>

//         {selectedCollege && (
//           <button type="button" className="btn secondary" onClick={clearSelection}>
//             Cancel
//           </button>
//         )}
//       </div>
//     </form>
//   );
// }

// export default CollegeForm;



import React, { useState, useEffect } from "react";

function CollegeForm({ onSubmit, selectedCollege, clearSelection }) {
  const [form, setForm] = useState({
    collegeCode: "",
    collegeName: "",
    city: "",
    state: "",
    country: ""
  });

  useEffect(() => {
    if (selectedCollege) {
      setForm(selectedCollege);
    } else {
      setForm({
        collegeCode: "",
        collegeName: "",
        city: "",
        state: "",
        country: ""
      });
    }
  }, [selectedCollege]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({
      collegeCode: "",
      collegeName: "",
      city: "",
      state: "",
      country: ""
    });
  };

  return (
    <form className="college-form" onSubmit={handleSubmit}>
      <h3 className="form-title">
        {selectedCollege ? "Edit College" : "Add College"}
      </h3>

      <div className="form-grid">
        <label>
          Code
          <input
            name="collegeCode"
            placeholder="Enter code"
            value={form.collegeCode}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Name
          <input
            name="collegeName"
            placeholder="Enter name"
            value={form.collegeName}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          City
          <input
            name="city"
            placeholder="Enter city"
            value={form.city}
            onChange={handleChange}
          />
        </label>
        <label>
          State
          <input
            name="state"
            placeholder="Enter state"
            value={form.state}
            onChange={handleChange}
          />
        </label>
        <label>
          Country
          <input
            name="country"
            placeholder="Enter country"
            value={form.country}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary">
          {selectedCollege ? "Update" : "Save"}
        </button>
        {selectedCollege && (
          <button type="button" className="btn secondary" onClick={clearSelection}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default CollegeForm;
